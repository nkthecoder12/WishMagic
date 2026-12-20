import { spawn } from "node:child_process";
import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import { ids, experiences } from "../lib/magic.ts";
const base = "http://127.0.0.1:3204";
const service = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3204"],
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
const errors = [];
const dir = "audit/magic";
fs.mkdirSync(dir, { recursive: true });
try {
  for (let i = 0; i < 80; i++) {
    if (service.exitCode !== null) throw Error("Server startup failed");
    try {
      if ((await fetch(base)).ok) break;
    } catch {
      /* start up */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({
    baseURL: base,
    viewport: { width: 1440, height: 940 },
  });
  const p = await context.newPage();
  p.setDefaultTimeout(15000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("ERR_INTERNET_DISCONNECTED"))
      errors.push(m.text().slice(0, 200));
  });
  const shot = async (name) => {
    await p.waitForTimeout(360);
    await p.screenshot({ path: dir + "/" + name + ".png" });
  };
  await p.goto("/");
  await p.locator(".discover-card").first().waitFor();
  await p.evaluate(() => document.fonts.ready);
  await shot("home");
  await p.getByRole("button", { name: "Next experiences" }).click();
  await p.waitForFunction(() => document.querySelector(".rail").scrollLeft > 0);
  await p.locator(".homebar>nav button").last().click();
  assert.equal(await p.locator(".discover-card").count(), 3);
  await p.setViewportSize({ width: 390, height: 844 });
  for (const id of ids) {
    const cfg = experiences[id];
    await p.goto(cfg.path);
    await p.locator(".open-surprise").waitFor();
    if (id === "santa") {
      await p.locator(".flight").waitFor();
      await p.waitForTimeout(1100);
      await shot("flight");
      await p.getByText("Skip to my greeting").click();
      await p.locator(".outcome").waitFor();
      await p.locator(".revisit").click();
      await p.locator("[data-phase=waiting]").waitFor();
    }
    if (id === "wheel") await p.locator(".disc").waitFor();
    await shot(id);
    if (id === "letter")
      await p.locator(".mood select").selectOption("Students");
    if (id === "globe") {
      const b = await p.locator(".prop").boundingBox();
      await p.mouse.move(b.x + 60, b.y + 60);
      await p.mouse.down();
      await p.mouse.move(b.x + 155, b.y + 60);
      await p.mouse.up();
    } else await p.locator(".open-surprise").press("Enter");
    if (id === "wheel") {
      assert.equal(
        await p.locator(".open-surprise").getAttribute("aria-disabled"),
        "true",
      );
      await p.locator(".open-surprise").dispatchEvent("click");
      assert.equal(await p.locator(".outcome").count(), 0);
      const index = Number(await p.locator(".disc").getAttribute("data-index"));
      const angle = await p
        .locator(".disc")
        .evaluate((e) => parseInt(e.style.transform.match(/\d+/)[0]));
      assert.equal(((360 - (angle % 360)) % 360) / 45, index % 8);
      await p.waitForTimeout(1750);
      assert.equal(await p.locator(".outcome").count(), 0);
    }
    await p.locator(".outcome").waitFor();
    await shot(id + "-result");
    if (id === "letter")
      assert.match(await p.locator(".outcome").innerText(), /notebook/);
    if (id === "portal") {
      assert.equal(await p.locator(".outcome li").count(), 3);
      await p.locator(".bonus").click();
      await p.locator(".disc").waitFor();
    }
    if (id === "cookie" || id === "wheel") {
      const line = await p.locator(".thought").innerText();
      await p.getByText("Share this surprise").click();
      const url = await p.getByLabel("Greeting link").inputValue();
      assert.match(url, /result=\d+/);
      await p.goto(url);
      await p.locator(".thought").waitFor();
      assert.equal(await p.locator(".thought").innerText(), line);
    }
    await p
      .locator(".revisit")
      .count()
      .then(async (n) => {
        if (n) await p.locator(".revisit").click();
      });
    await p.locator(".open-surprise").waitFor();
    console.log("Interactive", id);
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto("/create?experience=letter");
  await p.getByPlaceholder("Your name").fill("தமிழ்");
  await p.getByPlaceholder("Their name").fill("प्रिया");
  await p.getByLabel("Language").selectOption("hi");
  await p.getByLabel("Message category").selectOption("Students");
  await p.getByText("Play preview").click();
  await p.locator(".open-surprise").click();
  await p.locator(".outcome").waitFor();
  assert.match(await p.innerText(".outcome"), /कॉपी/);
  await p.keyboard.press("Escape");
  await p.getByRole("button", { name: "Create & share", exact: true }).click();
  const original = await p.getByLabel("Greeting link").inputValue();
  const receiver = await browser.newPage({
    viewport: { width: 320, height: 640 },
    reducedMotion: "reduce",
  });
  await receiver.goto(original);
  await receiver.locator(".open-surprise").click();
  await receiver.locator(".outcome").waitFor();
  assert.match(await receiver.innerText(".outcome"), /प्रिया/);
  assert.match(await receiver.innerText(".outcome"), /தமிழ்/);
  assert.match(await receiver.innerText(".outcome"), /कॉपी/);
  await receiver.locator(".result-actions a.primary").click();
  assert.match(receiver.url(), /reply=1/);
  const api = context.request;
  const record = {
    sender: "A".repeat(48),
    recipient: "க".repeat(48),
    theme: "Classic",
    group: "General",
    lang: "ta",
    publicSender: false,
    message: "நன்றி".repeat(45),
  };
  for (const magic of ids.filter((k) => k !== "letter")) {
    const data = { ...record, festival: experiences[magic].festival, magic };
    const res = await api.post("/api/create", { data });
    assert.equal(res.status(), 200);
    const url = base + (await res.json()).path;
    await receiver.goto(url);
    assert.equal(
      (
        await receiver.locator("meta[name=robots]").getAttribute("content")
      ).includes("noindex"),
      true,
    );
    await receiver.locator(".open-surprise").click();
    await receiver.locator(".outcome").waitFor();
    assert((await receiver.innerText(".outcome")).includes(record.message));
    assert(
      await receiver.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  assert.equal(
    (
      await api.post("/api/create", {
        data: { ...record, festival: "new-year", magic: "santa" },
      })
    ).status(),
    400,
  );
  assert.deepEqual([...new Set(errors)].slice(0, 5), []);
  console.log(
    "All personalized surprises, reduced motion, Unicode and result links passed",
  );
} finally {
  await browser?.close();
  service.kill();
  if (fs.existsSync(".local-qa.json")) fs.unlinkSync(".local-qa.json");
}
