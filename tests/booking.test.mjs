import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { compileFunction } from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const payload = {
  requestId: "8d52c70a-c5fc-4cf5-9aa9-5aabdddacd0f",
  parentName: "Synthetic Parent",
  phone: "9000000000",
  childName: "Synthetic Student",
  locality: "Civil Lines",
  selectedInterests: ["Coding"],
};

function loadModule(file, fetch, env = {}) {
  const source = readFileSync(new URL(file, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const module = { exports: {} };
  compileFunction(compiled, ["exports", "require", "module", "fetch", "process"])(
    module.exports,
    (name) => name === "@/lib/config" ? { SITE_CONFIG: { adminEmail: "sink@example.invalid" } } : require(name),
    module, fetch, { env },
  );
  return module.exports;
}
const api = (fetch, env) => loadModule("../src/app/api/book/route.ts", fetch, env).POST;
const post = (data) => new Request("http://localhost/api/book", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
});
const acceptance = { id: "synthetic-provider-acceptance" };

test("acceptance returns a reference and retries reuse the same email request", async () => {
  const requests = [];
  const request = api(async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    requests.push(options);
    return Response.json(acceptance);
  }, { RESEND_API_KEY: "synthetic" });
  const first = await request(post(payload));
  const second = await request(post(payload));
  assert.equal(first.status, 200);
  const a = await first.json();
  const b = await second.json();
  assert.equal(a.success, true);
  assert.match(a.bookingId, /^FM-[0-9A-F]+$/);
  assert.equal(a.bookingId, b.bookingId);
  assert.equal(requests[0].headers["Idempotency-Key"], requests[1].headers["Idempotency-Key"]);
  assert.equal(requests[0].body, requests[1].body);
});

test("rejection, missing acceptance ID, timeout, and missing setup do not return a receipt", async () => {
  for (const mock of [
    () => new Response("unavailable", { status: 503 }),
    () => Response.json({}),
    () => { throw new Error("synthetic network failure"); },
  ]) {
    const response = await api(mock, { RESEND_API_KEY: "synthetic" })(post(payload));
    assert.equal(response.status, 503);
    assert.equal((await response.json()).bookingId, undefined);
  }
  const noProvider = await api(() => assert.fail("no provider should be called"))(post(payload));
  assert.equal(noProvider.status, 503);
});

test("configured webhook must also acknowledge the request", async () => {
  const env = { BOOKING_WEBHOOK_URL: "https://synthetic.example.invalid" };
  assert.equal((await api(() => new Response(null, { status: 500 }), env)(post(payload))).status, 503);
  assert.equal((await api(() => new Response(null, { status: 204 }), env)(post(payload))).status, 200);
});

test("invalid input does not contact a delivery provider", async () => {
  const response = await api(() => assert.fail("invalid input must not be sent"), { RESEND_API_KEY: "synthetic" })(post({}));
  assert.equal(response.status, 400);
});

test("the shared browser client rejects false receipts and retains retry ID", async () => {
  let observedId;
  const receipt = { success: true, bookingId: "FM-12345", timestamp: "2026-12-16T07:00:00.000Z" };
  const attempt = { current: null };
  const invalid = [
    () => Response.json(receipt, { status: 503 }),
    () => Response.json({ ...receipt, success: false }),
    () => Response.json({ success: true }),
    () => new Response("HTML", { status: 200 }),
    () => { throw new Error("offline"); },
  ];
  const client = async (reply) => loadModule("../src/lib/booking-client.ts", async (url, options) => {
    assert.equal(url, "/api/book");
    const id = JSON.parse(options.body).requestId;
    observedId ??= id;
    assert.equal(id, observedId);
    return reply();
  }).submitBooking({ parentName: "Fixture" }, attempt);
  for (const response of invalid) await assert.rejects(client(response));
  assert.equal((await client(() => Response.json(receipt))).bookingId, receipt.bookingId);
  assert.equal(attempt.current, null);
});

test("online enquiry requires a city and includes mode and safe campaign data in admissions email", async () => {
  const env = { RESEND_API_KEY: "synthetic" };
  const base = { ...payload, mode: "online", locality: "Civil Lines" };
  assert.equal((await api(() => assert.fail("missing city cannot notify"), env)(post(base))).status, 400);
  let message;
  const response = await api(async (_url, { body }) => {
    message = JSON.parse(body);
    return Response.json(acceptance);
  }, env)(post({ ...base, city: "Aligarh", attribution: { utm_source: "prelude", utm_medium: "school", utm_campaign: "bad tag <script>" } }));
  assert.equal(response.status, 200);
  assert.match(message.subject, /online enquiry/);
  assert.match(message.html, /Aligarh · Live online/);
  assert.doesNotMatch(message.html, /Civil Lines|bad tag/);
  assert.match(message.html, /utm_source=prelude/);
});

test("existing Agra home and callback routes still reach admissions", async () => {
  const env = { RESEND_API_KEY: "synthetic" };
  for (const mode of [undefined, "home", "callback"]) {
    let message;
    const response = await api(async (_url, { body }) => {
      message = JSON.parse(body);
      return Response.json(acceptance);
    }, env)(post({ ...payload, mode }));
    assert.equal(response.status, 200);
    assert.match(message.html, /Civil Lines, Agra/);
    assert.doesNotMatch(message.subject, /online enquiry/);
  }
});
