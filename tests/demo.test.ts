import test from "node:test";
import assert from "node:assert/strict";
import {
  initialState,
  saveContent,
  scheduleContent,
  setPostStatus,
  toggleBookmark,
  localToUtc,
  removeAsset,
  serializeDemo,
  readDemo,
} from "../packages/demo-data/src/index";
import {
  reserveJob,
  finishJob,
} from "../apps/dashboard/src/shared/ai-jobs/job-contract";

test("scheduling preserves approved revisions and independent terminal outcomes", () => {
  const s = initialState();
  const c = s.content[0];
  s.connections.find((a) => a.id === "w1-account-1")!.status = "connected";
  s.connections.find((a) => a.id === "w1-account-1")!.eligible = true;
  scheduleContent(
    s,
    c.id,
    ["w1-account-0", "w1-account-1"],
    "2026-09-20T10:00",
    "America/Los_Angeles",
    { consent: "approved" },
  );
  const posts = s.posts.filter((p) => p.contentId === c.id);
  assert.equal(posts.length, 2);
  assert.equal(posts[0].at, "2026-09-20T17:00:00Z");
  const caption = c.caption;
  saveContent(s, { ...c, caption: "An edited caption" });
  assert.equal(s.content.find((x) => x.id === c.id)!.revision, 2);
  assert.equal(posts[0].approvedCaption, caption);
  assert.equal(posts[0].approvedRevision, 1);
  setPostStatus(s, posts[0].id, "published");
  setPostStatus(s, posts[1].id, "uncertain");
  assert.equal(s.content.find((x) => x.id === c.id)!.status, "failed");
  assert.throws(
    () => setPostStatus(s, posts[0].id, "scheduled"),
    /cannot move backward/,
  );
  setPostStatus(s, posts[1].id, "canceled");
  assert.equal(s.content.find((x) => x.id === c.id)!.status, "published");
});
test("workspace, consent, permission, eligible account, past and conflicting slots are rejected", () => {
  const s = initialState();
  const schedule = (
    id = "c1",
    accounts = ["w1-account-0"],
    consent = "approved",
    date = "2026-09-20T10:00",
  ) => scheduleContent(s, id, accounts, date, "UTC", { consent });
  assert.throws(() => schedule("c13"), /workspace/);
  assert.throws(() => schedule("c1", ["w2-account-0"]), /eligible/);
  assert.throws(() => schedule("c1", ["w1-account-1"]), /eligible/);
  assert.throws(() => schedule("c1", [], ""), /destination/);
  assert.throws(() => schedule("c1", ["w1-account-0"], ""), /approve/);
  assert.throws(
    () => schedule("c1", ["w1-account-0"], "approved", "2026-09-01T10:00"),
    /demo clock/,
  );
  s.role = "viewer";
  assert.throws(() => schedule(), /permission/);
  s.role = "editor";
  s.publishingPermission = false;
  assert.throws(() => schedule(), /permission/);
  s.role = "owner";
  schedule();
  assert.throws(() => schedule(), /already has a post/);
});
test("IANA calendar conversion handles daylight saving and rejects gaps and ambiguous times", () => {
  assert.equal(
    localToUtc("2026-10-31T09:00", "America/Los_Angeles"),
    "2026-10-31T16:00:00Z",
  );
  assert.equal(
    localToUtc("2026-11-01T09:00", "America/Los_Angeles"),
    "2026-11-01T17:00:00Z",
  );
  assert.throws(
    () => localToUtc("2026-11-01T01:30", "America/Los_Angeles"),
    /ambiguous/,
  );
  assert.throws(
    () => localToUtc("2026-03-08T02:30", "America/Los_Angeles"),
    /skipped/,
  );
});
test("private bookmarks and collections stay scoped and referenced assets cannot be deleted", () => {
  const s = initialState();
  s.bookmarks.push({ workspaceId: "w2", trendId: "t1" });
  toggleBookmark(s, "t1");
  assert.ok(
    s.bookmarks.some((b) => b.workspaceId === "w2" && b.trendId === "t1"),
  );
  assert.ok(!s.collections[0].trendIds.includes("t1"));
  assert.throws(() => removeAsset(s, "a1"), /referenced/);
  s.assets.push({ ...s.assets[0], id: "unused" });
  removeAsset(s, "unused");
  assert.ok(!s.assets.some((a) => a.id === "unused"));
});
test("generation reservations settle or release once while retaining failed provider costs", () => {
  const s = initialState();
  const balance = () => s.ledger.reduce((n, l) => n + l.amount, 0);
  const initial = balance();
  const id = reserveJob(s, {
    title: "Test",
    kind: "generation",
    prompt: "Original creative brief",
    model: "Demo",
    quote: 12,
  });
  assert.equal(balance(), initial - 12);
  finishJob(s, id, "success");
  finishJob(s, id, "success");
  assert.equal(balance(), initial - 12);
  assert.equal(
    s.ledger.filter((l) => l.jobId === id && l.kind === "settlement").length,
    1,
  );
  assert.equal(
    s.ledger.filter((l) => l.jobId === id && l.kind === "release").length,
    1,
  );
  const failed = reserveJob(s, {
    title: "Failure",
    kind: "generation",
    prompt: "Brief",
    model: "Demo",
    quote: 12,
  });
  finishJob(s, failed, "failure");
  finishJob(s, failed, "canceled");
  assert.equal(balance(), initial - 12);
  assert.equal(s.jobs.find((j) => j.id === failed)!.cost, 12);
  const canceled = reserveJob(s, {
    title: "Canceled",
    kind: "generation",
    prompt: "Brief",
    model: "Demo",
    quote: 12,
  });
  finishJob(s, canceled, "canceled");
  finishJob(s, canceled, "success");
  assert.equal(balance(), initial - 12);
  assert.throws(
    () =>
      reserveJob(s, {
        title: "Too much",
        kind: "generation",
        prompt: "Brief",
        model: "Demo",
        quote: 10000,
      }),
    /Not enough/,
  );
});
test("versioned persistence discards corrupt storage and session media URLs", () => {
  const s = initialState();
  s.assets[0].src = "blob:private-demo";
  s.assets[0].poster = "blob:private-demo";
  s.assets[0].sessionOnly = true;
  const serialized = serializeDemo(s);
  assert.ok(!serialized.includes("blob:private-demo"));
  assert.equal(
    readDemo(serialized).assets[0].status,
    "Session preview expired",
  );
  assert.deepEqual(readDemo("{invalid"), initialState());
  assert.deepEqual(readDemo('{"version":0}'), initialState());
  assert.equal(readDemo(serialized).workspaces.length, 2);
});

test("public projection excludes unpublished records, workspace records and operational details", async () => {
  const { publicProjection } = await import("../packages/demo-data/src/index");
  const s = initialState();
  s.records["public-content"][0].details.privateNote = "must stay private";
  s.records["public-content"][0].history.push("Operator-only reason");
  const projection = publicProjection(s);
  assert.equal(projection.length, 3);
  assert.ok(
    projection.every((r) => r.workspaceId === "" && r.history.length === 0),
  );
  assert.ok(!JSON.stringify(projection).includes("must stay private"));
  s.records["public-content"][0].status = "draft";
  assert.equal(publicProjection(s).length, 2);
});
