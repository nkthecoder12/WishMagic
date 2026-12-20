// Isolated Windows integration check. No existing database connection is used.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import assert from "node:assert/strict";
import os from "node:os";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wm-check-")),
  cluster = path.join(dir, "db"),
  pw = path.join(dir, "password");
const secret = () => randomBytes(32).toString("hex"),
  password = secret(),
  token = secret();
const run = (command, args) =>
  execFileSync(command, args, {
    windowsHide: true,
    encoding: "utf8",
    stdio: command === "pg_ctl" ? "ignore" : ["ignore", "pipe", "pipe"],
    env: { ...process.env, PGPASSWORD: password },
  });
const sql = (...args) =>
  run("psql", [
    "-h",
    "127.0.0.1",
    "-p",
    "55438",
    "-U",
    "tester",
    "-d",
    "postgres",
    "-v",
    "ON_ERROR_STOP=1",
    ...args,
  ]);
const origin = "http://127.0.0.1:3189";
const post = (action, data) =>
  fetch(origin + "/api/" + action, {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(data),
  });
let running = false,
  server,
  second;
try {
  fs.writeFileSync(pw, password);
  run("initdb", [
    "-D",
    cluster,
    "-U",
    "tester",
    "-A",
    "scram-sha-256",
    "--pwfile=" + pw,
    "-E",
    "UTF8",
    "--locale=C",
  ]);
  fs.unlinkSync(pw);
  const cert = path.join(cluster, "server.crt");
  run("C:/Program Files/Git/usr/bin/openssl.exe", [
    "req",
    "-x509",
    "-nodes",
    "-newkey",
    "rsa:2048",
    "-keyout",
    path.join(cluster, "server.key"),
    "-out",
    cert,
    "-days",
    "1",
    "-subj",
    "/CN=localhost",
    "-addext",
    "subjectAltName=IP:127.0.0.1,DNS:localhost",
  ]);
  run("pg_ctl", [
    "-D",
    cluster,
    "-l",
    path.join(dir, "pg.log"),
    "-o",
    "-p 55438 -h 127.0.0.1 -c ssl=on",
    "-w",
    "start",
  ]);
  running = true;
  sql("-c", "create role anon;create role authenticated;");
  sql("-f", "db/001.sql");
  sql("-f", "db/002.sql");
  sql(
    "-c",
    "create role wm_check login in role wm_runtime password '" + password + "'",
  );
  assert.equal(
    sql(
      "-Atc",
      "select has_table_privilege('wm_check','wm_wishes','update')",
    ).trim(),
    "f",
  );
  assert.equal(
    sql(
      "-Atc",
      "select has_table_privilege('anon','wm_wishes','select')",
    ).trim(),
    "f",
  );
  const sharedSecret = secret();
  const launch = (port) =>
    spawn(
      process.execPath,
      [
        "node_modules/next/dist/bin/next",
        "start",
        "-H",
        "127.0.0.1",
        "-p",
        String(port),
      ],
      {
        windowsHide: true,
        stdio: "inherit",
        env: {
          ...process.env,
          DATABASE_URL:
            "postgres://wm_check:" + password + "@127.0.0.1:55438/postgres",
          PG_CA: fs.readFileSync(cert, "utf8"),
          ADMIN_TOKEN: token,
          RATE_SECRET: sharedSecret,
          WM_PROXY: "netlify",
        },
      },
    );
  server = launch(3189);
  second = launch(3190);
  for (let i = 0; i < 50; i++) {
    if (server.exitCode !== null || second.exitCode !== null)
      throw Error("Test server unavailable");
    try {
      if ((await fetch(origin)).ok && (await fetch("http://127.0.0.1:3190")).ok)
        break;
    } catch {
      /* waiting for local startup */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  const w = {
    sender: "Priya",
    recipient: "அன்பு",
    message: "शुभकामनाएँ",
    publicSender: true,
    theme: "Classic",
    lang: "hi",
    festival: "christmas",
    group: "General",
  };
  // Two independent workers, one shared database. Vary the fallback header.
  const seconds = Date.now() % 60000;
  if (seconds > 53000)
    await new Promise((resolve) => setTimeout(resolve, 60100 - seconds));
  const attempt = (i, ip) =>
    fetch("http://127.0.0.1:" + (3189 + (i % 2)) + "/api/create", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-nf-client-connection-ip": ip,
        "x-real-ip": "192.0.2." + (i + 10),
      },
      body: JSON.stringify(w),
    });
  for (let i = 0; i < 10; i++)
    assert.equal((await attempt(i, "198.51.100.25")).status, i < 8 ? 200 : 429);
  assert.equal((await attempt(10, "198.51.100.26")).status, 200);
  assert.equal(sql("-Atc", "select count(*) from wm_limits").trim(), "2");
  assert.equal(sql("-Atc", "select count(*) from wm_wishes").trim(), "9");
  sql("-c", "delete from wm_wishes");
  console.log(
    "Postgres shared quota across two Netlify-mode workers and independent client verified",
  );
  const r = await post("create", w);
  assert.equal(r.status, 200);
  const link = (await r.json()).path,
    id = link.split("/").pop();
  assert.equal(
    sql("-Atc", "select payload->>'recipient' from wm_wishes").trim(),
    w.recipient,
  );
  assert((await (await fetch(origin + link)).text()).includes(w.recipient));
  assert.equal((await post("report", { id })).status, 200);
  assert.equal(
    (
      await post("event", {
        festival: "christmas",
        event: "created",
        language: "hi",
        source: "",
      })
    ).status,
    200,
  );
  const batch = {
    event: "complete",
    festival: "christmas",
    language: "ta",
    source: "",
    magic: "globe",
  };
  assert.equal((await post("event", [batch, batch])).status, 200);
  assert.equal((await post("create", { ...w, magic: "globe" })).status, 200);
  const stats = await (await post("admin", {})).json();
  assert.equal(stats.counts["complete|christmas|ta||globe"], 2);
  assert.equal(stats.reports[0].id, id);
  assert.equal(stats.counts["created|christmas|hi|"], 1);
  assert.equal((await fetch(origin + "/og/christmas?id=" + id)).status, 200);
  assert.equal((await post("admin", { dismiss: id })).status, 200);
  assert.equal((await (await post("admin", {})).json()).reports.length, 0);
  assert.equal((await post("admin", { remove: id })).status, 200);
  assert.equal((await fetch(origin + link)).status, 404);
  const exp = await (await post("create", w)).json();
  sql("-c", "update wm_wishes set expires=now()-interval '1 day'");
  assert.equal((await fetch(origin + exp.path)).status, 404);
  sql(
    "-c",
    "update wm_wishes set expires=now()-interval '1 day';select wm_cleanup()",
  );
  assert.equal(sql("-Atc", "select count(*) from wm_wishes").trim(), "0");
  console.log(
    "PostgreSQL TLS, migration, permissions, Unicode, retrieval, reports, counts, deletion and cleanup passed",
  );
} finally {
  second?.kill();
  server?.kill();
  if (running && fs.existsSync(path.join(cluster, "postmaster.pid")))
    run("pg_ctl", ["-D", cluster, "-m", "fast", "-w", "stop"]);
  if (
    path.dirname(dir) === os.tmpdir() &&
    path.basename(dir).startsWith("wm-check-")
  )
    fs.rmSync(dir, { recursive: true, force: true });
}
