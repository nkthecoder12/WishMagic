import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { spawn } from "node:child_process";
import fs from "node:fs";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3197"],
  {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: "", LOCAL_DEMO: "1" },
  },
);
let chrome;
try {
  await new Promise((r) => setTimeout(r, 2200));
  if (server.exitCode !== null) throw Error("Local server failed");
  chrome = await launch({
    chromeFlags: ["--headless", "--disable-extensions", "--no-first-run"],
  });
  const compare = process.argv.includes("--compare");
  for (const page of compare ? ["about", "", "", ""] : [""]) {
    const { lhr, artifacts } = await lighthouse(
      "http://127.0.0.1:3197/" + page,
      {
        port: chrome.port,
        onlyCategories: ["performance", "accessibility", "seo"],
        logLevel: "error",
      },
    );
    const output = {
      route: "/" + page,
      version: lhr.lighthouseVersion,
      mode: lhr.configSettings.formFactor,
      throttle: lhr.configSettings.throttlingMethod,
      scores: Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [k, v.score]),
      ),
      metrics: Object.fromEntries(
        [
          "largest-contentful-paint",
          "cumulative-layout-shift",
          "total-blocking-time",
          "total-byte-weight",
          "first-contentful-paint",
        ].map((k) => [k, lhr.audits[k].numericValue]),
      ),
      javascriptBytes: lhr.audits["resource-summary"].details.items.find(
        (i) => i.resourceType === "script",
      )?.transferSize,
      underperforming: Object.values(lhr.audits)
        .filter((a) => typeof a.score === "number" && a.score < 0.9)
        .map((a) => a.id),
      warnings: lhr.runWarnings,
    };
    if (!compare)
      fs.writeFileSync(
        "audit/lighthouse.json",
        JSON.stringify(output, null, 2),
      );
    else {
      const tasks = artifacts.Trace.traceEvents.filter(
        (e) => e.name === "RunTask" && e.dur > 150000,
      );
      console.log(
        page || "home",
        output.scores,
        output.metrics,
        tasks
          .map((e) => [Math.round(e.dur / 1000), e.args?.src_func])
          .slice(0, 6),
      );
      fs.appendFileSync(
        "audit/browser-comparison.jsonl",
        JSON.stringify(output) + "\n",
      );
      continue;
    }
    console.log(output);
    console.log(
      lhr.audits["mainthread-work-breakdown"].details.items,
      lhr.audits["long-tasks"]?.details?.items?.slice(0, 4),
    );
  }
} finally {
  await chrome?.kill();
  server.kill();
}
