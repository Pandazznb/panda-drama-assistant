import { buildSeasonUpdateSchedule } from "./calendar-schedule.js";

export function createLibrary({
  requestJson,
  escapeHtml: esc,
  showToast,
  renderDashboard,
  loadDashboard,
  appState,
}) {
  const controls = document.querySelector("#library-controls");
  controls.innerHTML =
    '<select aria-label="追更分组"></select><select aria-label="排序"><option>最近更新</option><option>即将更新</option><option>最近添加</option><option>未看最多</option></select><button type="button">批量管理</button><button type="button" data-center="tasks">任务中心</button>';
  const [groups, sort, manage] = controls.children;
  const dialog = document.createElement("dialog");
  dialog.className = "work-panel";
  document.body.append(dialog);
  const subscriptions = () => appState.dashboard?.subscriptions || [];
  const channels = () => appState.dashboard?.settings.notifications.items || [];
  const post = (body) =>
    requestJson("/api/workspace", {
      method: "POST",
      body: JSON.stringify(body),
    });
  const reload = () => loadDashboard({ silent: true });
  const error = (e) => showToast(e.message, "error");
  const matches = (s) => !groups.value || groups.value === s.watchGroup;
  const unseen = (s) =>
    s.seasons.reduce(
      (n, x) =>
        n +
        Math.max(
          0,
          (x.highWaterEpisodeCount || x.episodeCount || 0) -
            (s.watchedEpisodes?.[x.seriesId] || 0),
        ),
      0,
    );
  const dates = new WeakMap();
  function next(s) {
    if (!dates.has(s) || dates.get(s) <= Date.now()) {
      const launches = s.discovery.unpublishedSeasons.map((x) =>
        Date.parse(
          x.schedulePublishAt || x.scheduleDateKey + "T00:00:00+08:00",
        ),
      );
      const first = buildSeasonUpdateSchedule({ season: s.seasons[0] })[0];
      dates.set(
        s,
        Math.min(
          Infinity,
          ...[...launches, Date.parse(first?.occurredAt)].filter(
            (n) => n > Date.now(),
          ),
        ),
      );
    }
    return dates.get(s);
  }
  function countdown(s) {
    const at = next(s);
    if (!Number.isFinite(at)) return "";
    const days =
      Math.floor((at + 28800000) / 86400000) -
      Math.floor((Date.now() + 28800000) / 86400000);
    return days <= 1
      ? ["今天", "明天"][days] + "预计更新"
      : days + " 天后预计更新";
  }
  function open(title, html) {
    dialog.innerHTML =
      "<header><strong>" +
      esc(title) +
      '</strong><button type="button" aria-label="关闭">×</button></header>' +
      html;
    dialog.querySelector("button").onclick = () => dialog.close();
    if (!dialog.open) dialog.showModal();
  }
  function delayDelete(ids) {
    if (document.querySelector(".undo-bar")) {
      showToast("已有删除操作，请先撤销或等待完成", "error");
      return;
    }
    const bar = document.createElement("div");
    bar.className = "undo-bar";
    bar.innerHTML =
      "8 秒后删除 " +
      ids.length +
      ' 部并同步红果 <button type="button">撤销</button>';
    document.body.append(bar);
    const timer = setTimeout(async () => {
      bar.remove();
      try {
        for (const id of ids)
          await requestJson("/api/subscriptions/" + encodeURIComponent(id), {
            method: "DELETE",
          });
        showToast("已删除 " + ids.length + " 部");
      } catch (e) {
        error(e);
      } finally {
        await reload();
      }
    }, 8000);
    bar.querySelector("button").onclick = () => {
      clearTimeout(timer);
      bar.remove();
    };
  }
  function edit(s) {
    const labels = s.seasons
      .map(
        (x) =>
          "<label>" +
          esc(x.title) +
          '<input type="number" min="0" max="' +
          (x.highWaterEpisodeCount || x.episodeCount || 0) +
          '" value="' +
          (s.watchedEpisodes[x.seriesId] || 0) +
          '"> / ' +
          (x.highWaterEpisodeCount || x.episodeCount || 0) +
          " 集</label>",
      )
      .join("");
    open(
      s.title,
      '<form><label>分组<input name="group" maxlength="32" value="' +
        esc(s.watchGroup) +
        '"></label><label><input type="checkbox" name="pin" ' +
        (s.pinned ? "checked" : "") +
        ">置顶</label><h4>各季已看集数</h4>" +
        labels +
        "<h4>通知渠道（不选则跟随全局）</h4>" +
        channels()
          .map(
            (c) =>
              '<label><input type="checkbox" name="channel" value="' +
              esc(c.id) +
              '" ' +
              (s.deliveryIds.includes(c.id) ? "checked" : "") +
              ">" +
              esc(c.name || c.type) +
              "</label>",
          )
          .join("") +
        "<button>保存</button></form>",
    );
    dialog.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const counts = [...f.querySelectorAll("[type=number]")];
      try {
        await post({
          action: "edit",
          id: s.id,
          watchGroup: f.group.value,
          pinned: f.pin.checked,
          deliveryIds: new FormData(f).getAll("channel"),
          watchedEpisodes: Object.fromEntries(
            s.seasons.map((x, i) => [x.seriesId, Number(counts[i].value)]),
          ),
        });
        dialog.close();
        await reload();
      } catch (e) {
        error(e);
      }
    };
  }
  manage.onclick = () => {
    open(
      "批量管理",
      '<form><div class="tool-line"><label><input type="checkbox" name="all">全选</label><select name="op"><option value="watched">已观看</option><option value="pause">暂停</option><option value="resume">恢复</option><option value="completed">标为完结</option><option value="auto">自动判断</option><option value="group">设置分组</option><option value="delete">删除并同步红果</option></select><button>执行</button></div>' +
        subscriptions()
          .filter(matches)
          .map(
            (s) =>
              '<label><input type="checkbox" name="id" value="' +
              esc(s.id) +
              '">' +
              esc(s.title) +
              "</label>",
          )
          .join("") +
        "</form>",
    );
    const f = dialog.querySelector("form");
    f.all.onchange = () =>
      f
        .querySelectorAll("[name=id]")
        .forEach((x) => (x.checked = f.all.checked));
    f.onsubmit = async (e) => {
      e.preventDefault();
      const ids = new FormData(f).getAll("id"),
        op = f.op.value;
      if (!ids.length) return;
      if (op === "delete") {
        if (
          confirm("删除选中的 " + ids.length + " 部，并移除红果收藏和预约？")
        ) {
          dialog.close();
          delayDelete(ids);
        }
        return;
      }
      const watchGroup = op === "group" ? prompt("分组名称，留空取消分组") : "";
      if (watchGroup === null) return;
      f.querySelector("button").disabled = true;
      try {
        await post({ action: "batch", op, ids, watchGroup });
        dialog.close();
      } catch (e) {
        error(e);
      } finally {
        await reload();
        f.querySelector("button").disabled = false;
      }
    };
  };
  groups.onchange = sort.onchange = () => renderDashboard();
  document.addEventListener("click", (e) => {
    const button = e.target.closest("[data-edit-series],[data-center]");
    if (!button) return;
    if (button.dataset.center) center(button.dataset.center).catch(error);
    else edit(subscriptions().find((s) => s.id === button.dataset.editSeries));
  });
  async function center(tab) {
    const data = await requestJson("/api/workspace");
    showCenter({
      tab,
      data,
      open,
      dialog,
      post,
      esc,
      reload,
      error,
      center,
      channels,
      showToast,
    });
  }
  return {
    matches,
    delayDelete,
    refreshGroups(items) {
      const value = groups.value;
      groups.innerHTML =
        '<option value="">全部分组</option>' +
        [...new Set(items.map((x) => x.watchGroup).filter(Boolean))]
          .map((g) => "<option>" + esc(g) + "</option>")
          .join("");
      groups.value = value;
      if (groups.selectedIndex < 0) groups.selectedIndex = 0;
    },
    compare(a, b) {
      if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned);
      switch (sort.selectedIndex) {
        case 1:
          return next(a) - next(b);
        case 2:
          return Date.parse(b.createdAt) - Date.parse(a.createdAt);
        case 3:
          return unseen(b) - unseen(a);
        default:
          return 0;
      }
    },
    group(s) {
      return s.pinned
        ? { key: "pin", label: "置顶" }
        : sort.selectedIndex
          ? { key: "order", label: sort.value }
          : null;
    },
    row(s) {
      return (
        '<div class="series-progress"><button type="button" data-edit-series="' +
        esc(s.id) +
        '">' +
        (Object.keys(s.watchedEpisodes).length
          ? "未看 " + unseen(s) + " 集"
          : "观看进度") +
        "</button> " +
        esc(s.watchGroup) +
        ' <span data-countdown="' +
        esc(s.id) +
        '">' +
        countdown(s) +
        "</span>" +
        "</div>"
      );
    },
    refreshDates() {
      const items = new Map(subscriptions().map((s) => [s.id, s]));
      document.querySelectorAll("[data-countdown]").forEach((node) => {
        const s = items.get(node.dataset.countdown);
        if (s) node.textContent = countdown(s);
      });
    },
  };
}

