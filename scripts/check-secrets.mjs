import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
const git = (...args) =>
  execFileSync("git", args, {
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 64 * 1024 * 1024,
  });
const banned =
  /(^|\/)(?:\.env(?:$|[._-])|\.local|\.netlify\/|\.?pgpass(?:\.conf)?$)|\.(?:env(?:\..*)?|pem|key|pfx|p12|dump|backup|bak|sql\.(?:zip|gz))$/i;
const tokens = [
  /postgres(?:ql)?:\/\/[^\s/"'@]+:[^\s"'@]+@/i,
  /(?:^|[\s"'])(?:DATABASE_URL|RATE_SECRET|ADMIN_TOKEN|PG_CA|SUPABASE_SERVICE_ROLE_KEY|POSTGRES_PASSWORD|PGPASSWORD)["']?[ \t]*(?:=[ \t]*["']?|:[ \t]*["'])[A-Za-z0-9+/_=.!@%:&?-]{8,}/im,
  /-----BEGIN (?:RSA |EC |OPENSSH |ENCRYPTED )?PRIVATE KEY-----|(?:gh[pousr]_|github_pat_|sb_secret_)[a-zA-Z0-9_-]{20,}|eyJ[\w-]{15,}\.eyJ[\w-]{15,}\.[\w-]+/,
  /\bpassword\s+['"][^'"\s]{8,}['"]/i,
];
function unsafe(path, buf) {
  if (path !== ".env.example" && banned.test(path)) return true;
  if (buf.includes(0)) return false;
  const s = buf.toString();
  return (
    tokens.some((t) => t.test(s)) ||
    (path === ".env.example" &&
      /^(?:DATABASE_URL|ADMIN_TOKEN|RATE_SECRET|PG_CA)=.+$/m.test(s))
  );
}
if (process.argv.includes("--test")) {
  for (const name of [
    ".env",
    "nested/.env.dev-backup",
    "server.env.bak",
    "server.key",
    ".local-wishes.json",
  ])
    assert(unsafe(name, Buffer.alloc(0)));
  for (const secret of [
    "postgres" + "://user:" + "x".repeat(18) + "@db",
    "ADMIN_TOKEN=" + "x".repeat(32),
  ])
    assert(unsafe("sample.txt", Buffer.from(secret)));
  assert(!unsafe(".env.example", Buffer.from("DATABASE_URL=\nADMIN_TOKEN=\n")));
  console.log("Secret guard fixtures passed");
} else {
  const seen = new Set(),
    failures = new Set();
  function check(path, ref) {
    if (seen.has(ref + path)) return;
    seen.add(ref + path);
    if (unsafe(path, git("cat-file", "blob", ref))) failures.add(path);
  }
  if (process.argv.includes("--push")) {
    const commits = new Set();
    for (const line of readFileSync(0, "utf8").trim().split("\n")) {
      if (!line) continue;
      const [, local, , remote] = line.split(" ");
      if (/^0+$/.test(local)) continue;
      const rev = /^0+$/.test(remote) ? local : remote + ".." + local;
      for (const c of git("rev-list", rev).toString().trim().split("\n"))
        if (c) commits.add(c);
    }
    for (const c of commits)
      for (const entry of git("ls-tree", "-rz", c).toString().split("\0")) {
        const m = entry.match(/^\d+ blob ([0-9a-f]+)\t([\s\S]*)$/);
        if (m) check(m[2], m[1]);
      }
  } else if (process.argv.includes("--index")) {
    for (const entry of git("ls-files", "--stage", "-z")
      .toString()
      .split("\0")) {
      const m = entry.match(/^(\d+) ([0-9a-f]+) 0\t([\s\S]*)$/);
      if (m && m[1] !== "160000") check(m[3], m[2]);
    }
  } else {
    for (const p of git(
      "ls-files",
      "--cached",
      "--others",
      "--exclude-standard",
      "-z",
    )
      .toString()
      .split("\0"))
      if (p && unsafe(p, readFileSync(p))) failures.add(p);
  }
  if (failures.size) {
    console.error(
      "Blocked sensitive files or credential patterns. Inspect privately:",
      [...failures],
    );
    process.exitCode = 1;
  } else console.log("No matching credential patterns or prohibited paths");
}
