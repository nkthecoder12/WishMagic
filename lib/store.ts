import { clientAddress } from "./safety";
import postgres from "postgres";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createHmac } from "node:crypto";
import { Wish } from "./festivals";
const sql = process.env.DATABASE_URL
  ? postgres(process.env.DATABASE_URL, {
      max: 2,
      prepare: false,
      idle_timeout: 15,
      connect_timeout: 6,
      ssl: process.env.PG_CA
        ? {
            ca: process.env.PG_CA.replaceAll("\\n", "\n"),
            rejectUnauthorized: true,
          }
        : true,
    })
  : null;
export const local = !sql;
const file =
  process.env.WM_TEST === "1" ? ".local-qa.json" : ".local-wishes.json";
type Store = {
  wishes: Record<string, { w: Wish; expires: number; reports: number }>;
  limits: Record<string, number>;
  metrics: Record<string, number>;
};
function dev<T>(fn: (s: Store) => T) {
  if (
    process.env.VERCEL ||
    process.env.NETLIFY ||
    process.env.WM_PROXY === "netlify" ||
    (process.env.NODE_ENV === "production" && process.env.LOCAL_DEMO !== "1")
  )
    throw Error("Database required");
  const s: Store = existsSync(file)
    ? JSON.parse(readFileSync(file, "utf8"))
    : { wishes: {}, limits: {}, metrics: {} };
  for (const [id, row] of Object.entries(s.wishes))
    if (row.expires < Date.now()) delete s.wishes[id];
  for (const k in s.limits)
    if (!k.startsWith(Math.floor(Date.now() / 60000) + "-")) delete s.limits[k];
  const result = fn(s);
  writeFileSync(file, JSON.stringify(s));
  return result;
}
export const goodId = (id: string) => /^[a-f0-9]{32}$/.test(id);
export async function getWish(id: string): Promise<Wish | undefined> {
  if (!goodId(id)) return;
  if (sql)
    return (
      await sql`select payload from wm_wishes where id=${id} and expires>now()`
    )[0]?.payload;
  return dev((s) => s.wishes[id]?.w);
}
export async function save(id: string, w: Wish) {
  if (sql)
    await sql`insert into wm_wishes(id,festival,payload) values(${id},${w.festival},${sql.json(w)})`;
  else
    dev(
      (s) =>
        (s.wishes[id] = {
          w,
          expires: Date.now() + 180 * 86400000,
          reports: 0,
        }),
    );
}
export async function moderate(
  id: string,
  action: "report" | "remove" | "dismiss" = "report",
) {
  if (!goodId(id)) return;
  if (sql) {
    if (action === "dismiss")
      await sql`update wm_wishes set reports=0 where id=${id}`;
    else if (action === "remove")
      await sql`delete from wm_wishes where id=${id}`;
    else
      await sql`update wm_wishes set reports=reports+1 where id=${id} and expires>now()`;
  } else
    dev((s) => {
      if (action === "dismiss" && s.wishes[id]) s.wishes[id].reports = 0;
      else if (action === "remove") delete s.wishes[id];
      else if (s.wishes[id]) s.wishes[id].reports++;
    });
}
export async function limit(req: Request, key: string, max: number) {
  const ip = clientAddress(
    req.headers,
    process.env.WM_PROXY ||
      (process.env.NETLIFY
        ? "netlify"
        : process.env.VERCEL
          ? "vercel"
          : "local"),
  );
  const minute = Math.floor(Date.now() / 60000);
  const secret = process.env.RATE_SECRET;
  if (sql && (!secret || secret.length < 32))
    throw Error("RATE_SECRET required");
  const bucket =
    minute +
    "-" +
    createHmac("sha256", secret || "demo")
      .update(minute + ":" + key + ":" + ip)
      .digest("hex");
  const n = sql
    ? ((
        await sql`insert into wm_limits(bucket,n) values(${bucket},1) on conflict(bucket) do update set n=wm_limits.n+1 where wm_limits.n<=${max} returning n`
      )[0]?.n ?? max + 1)
    : dev((s) => (s.limits[bucket] = (s.limits[bucket] || 0) + 1));
  return n <= max;
}
export async function count(metrics: string[]) {
  if (sql)
    await sql`insert into wm_counts(metric,n) select value,count(*) from jsonb_array_elements_text(${sql.json(metrics)}::jsonb) group by value order by value on conflict(day,metric) do update set n=wm_counts.n+excluded.n`;
  else
    dev((s) => {
      for (const metric of metrics)
        s.metrics[metric] = (s.metrics[metric] || 0) + 1;
    });
}
export async function stats() {
  if (!sql)
    return dev((s) => ({
      counts: s.metrics,
      reports: Object.entries(s.wishes)
        .filter(([, row]) => row.reports)
        .map(([id, row]) => ({
          id,
          festival: row.w.festival,
          reports: row.reports,
        })),
    }));
  const [rows, reports] = await Promise.all([
    sql`select metric,sum(n)::int as n from wm_counts where day>=current_date-89 group by metric`,
    sql`select id,festival,reports from wm_wishes where reports>0 and expires>now() order by reports desc limit 100`,
  ]);
  return {
    counts: Object.fromEntries(rows.map((r) => [r.metric, r.n])) as Record<
      string,
      number
    >,
    reports: Array.from(reports, (r) => ({
      id: r.id,
      festival: r.festival,
      reports: r.reports,
    })),
  };
}