function showCenter({
  tab,
  data,
  open,
  dialog,
  post,
  esc,
  reload,
  error,
  center,
  channels,
  showToast,
}) {
  const a = data.settings,
    m = data.metrics || {};
  const date = (x) =>
    x ? new Date(x).toLocaleString("zh-CN", { hour12: false }) : "暂无";
  const mb = (n) => (n / 1048576).toFixed(1) + " MB";
  const time = (key, label) =>
    "<label>" +
    label +
    '<input name="' +
    key +
    '" type="time" value="' +
    esc(a[key] || "") +
    '"></label>';
  const select = (key, label, values) =>
    "<label>" +
    label +
    '<select name="' +
    key +
    '">' +
    values
      .map(
        ([v, t]) =>
          '<option value="' +
          v +
          '" ' +
          (v === a[key] ? "selected" : "") +
          ">" +
          t +
          "</option>",
      )
      .join("") +
    "</select></label>";
  if (tab === "tasks") {
    const stats = [
      [
        "运行时间",
        Math.floor(data.uptime / 3600) +
          " 小时 " +
          (Math.floor(data.uptime / 60) % 60) +
          " 分钟",
      ],
      ["内存", mb(data.rss)],
      ["数据库", mb(data.db)],
      ["图片缓存", mb(data.cache)],
      ["请求次数", m.attempts || 0],
      ["平均耗时", Math.round(m.durationMs / m.attempts || 0) + " ms"],
      ["失败率", ((100 * m.failed) / m.attempts || 0).toFixed(1) + "%"],
      ["限流次数", m.limited || 0],
    ];
    open(
      "任务中心",
      "<button data-refresh>刷新状态</button><p>上次检查 " +
        date(data.last) +
        "<br>下次检查 " +
        date(data.next) +
        "</p>" +
        data.jobs
          .map(
            (j, i) =>
              "<p>" +
              j.label +
              " · " +
              esc(
                i === 0 && data.checking
                  ? "进行中"
                  : { running: "进行中", success: "已完成", error: "失败" }[
                      j.status
                    ] || "暂无任务",
              ) +
              "<br>" +
              esc(j.progress?.stage?.currentTitle || j.message || "") +
              "</p>",
          )
          .join("") +
        "<h4>失败重试</h4>" +
        (data.retries
          .map(
            (x) =>
              "<p>" +
              esc(x.title) +
              " · " +
              (x.next ? date(x.next) : "等待常规检查") +
              "</p>",
          )
          .join("") || "暂无") +
        "<h4>运行状态</h4><dl>" +
        stats.map(([k, v]) => "<dt>" + k + "</dt><dd>" + v + "</dd>").join("") +
        '</dl><form><label><input type="checkbox" name="smart" ' +
        (a.smart ? "checked" : "") +
        ">按档期追加检查，每日 03:00 后核对全部季</label><button>保存策略</button></form>",
    );
    dialog.querySelector("[data-refresh]").onclick = () =>
      center(tab).catch(error);
  } else if (tab === "backup") {
    open(
      "备份与迁移",
      "<form>" +
        select("days", "每日备份保留", [
          [7, "7 天"],
          [30, "30 天"],
        ]) +
        '<button>保存策略</button></form><div class="tool-line"><button data-backup>立即备份</button><button data-export>导出追更</button><button data-import>合并导入</button><input type="file" accept=".json" hidden></div><h4>历史备份</h4>' +
        data.files
          .map(
            (name) =>
              "<label>" +
              esc(
                name
                  .replace(".sqlite3", "")
                  .replace(/^daily-/, "每日 ")
                  .replace(
                    /^(manual|restore)-([0-9]+)$/,
                    (_, kind, n) =>
                      (kind === "manual" ? "手动 " : "恢复前 ") +
                      date(Number(n)),
                  ),
              ) +
              '<button data-restore="' +
              esc(name) +
              '">恢复</button></label>',
          )
          .join(""),
    );
    const file = dialog.querySelector("[type=file]");
    dialog.querySelector("[data-import]").onclick = () => file.click();
    file.onchange = async () => {
      try {
        const { subscriptions } = JSON.parse(await file.files[0].text());
        if (confirm("合并导入并跳过重复系列？")) {
          const r = await post({ action: "import", items: subscriptions });
          dialog.close();
          await reload();
          showToast("新增 " + r.added + " 部");
        }
      } catch (e) {
        error(e);
      }
    };
    dialog.querySelector("[data-export]").onclick = async () => {
      try {
        const payload = await post({ action: "export" });
        const url = URL.createObjectURL(
          new Blob([JSON.stringify(payload)], { type: "application/json" }),
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = "追更.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      } catch (e) {
        error(e);
      }
    };
  } else {
    const formats = channels()
      .map(
        (c) =>
          "<label>" +
          esc(c.label) +
          '<textarea placeholder="{body}" maxlength="1200" data-format="' +
          esc(c.id) +
          '">' +
          esc(a.formats?.[c.id] || "") +
          "</textarea></label><pre></pre>",
      )
      .join("");
    open(
      "通知中心",
      "<form><details><summary>发送策略与渠道模板</summary>" +
        time("from", "免打扰开始") +
        time("to", "免打扰结束") +
        time("daily", "每日汇总（北京时间）") +
        select("lead", "新季上线前提醒", [
          [0, "关闭"],
          [15, "15 分钟"],
          [30, "30 分钟"],
          [60, "1 小时"],
          [1440, "1 天"],
        ]) +
        "<h4>渠道正文 · {title} / {body} / {updateCount}</h4>" +
        formats +
        "<button>保存策略</button></details></form><h4>通知记录</h4>" +
        ((a.history || [])
          .map(
            (r) =>
              "<details><summary>" +
              esc(r.label) +
              " · " +
              (r.ok
                ? "已发送"
                : r.deferred
                  ? "免打扰"
                  : r.legacy
                    ? "已交由汇总队列处理"
                    : r.next
                      ? "等待重试"
                      : "失败") +
              " · " +
              date(r.at) +
              "</summary><pre>" +
              esc(r.message.title + "\n" + r.message.body) +
              "</pre>" +
              esc(r.error || "") +
              (r.next ? "<p>下次重试 " + date(r.next) + "</p>" : "") +
              (!r.legacy
                ? '<button data-resend="' + esc(r.id) + '">手动补发</button>'
                : "") +
              "</details>",
          )
          .join("") || "暂无通知"),
    );
    for (const t of dialog.querySelectorAll("textarea")) {
      t.oninput = () =>
        (t.parentElement.nextElementSibling.textContent = (t.value || "{body}")
          .replaceAll("{title}", "发现更新｜1 部")
          .replaceAll("{updateCount}", "1")
          .replaceAll("{body}", "• 示例剧 第三季 +2集"));
      t.oninput();
    }
  }
  dialog.onclick = async (e) => {
    const b = e.target.closest("[data-backup],[data-restore],[data-resend]");
    if (!b) return;
    const { restore, resend } = b.dataset;
    if (
      restore &&
      !confirm(
        "将恢复追更和设置，清空待发提醒。保留登录信息和当前同步记录。确定继续？",
      )
    )
      return;
    if (resend && !confirm("确认向此渠道再次发送？")) return;
    b.disabled = true;
    try {
      await post({
        action: restore ? "restore" : resend ? "resend" : "backup",
        name: restore,
        id: resend,
      });
      if (restore) {
        location.reload();
        return;
      }
      await center(tab);
    } catch (e) {
      error(e);
    } finally {
      b.disabled = false;
    }
  };
  dialog.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target));
    if (tab === "tasks") values.smart = !!values.smart;
    if (tab === "notifications")
      values.formats = Object.fromEntries(
        [...dialog.querySelectorAll("textarea")].map((t) => [
          t.dataset.format,
          t.value,
        ]),
      );
    try {
      await post({ action: "options", ...values });
      dialog.close();
      showToast("已保存");
    } catch (e) {
      error(e);
    }
  };
}
