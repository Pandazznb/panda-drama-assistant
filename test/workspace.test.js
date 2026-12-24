import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createApplication } from "../server.js";
import { quiet } from "../src/automation.js";
const seriesId = "12345678901";
async function setup(t) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "drama-test-"));
  const app = await createApplication({
    stateFile: path.join(dir, "state.json"),
    databaseFile: path.join(dir, "state.sqlite3"),
  });
  const { store, service, server } = app;
  await store.mutate((s) =>
    s.subscriptions.push({
      id: "sub_test",
      title: "星河入梦",
      seasons: [
        {
          seriesId,
          title: "星河入梦第一季",
          episodeCount: 12,
          updateRule: "每天18点更新2集",
          status: "updating",
        },
      ],
    }),
  );
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const url = "http://127.0.0.1:" + server.address().port;
  t.after(async () => {
    service.stop();
    server.close();
    await store.close();
    await fs.rm(dir, { recursive: true, force: true });
  });
  async function post(action, params = {}) {
    const response = await fetch(url + "/api/workspace", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...params }),
    });
    const data = await response.json();
    assert.equal(response.status, 200, JSON.stringify(data));
    return data;
  }
  return {
    ...app,
    url,
    post,
    get: async (path = "/api/workspace") => (await fetch(url + path)).json(),
  };
}
test("workspace grouping, delta, tracked index and backup restore", async (t) => {
  const { store, post, get } = await setup(t);
  assert.equal((await store.tracked()).get(seriesId), "sub_test");
  const before = await get("/api/state");
  const delta = "/api/state?since=" + before.version;
  assert.ok((await get(delta)).unchanged);
  await post("backup");
  const name = (await get()).files[0];
  await post("edit", {
    id: "sub_test",
    watchGroup: "想看",
    pinned: true,
    watchedEpisodes: { [seriesId]: 5 },
  });
  const after = await get(delta);
  assert.deepEqual(after.order, ["sub_test"]);
  assert.equal(after.subscriptions[0].watchGroup, "想看");
  assert.equal(after.subscriptions[0].pinned, true);
  assert.equal(after.subscriptions[0].watchedEpisodes, undefined);
  assert.deepEqual((await store.read()).subscriptions[0].watchedEpisodes, {});
  const exported = await post("export");
  assert.ok(!exported.settings);
  await post("restore", { name });
  assert.equal((await store.read()).subscriptions[0].watchGroup, "");
  assert.equal((await get()).files.length, 2);
  assert.equal(
    (await post("import", { items: exported.subscriptions })).added,
    0,
  );
});
test("calendar link is disabled by default and revocable", async (t) => {
  const { post, url } = await setup(t);
  const { feed } = await post("feed", { enabled: true });
  const link = url + "/calendar-feed/" + feed + ".ics";
  assert.match(await (await fetch(link)).text(), /BEGIN:VEVENT/);
  await post("feed", { enabled: false });
  assert.equal((await fetch(link)).status, 404);
});
test("quiet hours support midnight and independent channel retries survive a read", async (t) => {
  assert.ok(
    quiet({ from: "22:00", to: "07:00" }, Date.parse("2026-01-01T16:00:00Z")),
  );
  const { store, service } = await setup(t);
  await store.mutate(
    (s) =>
      (s.settings.notifications.items = ["first", "second"].map((id) => ({
        id,
        type: "bark",
        key: "123456789abcdefgh",
        enabled: true,
      }))),
  );
  const calls = [];
  service.sendNotifications = async ({ items }) => {
    const item = items[0];
    calls.push(item.id);
    const ok = calls.length !== 2;
    return {
      delivered: +ok,
      results: [{ itemId: item.id, ok, error: ok ? null : "offline" }],
    };
  };
  const automation = service.automation;
  await automation.send(
    await store.read(),
    [{ subscriptionId: "sub_test" }],
    () => ({ title: "发现更新", body: "测试" }),
  );
  const row = (await store.read()).settings.automation.history.find(
    (r) => r.next,
  );
  assert.equal(row.itemId, "second");
  await automation.resend(row.id, true);
  assert.deepEqual(calls, ["first", "second", "second"]);
  assert.equal((await store.read()).settings.automation.history[1].ok, true);
});

test("daily snapshots are idempotent and check retries back off independently", async (t) => {
  const { get, service, store } = await setup(t);
  const a = service.automation;
  await a.tick();
  a.lastBackup = 0;
  await a.tick();
  assert.equal((await get()).files.length, 1);
  const failure = { subscriptionId: "sub_test", errors: 1 };
  for (const wait of [5, 15, 30, null]) {
    const start = Date.now();
    await service.recordCheckRun(failure, [failure], true);
    const row = (await store.read()).settings.automation.retries.sub_test;
    if (wait) assert.ok(Math.abs(row.next - start - wait * 60000) < 10000);
    else assert.equal(row.next, null);
  }
  await service.recordCheckRun({}, [{ subscriptionId: "sub_test" }], true);
  assert.deepEqual((await get()).retries, []);
});
test("watched changes are included in deltas and completed seasons still have daily checks", async (t) => {
  const { get, service } = await setup(t);
  const before = await get("/api/state");
  await service.markSubscriptionUnwatched("sub_test");
  const changed = await get("/api/state?since=" + before.version);
  assert.equal(changed.subscriptions[0].hasUnreadUpdate, true);
  const s = { status: "completed", lastCheckedAt: "2026-11-01T15:55:00Z" };
  assert.equal(
    service.skipRecentFinale(
      s,
      { trigger: "cron" },
      new Date("2026-11-01T15:59:00Z"),
    ),
    true,
  );
  assert.equal(
    service.skipRecentFinale(
      s,
      { trigger: "cron" },
      new Date("2026-11-01T16:01:00Z"),
    ),
    false,
  );
});

test("retry excludes watched titles while retaining remaining titles", async (t) => {
  const { service, store } = await setup(t);
  await store.mutate((state) => {
    state.settings.notifications.items = [
      { type: "bark", id: "first", enabled: true, key: "123456789abcdefgh" },
    ];
    state.subscriptions.push({
      id: "sub_second",
      seasons: [{ seriesId: "12345678902", title: "第二部", episodeCount: 8 }],
    });
  });
  const messages = [];
  service.sendNotifications = async (config, message) => {
    messages.push(message);
    return { delivered: messages.length > 1 ? 1 : 0, results: [] };
  };
  await service.automation.send(
    await store.read(),
    ["sub_test", "sub_second"].map((subscriptionId) => ({ subscriptionId })),
    (items) => ({
      title: "通知",
      body: items.map((i) => i.subscriptionId).join(","),
    }),
  );
  await service.markSubscriptionWatched("sub_test");
  await store.mutate((s) => {
    s.settings.automation.history[0].next = 1;
  });
  await service.automation.tick();
  assert.equal(messages[1].body, "sub_second");
});
