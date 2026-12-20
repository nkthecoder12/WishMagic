if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import { chromium, devices } from "playwright";
import axe from "axe-core";
import { randomBytes } from "node:crypto";
const token = randomBytes(32).toString("hex"),
  base = "http://127.0.0.1:3195",
  site = "https://festmagic.netlify.app";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3195"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      LOCAL_DEMO: "1",
      WM_TEST: "1",
      DATABASE_URL: "",
      ADMIN_TOKEN: token,
    },
  },
);
let b;
const errors = [],
  results = [],
  links = new Set(),
  titles = new Set(),
  descriptions = new Set();
const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1440];
const check = (ok, why) => {
  if (!ok) errors.push(why);
};
const monitor = (p) => {
  p.setDefaultTimeout(12000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 180));
  });
};
try {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw Error("Port in use");
    try {
      if ((await fetch(base)).ok) break;
    } catch {
      /* waiting for local startup */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  const xml = await (await fetch(base + "/sitemap.xml")).text();
  const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => {
    assert.equal(new URL(m[1]).origin, site);
    return new URL(m[1]).pathname;
  });
  assert.equal(new Set(routes).size, 32);
  assert(
    (await (await fetch(base + "/robots.txt")).text()).includes(
      site + "/sitemap.xml",
    ),
  );
  const txt = await (await fetch(base + "/ads.txt")).text();
  const publisher = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const email = process.env.CONTACT_EMAIL;
  if (publisher)
    assert.equal(
      txt.trim(),
      "google.com, " + publisher.slice(3) + ", DIRECT, f08c47fec0942fa0",
    );
  else assert(!txt.includes("pub-"));
  const manifest = await (await fetch(base + "/manifest.webmanifest")).json();
  assert.equal(manifest.name, "FestMagic");
  for (const path of routes) {
    const html = await (await fetch(base + path)).text(),
      head = html.split("</head>")[0];
    assert(!/wishmagic/i.test(html));
    assert(head.includes("FestMagic"), path + " brand");
    if (publisher)
      assert(
        head.includes(
          '<meta name="google-adsense-account" content="' + publisher + '"',
        ),
        path + " verification",
      );
    if (email && ["/contact", "/privacy", "/terms"].includes(path))
      assert(html.includes("mailto:" + email), path + " email");
    assert(
      !html.includes("adsbygoogle.js") &&
        !html.includes("googletagmanager.com"),
    );
  }
  console.log("Server head, branding, manifest, email and seller file passed");
  b = await chromium.launch({ channel: "chrome" });
  const ctx = await b.newContext({
    baseURL: base,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await ctx.route("**/*", (route) => {
    if (
      !route
        .request()
        .url()
        .startsWith(base + "/")
    ) {
      errors.push(
        "External request: " + new URL(route.request().url()).hostname,
      );
      return route.abort();
    }
    return route.continue();
  });
  const inspect = async (route) => {
    const p = await ctx.newPage();
    monitor(p);
    try {
      const r = await p.goto(route);
      check(
        r.status() === 200 && !r.request().redirectedFrom(),
        route + " status",
      );
      check(!!r.headers()["content-security-policy"], route + " CSP");
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(200);
      const info = await p.evaluate(() => ({
        title: document.title,
        desc: document.querySelector("meta[name=description]")?.content,
        canonical: document.querySelector("link[rel=canonical]")?.href,
        robots: document.querySelector("meta[name=robots]")?.content,
        og: document.querySelector('meta[property="og:image"]')?.content,
        h1: document.querySelectorAll("h1").length,
        links: [...document.links].map((e) => e.getAttribute("href")),
        ads: document.querySelectorAll(
          '.adsbygoogle,script[src*="googlesyndication"]',
        ).length,
        alt: document.querySelectorAll("img:not([alt])").length,
        structured: [
          ...document.querySelectorAll('script[type="application/ld+json"]'),
        ].map((e) => JSON.parse(e.textContent).url),
      }));
      for (const href of info.links) links.add(href);
      check(
        info.title &&
          !titles.has(info.title) &&
          info.desc &&
          !descriptions.has(info.desc),
        route + " titles",
      );
      titles.add(info.title);
      descriptions.add(info.desc);
      check(
        info.h1 === 1 && info.alt === 0 && info.ads === 0,
        route + " heading/alt/ad",
      );
      check(
        info.canonical === site + route &&
          !info.robots?.includes("noindex") &&
          info.og?.startsWith(site + "/og/") &&
          info.structured.length > 0 &&
          info.structured.every((s) => s === site + route),
        route + " metadata " + info.canonical,
      );
      await p.addScriptTag({ content: axe.source });
      const violations = await p.evaluate(async () =>
        (
          await window.axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
            },
          })
        ).violations.map((v) => [
          v.id,
          v.nodes.slice(0, 3).map((n) => n.target.join(",")),
        ]),
      );
      if (violations.length) errors.push([route, violations]);
      if (
        [
          "/",
          "/new-year",
          "/contact",
          "/templates",
          "/christmas-wishes-for-work",
          "/greeting-guide",
          "/new-year-wishes-in-tamil",
          "/privacy",
          "/create",
          "/christmas-wishes-in-tamil",
          "/christmas-wishes-in-hindi",
        ].includes(route)
      )
        await p.screenshot({
          path: "audit/after/" + (route.slice(1) || "home") + ".png",
          fullPage: true,
        });
      for (const width of widths) {
        await p.setViewportSize({
          width,
          height: width === 320 ? 640 : width === 768 ? 1024 : 844,
        });
        const issues = await p.evaluate(() => {
          const problems = [];
          if (document.documentElement.scrollWidth > innerWidth)
            problems.push("overflow");
          const boxes = [
            ...document.querySelectorAll(
              "button,a,select,input:not([type=checkbox])",
            ),
          ]
            .filter((e) => e.getClientRects().length)
            .map((e) => [e, e.getBoundingClientRect()]);
          for (const [el, measured] of boxes) {
            let rect = measured;
            const rail = el.closest(".rail");
            if (rail) {
              const bounds = rail.getBoundingClientRect();
              rail.scrollLeft += measured.left - bounds.left - 5;
              rect = el.getBoundingClientRect();
              if (rect.left < bounds.left - 1 || rect.right > bounds.right + 1)
                problems.push("card cannot scroll fully into view");
              rail.scrollLeft = 0;
            }
            if (
              rect.left < -1 ||
              rect.right > innerWidth + 1 ||
              rect.height < 24 ||
              rect.width < 24
            )
              problems.push(el.tagName + " clipped/small " + el.className);
          }
          for (let i = 0; i < boxes.length; i++)
            for (const [el, r] of boxes.slice(i + 1)) {
              const [other, t] = boxes[i];
              if (
                Math.min(r.right, t.right) - Math.max(r.left, t.left) > 3 &&
                Math.min(r.bottom, t.bottom) - Math.max(r.top, t.top) > 3
              )
                problems.push(
                  "overlap " +
                    el.innerText.slice(0, 12) +
                    " " +
                    other.innerText.slice(0, 12),
                );
            }
          return problems;
        });
        if (issues.length) errors.push([route, width, issues]);
      }
      results.push({
        route,
        title: info.title,
        canonical: info.canonical,
        violations,
      });
    } finally {
      await p.close();
    }
  };
  for (const route of routes) await inspect(route);
  console.log("Crawled", results.length);
  for (const l of links)
    if (l.startsWith("/"))
      check(routes.includes(l.split(/[?#]/)[0]), "bad link " + l);
  for (const profile of ["Pixel 7", "iPhone 13"]) {
    const m = await b.newPage({
      ...devices[profile],
      defaultBrowserType: undefined,
      baseURL: base,
    });
    monitor(m);
    await m.goto("/christmas");
    await m.getByRole("button", { name: "Play music" }).click();
    await m.getByRole("button", { name: "Mute music" }).click();
    await m.getByLabel("Menu", { exact: true }).click();
    await m.keyboard.press("Escape");
    await m.getByLabel("Menu", { exact: true }).press("Enter");
    await m.locator('dialog a[href="/about"]').click();
    await m.waitForURL("**/about");
    await m.goBack();
    await m.waitForURL("**/christmas");
    await m.locator(".hero").waitFor();
    await m.waitForLoadState("networkidle");
    await m.reload();
    await m.locator(".hero").waitFor();
    await m.locator(".switch button").last().click();
    await m.getByText("A midnight message for 2027").waitFor();
    await m.waitForURL("**/new-year");
    await m.goBack();
    await m.locator(".hero").waitFor();
    await m.getByText("Turn a gift into a Christmas invitation").waitFor();
    await m.locator(".switch button").last().click();
    await m.waitForURL("**/new-year");
    await m.waitForLoadState("networkidle");
    await m.reload();
    await m.getByText("A midnight message for 2027").waitFor();
    await m.close();
  }
  const p = await ctx.newPage();
  monitor(p);
  await p.addInitScript(() => {
    Object.defineProperty(navigator, "share", {
      value: async (data) => {
        window.shared = data;
      },
    });
  });
  await p.goto("/christmas-wishes-in-hindi");
  await p.locator("blockquote a").first().click();
  await p.waitForFunction(
    () => document.querySelector("textarea")?.value?.length > 0,
  );
  assert.match(await p.locator("textarea").inputValue(), /क्रिसमस/);
  await p.getByPlaceholder("Your name").fill("Tester");
  await p.locator("textarea").fill("A note only for you");
  await p.getByRole("button", { name: "Create & share", exact: true }).click();
  const link = await p.getByLabel("Greeting link").inputValue();
  for (const service of ["wa.me", "t.me", "www.facebook.com"]) {
    const u = new URL(
      await p.locator('dialog a[href*="' + service + '"]').getAttribute("href"),
    );
    assert.equal(u.hostname, service);
    assert(decodeURIComponent(u.href).includes(link));
  }
  await p.getByText("Share…").click();
  assert.equal(await p.evaluate(() => window.shared.url), link);
  await p.goto(link);
  await p.locator(".primary").click();
  await p.getByText("A note only for you").waitFor();
  await p.getByLabel("Menu", { exact: true }).click();
  await p.getByText("Report this wish").click();
  await p.getByText("Reported for review").waitFor();
  const id = link.split("/").pop();
  const post = (action, data, headers = {}) =>
    ctx.request.post("/api/" + action, { data, headers });
  const admin = (data) =>
    post("admin", data, { Authorization: "Bearer " + token });
  assert((await (await admin({})).json()).reports.some((r) => r.id === id));
  assert.equal((await admin({ remove: [id] })).status(), 400);
  // Serve the production origin entirely from loopback. No live traffic.
  const offline = await b.newContext({ serviceWorkers: "block" });
  await offline.route("**/*", async (route) => {
    const request = route.request(),
      u = new URL(request.url());
    if (u.origin !== site || request.method() !== "GET") return route.abort();
    const response = await ctx.request.get(base + u.pathname + u.search, {
      maxRedirects: 0,
    });
    return route.fulfill({ response });
  });
  const originPage = await offline.newPage();
  monitor(originPage);
  await originPage.goto(site + new URL(link).pathname);
  await originPage.getByRole("button", { name: "Share", exact: true }).click();
  assert.equal(
    await originPage.getByLabel("Greeting link").inputValue(),
    site + new URL(link).pathname,
  );
  await offline.close();
  console.log("Offline Netlify-origin link verified");
  assert.equal((await admin({ remove: id })).status(), 200);
  for (const [lang, message] of [
    ["ta", "கொலை செய்வேன்"],
    ["hi", "जान से मार"],
    ["en", "claim your prize"],
  ]) {
    const res = await post("create", {
      festival: "christmas",
      sender: "Tester",
      recipient: "",
      group: "General",
      theme: "Classic",
      publicSender: false,
      lang,
      message,
    });
    assert.equal(res.status(), 400);
  }
  assert.equal(
    (await post("create", {}, { Origin: "https://example.org" })).status(),
    403,
  );
  assert.equal(
    (await post("create", { message: "x".repeat(4200) })).status(),
    413,
  );
  assert.equal((await ctx.request.get("/og/new-year?id=bad")).status(), 404);
  assert.equal((await ctx.request.get("/og/new-year")).status(), 200);
  assert.equal((await ctx.request.get("/missing-page")).status(), 404);
  assert.match(await (await ctx.request.get("/admin")).text(), /noindex/);
  console.log(
    "Navigation, audio controls, template, sharing and API checks passed",
  );
} finally {
  fs.writeFileSync(
    "audit/results.json",
    JSON.stringify(
      {
        widths,
        results,
        links: [...links].filter((l) => !l.includes("?")),
        errors,
      },
      null,
      2,
    ),
  );
  await b?.close();
  server.kill();
  if (fs.existsSync(".local-qa.json")) fs.unlinkSync(".local-qa.json");
}
console.log("Problems", errors.slice(0, 15));
assert.equal(errors.length, 0);
