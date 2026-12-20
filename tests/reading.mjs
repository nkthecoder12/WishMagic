import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import fs from "node:fs";
const baseURL = "http://127.0.0.1:3206";
const service = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3206"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      WM_PROXY: "",
      WM_TEST: "1",
      LOCAL_DEMO: "1",
      DATABASE_URL: "",
      ADMIN_TOKEN: "",
    },
  },
);
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const p = await browser.newPage({
    baseURL,
    viewport: { width: 360, height: 740 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(10000);

  for (let i = 0; i < 60; i++) {
    if (service.exitCode !== null) throw Error("Local server unavailable");
    try {
      if ((await fetch(baseURL)).ok) break;
    } catch {
      /* starting */
    }
    await p.waitForTimeout(200);
  }
  const reader = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 640 },
  });
  const xml = await (await fetch(baseURL + "/sitemap.xml")).text();
  const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  const paths = new Set(routes),
    graph = new Map();
  let samples = 0;
  for (const path of routes) {
    const r = await reader.goto(path);
    assert.equal(r.status(), 200, path);
    assert.equal(await reader.locator(".script-help").isVisible(), true, path);
    assert.equal(
      await reader.locator("footer a[href='/editorial-guidelines']").count(),
      1,
      path,
    );
    assert.equal(
      await reader.locator("footer a[href='/faq']").count(),
      1,
      path,
    );
    assert((await reader.locator(".paper p").count()) > 0, path);
    const dest = await reader
      .locator('a[href^="/"]:visible')
      .evaluateAll((els) => els.map((a) => a.getAttribute("href")));
    graph.set(
      path,
      dest.map((h) => new URL(h, baseURL).pathname),
    );
    for (const link of dest) {
      const u = new URL(link, baseURL);
      assert(paths.has(u.pathname), path + " links to " + u.pathname);
      if (u.searchParams.has("wish")) {
        const msg = u.searchParams.get("wish");
        assert(msg.trim() && msg.length <= 350);
        samples++;
      }
    }
    if (/^(\/(christmas|new-year)-wishes)(-in-(hindi|tamil))?$/.test(path)) {
      const base = path.split("-in-")[0];
      for (const [lang, suffix] of Object.entries({
        en: "",
        ta: "-in-tamil",
        hi: "-in-hindi",
      })) {
        const url = await reader
          .locator('link[hreflang="' + lang + '"]')
          .getAttribute("href");
        assert.equal(url, "https://festmagic.netlify.app" + base + suffix);
      }
      assert.equal(await reader.locator("blockquote:visible").count(), 6);
    }
  }
  const seen = new Set(["/"]);
  for (const current of seen)
    for (const child of graph.get(current)) seen.add(child);
  assert.deepEqual(
    [...paths].filter((s) => !seen.has(s)),
    [],
  );
  console.log(
    "Without JavaScript",
    seen.size,
    "reachable pages,",
    samples,
    "message links and reciprocal language clusters checked",
  );
  for (const path of [
    "/christmas-wishes-for-work",
    "/faq",
    "/new-year-wishes-in-tamil",
    "/new-year-wishes-in-hindi",
  ]) {
    await reader.goto(path);
    const preview = new URL(
      await reader.locator('meta[property="og:image"]').getAttribute("content"),
    );
    assert.equal(preview.searchParams.get("page"), path.slice(1));
    const response = await p.request.get(preview.pathname + preview.search);
    assert.equal(response.status(), 200);
    assert.equal(response.headers()["content-type"], "image/png");
    assert.equal((await response.body()).readUInt32BE(16), 1200);
  }
  await p.goto("/christmas-wishes-for-work");
  await p.locator("blockquote a").nth(2).click();
  await p.waitForFunction(() =>
    document.querySelector("textarea")?.value.includes("first meeting"),
  );
  await p.getByPlaceholder("Your name").fill("Anita");
  assert.match(await p.innerText(".preview"), /Best wishes, Anita/);
  await p.getByRole("button", { name: "Create & share", exact: true }).click();
  const url = await p.getByLabel("Greeting link").inputValue();
  await p.goto(url);
  await p.locator(".primary").click();
  await p.getByText("Best wishes, Anita").waitFor();
  for (const [slug, lang] of [
    ["tamil", "ta"],
    ["hindi", "hi"],
  ]) {
    await p.goto("/new-year-wishes-in-" + slug);
    const link = p.locator("blockquote a").first();
    const message = new URL(
      await link.getAttribute("href"),
      baseURL,
    ).searchParams.get("wish");
    await link.click();
    await p.waitForFunction(
      (expected) => document.querySelector("textarea")?.value === expected,
      message,
    );
    assert.equal(await p.locator(".preview").getAttribute("lang"), lang);
    assert.equal(
      await p
        .getByRole("combobox", { name: "Festival", exact: true })
        .inputValue(),
      "new-year",
    );
  }
  console.log(
    "Professional greeting round trip and both New Year language handoffs passed",
  );
} finally {
  await browser?.close();
  service.kill();
  if (fs.existsSync(".local-qa.json")) fs.unlinkSync(".local-qa.json");
}
