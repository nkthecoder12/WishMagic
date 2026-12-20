import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { ids, experiences } from "../lib/magic.ts";
const baseURL = "http://127.0.0.1:3205";
const service = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3205"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      WM_PROXY: "",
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
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    Object.defineProperty(navigator, "share", { value: undefined });
    window.AudioContext = undefined;
    window.Worker = undefined;
  });
  await p.route("**/*.webp", (r) => r.abort());
  for (let i = 0; i < 60; i++) {
    if (service.exitCode !== null) throw Error("Server startup failed");
    try {
      if ((await fetch(baseURL)).ok) break;
    } catch {
      /* Wait for ready */
    }
    await p.waitForTimeout(200);
  }
  for (const id of ids) {
    const cfg = experiences[id];
    const img = await p.request.get(
      "/og/" + cfg.festival + "?experience=" + id,
    );
    assert.equal(img.status(), 200);
    const data = await img.body();
    assert.deepEqual(
      [data.readUInt32BE(16), data.readUInt32BE(20)],
      [1200, 630],
    );
    await p.goto(cfg.path + "?result=12345");
    await p.locator(".open-surprise").click();
    await p.locator(".outcome").waitFor();
    await p.getByText("Share this surprise").click();
    await p.getByLabel("Greeting link").waitFor();
    assert.equal(await p.getByText("Copy link").count(), 1);
    await p.keyboard.press("Escape");
    await p.getByText("Download options").click();
    await p.getByText("Square card").waitFor();
    assert.equal(await p.getByText("Copy link").count(), 0);
    console.log(id, "preview PNG and fallback passed");
  }
  await p.goto("/create?experience=portal");
  await p.getByPlaceholder("Your name").fill("Alex");
  await p.route("**/api/create", (r) => r.abort());
  await p.getByRole("button", { name: "Create & share", exact: true }).click();
  await p.getByText(/Could not connect/).waitFor();
  assert.equal(await p.getByPlaceholder("Your name").inputValue(), "Alex");
  assert.deepEqual(errors, []);
  console.log("Interrupted creation retained input");
} finally {
  await browser?.close();
  service.kill();
}
