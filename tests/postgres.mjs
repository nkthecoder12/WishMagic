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
  server;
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
  assert.equal(
    sql(
      "-Atc",
      "select has_table_privilege('anon','wm_wishes','select')",
    ).trim(),
    "f",
  );
  server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "3189",
    ],
    {
      windowsHide: true,
      stdio: "inherit",
      env: {
        ...process.env,
        DATABASE_URL:
          "postgres://tester:" + password + "@127.0.0.1:55438/postgres",
        PG_CA: fs.readFileSync(cert, "utf8"),
        ADMIN_TOKEN: token,
        RATE_SECRET: secret(),
      },
    },
  );
  for (let i = 0; i < 50; i++) {
    if (server.exitCode !== null) throw Error("Test server unavailable");
    try {
      if ((await fetch(origin)).ok) break;
    } catch {}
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
  const stats = await (await post("admin", {})).json();
  assert.equal(stats.reports[0].id, id);
  assert.equal(stats.counts["created|christmas|hi|"], 1);
  assert.equal((await fetch(origin + "/og/christmas?id=" + id)).status, 200);
  assert.equal((await post("admin", { remove: id })).status, 200);
  assert.equal((await fetch(origin + link)).status, 404);
  await post("create", w);
  sql(
    "-c",
    "update wm_wishes set expires=now()-interval '1 day';select wm_cleanup()",
  );
  assert.equal(sql("-Atc", "select count(*) from wm_wishes").trim(), "0");
  console.log(
    "PostgreSQL TLS, migration, permissions, Unicode, retrieval, reports, counts, deletion and cleanup passed",
  );
} finally {
  server?.kill();
  if (running && fs.existsSync(path.join(cluster, "postmaster.pid")))
    run("pg_ctl", ["-D", cluster, "-m", "fast", "-w", "stop"]);
  if (
    path.dirname(dir) === os.tmpdir() &&
    path.basename(dir).startsWith("wm-check-")
  )
    fs.rmSync(dir, { recursive: true, force: true });
}
