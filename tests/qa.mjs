import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import assert from "node:assert/strict";
import sharp from "sharp";
if (fs.existsSync(".local-qa.json")) fs.unlinkSync(".local-qa.json");
const token = randomBytes(32).toString("hex");
const base = "http://127.0.0.1:3187";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3187"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      LOCAL_DEMO: "1",
      ADMIN_TOKEN: token,
      WM_TEST: "1",
      DATABASE_URL: "",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
);
let b;
try {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw Error("server unavailable");
    try {
      if ((await fetch(base)).ok) break;
    } catch {
      /* waiting for local startup */
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  assert.equal((await fetch(base)).status, 200);
  fs.mkdirSync("audit/qa", { recursive: true });
  b = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || "chrome",
  });
  const c = await b.newContext({
    baseURL: base,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const errors = [];
  function listen(p) {
    p.setDefaultTimeout(9000);
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 250));
    });
  }
  const p = await c.newPage();
  listen(p);
  await p.addInitScript(() => {
    Object.defineProperty(navigator, "share", { value: undefined });
    window.perf = { cls: 0 };
    for (const type of ["largest-contentful-paint", "layout-shift", "event"])
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          if (e.entryType === "layout-shift") {
            if (!e.hadRecentInput) window.perf.cls += e.value;
          } else if (e.entryType === "event")
            window.perf.maxEvent = Math.max(
              window.perf.maxEvent || 0,
              e.duration,
            );
          else window.perf.lcp = e.startTime;
        }
      }).observe({ type, buffered: true, durationThreshold: 16 });
  });
  const shot = async (name) => {
    await p.waitForTimeout(400);
    await p.screenshot({
      path: "audit/qa/" + name + ".png",
      fullPage: true,
    });
  };
  const widthOK = async () =>
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      p.url(),
    );
  await p.goto("/");
  await p.locator(".showcase").waitFor();
  await p.goto("/christmas");
  await p.locator(".hero").waitFor();
  await p.waitForTimeout(1600);
  assert.equal(
    await p.locator(".particles").getAttribute("data-renderer"),
    "worker",
  );
  await p.waitForFunction(
    () => document.querySelector(".particles canvas")?.width === innerWidth,
    {},
    { timeout: 15000 },
  );
  assert(
    await p
      .locator(".particles canvas")
      .evaluate((c) => c.width === innerWidth),
  );
  const fallback = await b.newPage();
  listen(fallback);
  await fallback.addInitScript(() => {
    Object.defineProperty(
      HTMLCanvasElement.prototype,
      "transferControlToOffscreen",
      { value: undefined },
    );
  });
  await fallback.goto(base + "/new-year");
  await fallback.locator('[data-renderer="main"] canvas').waitFor();
  await fallback.close();
  console.log("Particle worker and main-thread fallback passed");
  assert(
    await p.locator(".hand").evaluate((e) => e.getAnimations().length > 0),
  );
  for (const width of [1440, 1024, 768, 414, 390, 375, 360, 320]) {
    await p.setViewportSize({
      width,
      height:
        width === 1440 ? 900 : width === 768 ? 1024 : width === 320 ? 640 : 844,
    });
    await widthOK();
    await shot("christmas-" + width);
  }
  const box = await p.locator(".parcel").boundingBox();
  await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await p.locator(".letter").waitFor();
  await shot("opened");
  await widthOK();
  await p.locator(".next").click();
  await p.locator(".clock").waitFor();
  await p.waitForTimeout(1100);
  await shot("new-year");
  await widthOK();
  await p.locator("button[aria-label=Share]").click();
  await p.locator("dialog[open]").waitFor();
  assert.equal(await p.getByText("Share…", { exact: true }).count(), 0);
  await p.getByText("Copy link").click();
  await p.getByText("Link copied").waitFor();
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    base + "/new-year",
  );
  await p.getByText("QR code").click();
  await p.locator("dialog img").waitFor();
  for (const [label, h] of [
    ["Story 9:16", 1920],
    ["Square card", 1080],
  ]) {
    const [d] = await Promise.all([
      p.waitForEvent("download"),
      p.getByText(label).click(),
    ]);
    assert.match(d.suggestedFilename(), /^FestMagic-/);
    assert.equal((await sharp(await d.path()).metadata()).height, h);
  }
  await p.keyboard.press("Escape");
  console.log("Scene, screenshots, sharing, cards passed");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("/create");
  await p.getByPlaceholder("Your name").fill("நவீன்");
  await p.getByPlaceholder("Their name").fill("प्रिया");
  await p.getByLabel("Language").selectOption("ta");
  assert.match(await p.innerText(".preview"), /கிறிஸ்துமஸ்/);
  await p.getByLabel("Language").selectOption("hi");
  assert.match(await p.innerText(".preview"), /क्रिसमस/);
  await widthOK();
  await shot("creator");
  await p.getByRole("button", { name: "Create & share", exact: true }).click();
  const link = await p.getByLabel("Greeting link").inputValue();
  assert.match(link, /wish\/christmas\/[0-9a-f]{32}$/);
  const id = link.split("/").pop();
  await shot("sharing");
  const other = await b.newPage({
    reducedMotion: "reduce",
    viewport: { width: 320, height: 640 },
  });
  listen(other);
  await other.goto(link);
  await other.locator(".parcel").click();
  await other.locator(".letter").waitFor();
  assert.match(await other.innerText(".letter"), /நவீன்/);
  assert.equal(
    await other.locator(".hand").evaluate((e) => e.getAnimations().length),
    0,
  );
  assert.match(
    await other.locator("meta[name=robots]").getAttribute("content"),
    /noindex/,
  );
  assert(
    !/நவீன்|प्रिया/.test(
      await other.locator('meta[property="og:title"]').getAttribute("content"),
    ),
  );
  const req = c.request;
  const post = (action, data, auth = "") =>
    req.post("/api/" + action, {
      data,
      headers: { Authorization: "Bearer " + auth },
    });
  const sample = {
    festival: "christmas",
    sender: "a".repeat(48),
    recipient: "क".repeat(48),
    message: "ம".repeat(350),
    theme: "Classic",
    group: "General",
    lang: "ta",
    publicSender: false,
  };
  const long = await post("create", sample);
  assert.equal(long.status(), 200);
  await other.goto(base + (await long.json()).path);
  await other.locator(".parcel").click();
  await other.locator(".letter").waitFor();
  assert(
    await other.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  for (const message of [
    "<script>alert(1)</script>",
    "x".repeat(351),
    "https://example.com",
  ])
    assert.equal((await post("create", { ...sample, message })).status(), 400);
  assert.equal((await req.get("/wish/christmas/bad")).status(), 404);
  assert.equal((await post("admin", {})).status(), 401);
  assert.equal((await post("report", { id })).status(), 200);
  assert(
    (await (await post("admin", {}, token)).json()).reports.some(
      (r) => r.id === id,
    ),
  );
  assert.equal((await post("admin", { remove: id }, token)).status(), 200);
  assert.equal((await req.get(link)).status(), 404);
  assert(!(await (await req.get("/sitemap.xml")).text()).includes("/wish/"));
  assert.equal(
    (
      await post("event", {
        event: "created",
        festival: "christmas",
        language: "hi",
        source: "",
        sender: "private",
      })
    ).status(),
    400,
  );
  await p.goto("/privacy");
  await p.getByText("Allow optional analytics").click();
  await p.getByText("Disable optional analytics").waitFor();
  await p.goto("/christmas-traditions");
  assert.equal(await p.locator(".adsbygoogle").count(), 0);
  await p.goto("/christmas-wishes-in-tamil");
  assert(
    (await (await post("admin", {}, token)).json()).counts[
      "page_view|christmas||direct"
    ] > 0,
  );
  await p.evaluate(() => localStorage.clear());
  assert.equal(await p.locator("link[hreflang]").count(), 3);
  for (let i = 0; i < 3; i++) await post("create", sample);
  assert.equal((await post("create", sample)).status(), 429);
  const og = await req.get("/og/christmas");
  assert.equal(og.status(), 200);
  assert((await og.body()).length > 120000);
  fs.writeFileSync("audit/qa/og.png", await og.body());
  console.log("Retrieval, metadata, moderation and validation passed");
  const dev = await c.newCDPSession(p);
  await dev.send("Network.enable");
  await dev.send("Network.setCacheDisabled", { cacheDisabled: true });
  await dev.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 200000,
    uploadThroughput: 90000,
  });
  await p.goto("/christmas", { timeout: 60000 });
  await p.waitForTimeout(2300);
  console.log("Before reveal", await p.evaluate(() => window.perf));
  await p.locator(".primary").click();
  await p.waitForTimeout(1700);
  console.log(
    "Mobile simulation",
    await p.evaluate(() => ({
      ...window.perf,
      bytes: performance
        .getEntriesByType("resource")
        .reduce((n, r) => n + r.transferSize, 0),
    })),
  );
  assert.deepEqual(errors, []);
  console.log("Browser checks passed");
} finally {
  await b?.close();
  server.kill();
  if (fs.existsSync(".local-qa.json")) fs.unlinkSync(".local-qa.json");
}
