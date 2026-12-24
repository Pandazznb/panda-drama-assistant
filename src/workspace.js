import { backup, DatabaseSync } from "node:sqlite";
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { normalizeState, SqliteStateStore } from "./store.js";
import { forecast } from "./automation.js";

function invalid(message) {
  throw Object.assign(new Error(message), {
    statusCode: 400,
    code: "INVALID_WORKSPACE",
  });
}
async function bytes(dir) {
  let n = 0;
  if (!dir) return n;
  for (const f of await fs
    .readdir(dir, { withFileTypes: true })
    .catch(() => [])) {
    const name = path.join(dir, f.name);
    if (f.isDirectory()) n += await bytes(name);
    else if (f.isFile())
      n += (await fs.stat(name).catch(() => ({ size: 0 }))).size;
  }
  return n;
}
export function calendarFeed(subscriptions) {
  const format = (at) =>
    new Date(at).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Panda//Drama//CN",
    "X-WR-CALNAME:短剧助手",
  ];
  for (const s of subscriptions.filter((x) => !x.trackingPaused))
    for (const x of forecast(s, Date.now())) {
      if (x.at + (x.allDay ? 86400000 : 0) < Date.now()) continue;
      const start = x.allDay
        ? "DTSTART;VALUE=DATE:" + format(x.at + 28800000).slice(0, 8)
        : "DTSTART:" + format(x.at);
      const summary = String(x.title)
        .replace(/[\\;,]/g, (c) => "\\" + c)
        .replace(/[\r\n]+/g, " ");
      lines.push(
        "BEGIN:VEVENT",
        "UID:" + x.id + "-" + x.at + "@panda-drama",
        "DTSTAMP:" + format(Date.now()),
        start,
        "SUMMARY:" +
          summary +
          (x.episodes ? " 预计更新 " + x.episodes + " 集" : ""),
        "END:VEVENT",
      );
    }
  return [...lines, "END:VCALENDAR", ""].join("\r\n");
}
export function workspace(service, imageCache, jobs, sync) {
  const { store, automation } = service;
  const folder = store.databaseFile + ".backups";
  const files = async () =>
    (await fs.readdir(folder).catch(() => []))
      .filter((n) => /^(daily|manual|restore)-[0-9-]+[.]sqlite3$/.test(n))
      .sort()
      .reverse();
  async function snapshot(type) {
    const date = new Date(Date.now() + 28800000).toISOString().slice(0, 10);
    const name =
      type + "-" + (type === "daily" ? date : Date.now()) + ".sqlite3";
    await fs.mkdir(folder, { recursive: true, mode: 0o700 });
    const file = path.join(folder, name);
    await store.enqueue(async () => {
      if (type === "daily" && (await files()).includes(name)) return;
      try {
        await backup(store.db, file + ".tmp");
        await fs.chmod(file + ".tmp", 0o600);
        await fs.rename(file + ".tmp", file);
      } finally {
        await fs.rm(file + ".tmp", { force: true });
      }
      if (type === "daily") {
        const days = store.state.settings.automation?.days === 30 ? 30 : 7;
        for (const old of (await files())
          .filter((x) => x.startsWith("daily-"))
          .slice(days))
          await fs.unlink(path.join(folder, old));
      }
    });
  }
  automation.backup = snapshot;
  let cacheSize = 0,
    measuredAt = 0;
  async function status() {
    const state = await store.read(),
      a = state.settings.automation;
    const { feed, ...settings } = a;
    const taskList = jobs();
    if (Date.now() - measuredAt > 60000) {
      cacheSize = await bytes(imageCache?.cacheDir);
      measuredAt = Date.now();
    }
    const account = state.settings.accountSync;
    if (sync.operation || (!taskList[3][1] && account.lastCompletedAt))
      taskList[3][1] = {
        status: sync.operation ? "running" : account.lastResult,
        completedAt: account.lastCompletedAt,
        message: sync.operation
          ? "账号同步中"
          : account.lastError || account.lastResult,
      };
    return {
      settings,
      feedEnabled: Boolean(feed),
      files: await files(),
      uptime: Math.floor(process.uptime()),
      rss: process.memoryUsage().rss,
      db: (await fs.stat(store.databaseFile)).size,
      cache: cacheSize,
      metrics: service.requestScheduler?.metrics,
      jobs: taskList.map(([label, j]) => ({
        label,
        status: j?.status,
        message: j?.message,
        progress: j?.progress,
        at: j?.completedAt || j?.startedAt,
      })),
      checking: service.checking,
      next: service.nextCheckAt,
      last: state.settings.lastCheckAt,
      retries: state.subscriptions
        .filter((s) => a.retries?.[s.id])
        .map((s) => ({ title: s.title, ...a.retries[s.id] })),
    };
  }
  async function command(b) {
    if (!b || typeof b !== "object") invalid("无效请求");
    if (b.action === "feed") {
      const feed = b.enabled ? randomUUID() : null;
      await automation.save((a) => (a.feed = feed));
      return { feed };
    }
    if (b.action === "export")
      return {
        subscriptions: (await store.read()).subscriptions.map((s) => ({
          ...s,
          deliveryIds: [],
        })),
      };
    if (b.action === "backup") await snapshot("manual");
    else if (b.action === "restore") {
      if (!(await files()).includes(b.name)) invalid("找不到备份");
      if (
        service.checking ||
        sync.operation ||
        automation.busy ||
        jobs().some(([, j]) => j?.status === "running")
      )
        invalid("请等待任务结束再恢复");
      const source = new SqliteStateStore(path.join(folder, b.name));
      source.db = new DatabaseSync(source.databaseFile, { readOnly: true });
      let data;
      try {
        if (source.db.prepare("PRAGMA quick_check").get().quick_check !== "ok")
          invalid("备份损坏");
        data = source.readStateDirect();
      } finally {
        source.db.close();
      }
      await service.enqueue(async () => {
        await snapshot("restore");
        await store.mutate((state) => {
          data.settings.accountSync = state.settings.accountSync;
          data.settings.automation.feed = state.settings.automation.feed;
          data.settings.automation.history = [];
          data.settings.automation.retries = {};
          data.pendingNotifications = [];
          data.discoveryReminders = [];
          Object.assign(state, data);
        });
      });
      await service.reschedule();
      await sync.reschedule?.();
    } else if (b.action === "import") {
      if (!Array.isArray(b.items) || !b.items.length || b.items.length > 100)
        invalid("请选择有效的追更导出文件");
      const list = normalizeState({ subscriptions: b.items }).subscriptions;
      if (
        list.length !== b.items.length ||
        list.some(
          (s) => !/^[-a-zA-Z0-9_]{1,100}$/.test(s.id) || s.seasons.length > 64,
        )
      )
        invalid("追更数据不完整");
      let added = 0;
      await store.mutate((state) => {
        const ids = new Set(
          state.subscriptions.flatMap((s) => s.seasons.map((x) => x.seriesId)),
        );
        for (const s of list) {
          if (
            state.subscriptions.some(
              (x) =>
                x.id === s.id ||
                (s.seriesGroupId && s.seriesGroupId === x.seriesGroupId),
            ) ||
            s.seasons.some((x) => ids.has(x.seriesId))
          )
            continue;
          if (state.subscriptions.length >= 100) invalid("超过 100 部上限");
          s.deliveryIds = [];
          state.subscriptions.push(s);
          added++;
          s.seasons.forEach((x) => ids.add(x.seriesId));
        }
      });
      return { added };
    } else if (b.action === "edit" || b.action === "batch") {
      const ids = b.action === "edit" ? [b.id] : b.ids;
      if (!Array.isArray(ids) || !ids.length || ids.length > 100)
        invalid("选择追更条目");
      if (b.action === "edit" || b.op === "group")
        await store.mutate((state) => {
          for (const id of ids) {
            const s = state.subscriptions.find((x) => x.id === id);
            if (!s) invalid("条目不存在");
            s.watchGroup = String(b.watchGroup || "")
              .trim()
              .slice(0, 32);
            if (b.action === "edit") {
              s.pinned = b.pinned === true;
              s.deliveryIds = state.settings.notifications.items
                .filter((i) => b.deliveryIds?.includes(i.id))
                .map((i) => i.id);
              for (const x of s.seasons) {
                const n = b.watchedEpisodes?.[x.seriesId];
                if (n === undefined) continue;
                if (
                  !Number.isSafeInteger(n) ||
                  n < 0 ||
                  n > (x.highWaterEpisodeCount || x.episodeCount || 0)
                )
                  invalid("观看集数超出范围");
                s.watchedEpisodes[x.seriesId] = n;
              }
            }
          }
        });
      else
        for (const id of new Set(ids)) {
          if (b.op === "watched") await service.markSubscriptionWatched(id);
          else if (["pause", "resume"].includes(b.op))
            await service.setSubscriptionTrackingState(id, b.op === "pause");
          else if (["auto", "completed"].includes(b.op))
            await service.updateSubscriptionStatus(id, b.op);
          else invalid("无效操作");
        }
    } else if (b.action === "resend") await automation.resend(b.id, true);
    else if (b.action === "options")
      await automation.save((a) => {
        for (const key of ["from", "to", "daily"])
          if (key in b) {
            if (b[key] && !/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(b[key]))
              invalid("无效时间");
            a[key] = b[key];
          }
        if ("days" in b) a.days = Number(b.days) === 30 ? 30 : 7;
        if ("smart" in b) a.smart = !!b.smart;
        if ("lead" in b)
          a.lead = [15, 30, 60, 1440].includes(Number(b.lead))
            ? Number(b.lead)
            : 0;
        if (b.formats)
          a.formats = Object.fromEntries(
            Object.entries(b.formats).filter(
              ([, v]) => typeof v === "string" && v.length <= 1200 && v.trim(),
            ),
          );
      });
    else invalid("无效操作");
    return { ok: true };
  }
  return { status, command };
}
