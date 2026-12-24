import { randomUUID } from "node:crypto";
import { highestSeason } from "./series.js";
import { buildSeasonUpdateSchedule } from "../public/calendar-schedule.js";
import { normalizeNotificationSettings } from "./notifications.js";
import { renderNotificationTemplate } from "./notification-templates.js";

const minute = 60000;
const delay = [5, 15, 30];
const local = (ms) => new Date(ms + 480 * minute).toISOString();
const day = (ms) => local(ms).slice(0, 10);
const clock = (ms) => local(ms).slice(11, 16);
export function quiet(options, now) {
  const { from, to } = options;
  const t = clock(now);
  return Boolean(
    from && to && (from < to ? t >= from && t < to : t >= from || t < to),
  );
}
export function launches(s) {
  return (s.discovery?.unpublishedSeasons || [])
    .map((x) => ({
      title: x.title || s.title,
      id: x.seriesId,
      at: Date.parse(
        x.schedulePublishAt || x.scheduleDateKey + "T00:00:00+08:00",
      ),
      allDay: !x.schedulePublishAt,
    }))
    .filter((x) => Number.isFinite(x.at));
}
export function forecast(s, now) {
  const season = highestSeason(s.seasons);
  const start = Date.parse(day(now) + "T00:00:00+08:00");
  return [
    ...launches(s),
    ...buildSeasonUpdateSchedule({
      season,
      now: new Date(start - 1),
      todayDateKey: day(now),
      forecastDays: 14,
    }).map((x) => ({
      id: season.seriesId,
      title: season.title,
      at: Date.parse(x.occurredAt),
      allDay: !x.timeKnown,
      episodes: x.plannedEpisodes,
    })),
  ];
}
export class Automation {
  constructor(service) {
    this.service = service;
    this.store = service.store;
    this.busy = false;
    this.lastBackup = 0;
  }
  async save(change) {
    await this.store.mutate((state) => {
      change((state.settings.automation ??= {}));
    });
  }
  async send(state, entries, build, { legacyRetry = false } = {}) {
    const a = state.settings.automation || {};
    const now = Date.now();
    const config = normalizeNotificationSettings(state.settings.notifications);
    const results = [],
      rows = [];
    for (const item of config.items.filter((i) => i.enabled)) {
      const selected = entries.filter((e) => {
        const s = state.subscriptions.find((s) => s.id === e.subscriptionId);
        return (
          s &&
          !s.trackingPaused &&
          s.reminderEnabled !== false &&
          !s.reminderMutedForCurrentUpdate &&
          (!s.deliveryIds?.length || s.deliveryIds.includes(item.id))
        );
      });
      if (!selected.length) continue;
      const message = build(selected);
      if (!message) continue;
      const custom = a.formats?.[item.id];
      if (custom)
        message.body = renderNotificationTemplate(custom, {
          title: message.title,
          body: message.body,
          updateCount: new Set(selected.map((e) => e.subscriptionId)).size,
        });
      const row = {
        id: randomUUID(),
        at: now,
        itemId: item.id,
        label: item.name || item.type,
        message,
        ids: [...new Set(selected.map((e) => e.subscriptionId))],
        attempt: 0,
      };
      if (quiet(a, now)) {
        row.next = Date.parse(day(now) + "T" + a.to + ":00+08:00");
        if (row.next <= now) row.next += 86400000;
        row.deferred = true;
      } else await this.attempt(row, config);
      if (row.next && row.ids.length > 1) {
        row.parts = row.ids.map((id) => ({
          id,
          message: build(selected.filter((e) => e.subscriptionId === id)),
        }));
      }
      rows.push(row);
      results.push({
        itemId: item.id,
        label: row.label,
        channel: item.type,
        ok: !!row.ok,
        error: row.error,
      });
    }
    const delivered = results.filter((x) => x.ok).length;
    const queued = rows.some((r) => r.deferred);
    if (legacyRetry && !delivered && !queued)
      for (const r of rows) {
        r.next = null;
        r.legacy = true;
      }
    if (rows.length)
      await this.save((data) => {
        const all = [...rows, ...(data.history || [])];
        data.history = all.filter((r, i) => i < 200 || r.next);
      });
    return {
      results,
      total: results.length,
      delivered,
      failed: results.filter((x) => x.error).length,
      handled: queued || !results.length,
      ok: results.every((x) => x.ok),
    };
  }
  async attempt(row, config) {
    row.ok = false;
    row.deferred = false;
    row.next = null;
    row.at = Date.now();
    const item = config.items.find((i) => i.id === row.itemId && i.enabled);
    if (!item) {
      row.error = "渠道已停用或删除";
      return;
    }
    try {
      const result = await this.service.sendNotifications(
        { items: [item], proxy: config.proxy },
        { ...row.message, group: "短剧助手" },
      );
      const status = result.results?.find(
        (x) => x.itemId === item.id || (!x.itemId && x.channel === item.type),
      );
      row.label = status?.label || row.label;
      row.ok = status?.ok ?? result.delivered > 0;
      row.error = row.ok ? null : status?.error || "发送失败";
    } catch (e) {
      row.error = e.message || "发送失败";
    }
    if (!row.ok && row.attempt < delay.length)
      row.next = Date.now() + delay[row.attempt++] * minute;
  }
  async resend(id, manual = false) {
    return this.service.enqueue(async () => {
      const state = await this.store.read(),
        a = state.settings.automation;
      const row = a.history?.find((r) => r.id === id);
      if (
        !row ||
        row.legacy ||
        (!manual &&
          (!row.next || row.next > Date.now() || quiet(a, Date.now())))
      )
        return;
      if (manual) row.attempt = 0;
      const eligible = row.ids.filter((id) =>
        state.subscriptions.some(
          (s) =>
            s.id === id &&
            !s.trackingPaused &&
            s.reminderEnabled !== false &&
            !s.reminderMutedForCurrentUpdate &&
            (!s.deliveryIds.length || s.deliveryIds.includes(row.itemId)) &&
            !(Date.parse(s.lastWatchedAt) >= row.at),
        ),
      );
      if (
        !manual &&
        eligible.length &&
        eligible.length !== row.ids.length &&
        row.parts
      ) {
        const parts = row.parts.filter(
          (p) => eligible.includes(p.id) && p.message,
        );
        if (parts.length === eligible.length) {
          row.ids = eligible;
          row.parts = parts;
          row.message =
            parts.length === 1
              ? parts[0].message
              : {
                  title: "更新补发｜" + parts.length + " 部",
                  body: parts.map((p) => p.message.body).join("\n"),
                };
          const format = a.formats?.[row.itemId];
          if (format)
            row.message = {
              ...row.message,
              body: renderNotificationTemplate(format, {
                ...row.message,
                updateCount: parts.length,
              }),
            };
        }
      }
      if (!manual && eligible.length !== row.ids.length) {
        row.deferred = false;
        row.error = "追更或提醒状态已改变，已停止补发";
        row.next = null;
      } else await this.attempt(row, state.settings.notifications);
      if (!row.next) delete row.parts;
      await this.save((data) => {
        const target = data.history?.find((r) => r.id === id);
        if (target) Object.assign(target, row);
      });
    });
  }
  checked(a, results, retry = false) {
    a.retries ??= {};
    for (const r of results) {
      const id = r.subscriptionId;
      if (!id) continue;
      const attempt = retry ? a.retries[id]?.attempt || 0 : 0;
      if (r.errors || r.discoveryError || r.error)
        a.retries[id] = {
          attempt: attempt + 1,
          next: attempt < 3 ? Date.now() + delay[attempt] * minute : null,
        };
      else delete a.retries[id];
    }
  }
  async tick() {
    if (this.busy) return;
    this.busy = true;
    try {
      const state = await this.store.read(),
        a = state.settings.automation || {},
        now = Date.now();
      if (this.backup && day(this.lastBackup) !== day(now)) {
        try {
          await this.backup("daily");
          this.lastBackup = now;
        } catch (e) {
          console.error("每日备份失败", e.message);
        }
      }
      if (!quiet(a, now))
        for (const row of a.history || [])
          if (row.next && row.next <= now) await this.resend(row.id);
      if (this.service.checking) return;
      const subs = state.subscriptions.filter(
        (s) =>
          !s.trackingPaused &&
          s.seriesStatusOverride !== "completed" &&
          s.seriesStatus !== "inactive" &&
          s.seriesStatus !== "completed",
      );
      const ids = new Set(
        subs
          .filter((s) => a.retries?.[s.id]?.next && a.retries[s.id].next <= now)
          .map((s) => s.id),
      );
      const alerts = [];
      if (a.smart || a.lead)
        for (const s of subs) {
          for (const x of forecast(s, now)) {
            const diff = (now - x.at) / minute;
            if (
              a.smart &&
              diff >= 0 &&
              diff < 60 &&
              !(Date.parse(s.lastCheckedAt) >= x.at) &&
              !a.retries?.[s.id]
            )
              ids.add(s.id);
            if (
              a.lead &&
              !x.episodes &&
              launches(s).some((y) => y.id === x.id) &&
              diff < 0 &&
              diff >= -a.lead &&
              !(a.alerts || []).includes(x.id + "-" + x.at)
            )
              alerts.push({ ...x, subscriptionId: s.id });
          }
        }
      if (ids.size)
        await this.service.checkSubscriptions([...ids], {
          trigger: "scheduled-retry",
          forceDiscovery: true,
          latestSeasonOnly: true,
        });
      if (a.smart && a.fullDay !== day(now) && clock(now) >= "03:00") {
        const full = subs
          .filter((s) => !ids.has(s.id) && !a.retries?.[s.id]?.next)
          .map((s) => s.id);
        if (full.length)
          await this.service.checkSubscriptions(full, {
            trigger: "scheduled-retry",
            forceDiscovery: true,
            latestSeasonOnly: false,
            includeRecommendationCandidates: true,
          });
        await this.save((o) => (o.fullDay = day(now)));
      }
      if (!state.settings.notifications.items.some((i) => i.enabled)) return;
      if (alerts.length) {
        await this.send(state, alerts, (items) => ({
          title: "新季即将上线",
          body: items
            .map(
              (x) =>
                x.title + " " + day(x.at) + (x.allDay ? "" : " " + clock(x.at)),
            )
            .join("\n"),
        }));
        await this.save((o) => {
          o.alerts = [
            ...(o.alerts || []),
            ...alerts.map((x) => x.id + "-" + x.at),
          ].slice(-500);
        });
      }
      if (a.daily && clock(now) >= a.daily && a.sentDay !== day(now)) {
        const log = await this.store.eventLog.readPage({
          limit: Number.MAX_SAFE_INTEGER,
          from: (a.lastDaily || now - 86400000) + 1,
          until: now + 1,
        });
        const events = log.events.filter((e) =>
          ["episode", "season"].includes(e.type),
        );
        if (events.length)
          await this.send(state, events, (items) => ({
            title: "每日更新汇总",
            body: [
              ...new Set(items.map((x) => x.message || x.seasonTitle)),
            ].join("\n"),
          }));
        await this.save((o) => {
          o.sentDay = day(now);
          o.lastDaily = now;
        });
      }
    } finally {
      this.busy = false;
    }
  }
}
