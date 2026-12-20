import { ids, settingsFit } from "../../../lib/magic";
import { z } from "zod";
import { randomBytes, timingSafeEqual, createHash } from "node:crypto";
import { groups } from "../../../lib/festivals";
import {
  count,
  goodId,
  limit,
  moderate,
  save,
  stats,
} from "../../../lib/store";
import { acceptable } from "../../../lib/safety";
const field = (n: number) => z.string().trim().max(n).refine(acceptable);
const festival = z.enum(["christmas", "new-year"]);
const wish = z
  .strictObject({
    sender: field(48).refine((s) => /[\p{L}\p{N}]/u.test(s)),
    recipient: field(48),
    message: field(350),
    festival,
    lang: z.enum(["en", "hi", "ta"]),
    theme: z.enum(["Classic", "Stardust"]),
    group: z.enum(groups),
    publicSender: z.boolean(),
    magic: z.enum(ids).optional(),
    topic: z.string().max(40).optional(),
    general: z.boolean().optional(),
    chime: z.boolean().optional(),
    addWheel: z.boolean().optional(),
  })
  .refine(
    (w) =>
      settingsFit(w) &&
      (!w.addWheel ||
        w.magic === "portal" ||
        (!w.magic && w.festival === "new-year")),
  );
const event = z.strictObject({
  festival,
  magic: z.enum(ids).optional(),
  event: z.enum([
    "selected",
    "portal",
    "fortune",
    "letter",
    "replay",
    "reply",
    "page_view",
    "start",
    "santa",
    "gift",
    "reveal",
    "complete",
    "creator",
    "created",
    "share",
    "shared",
    "copy",
    "recipient_open",
    "converted",
    "download",
    "language",
  ]),
  language: z.enum(["", "en", "ta", "hi"]),
  source: z.enum(["", "direct", "internal", "search", "social", "referral"]),
});
const digest = (s: string) => createHash("sha256").update(s).digest();
const fail = (error: string, status = 400) =>
  Response.json({ error }, { status });
export async function POST(
  req: Request,
  { params }: { params: Promise<{ action: string }> },
) {
  const { action } = await params;
  if (!["event", "create", "report", "admin"].includes(action))
    return fail("Unknown request", 404);
  if (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
      "application/json" ||
    req.headers.get("sec-fetch-site") === "cross-site" ||
    (req.headers.get("origin") &&
      ![
        "https://" + req.headers.get("host"),
        "http://" + req.headers.get("host"),
      ].includes(req.headers.get("origin")!))
  )
    return fail("Invalid origin", 403);
  if (Number(req.headers.get("content-length")) > 4096)
    return fail("Too long", 413);
  try {
    if (
      !(await limit(
        req,
        action,
        action === "event" ? 120 : action === "admin" ? 15 : 8,
      ))
    )
      return fail("Please wait a minute before trying again.", 429);
    const reader = req.body?.getReader();
    if (!reader) return fail("Missing request");
    let buf = Buffer.alloc(0);
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (buf.length + value.length > 4096) return fail("Too long", 413);
      buf = Buffer.concat([buf, value]);
    }
    let data;
    try {
      data = JSON.parse(buf.toString());
    } catch {
      return fail("Invalid JSON");
    }
    if (action === "admin") {
      const token = process.env.ADMIN_TOKEN;
      if (
        !token ||
        token.length < 32 ||
        !timingSafeEqual(
          digest(req.headers.get("authorization") || ""),
          digest("Bearer " + token),
        )
      )
        return fail("Access denied", 401);
      const command = z
        .strictObject({
          remove: z.string().optional(),
          dismiss: z.string().optional(),
        })
        .safeParse(data);
      if (!command.success || (data.remove && data.dismiss))
        return fail("Invalid command");
      const target = data.remove || data.dismiss;
      if (target) {
        if (!goodId(target)) return fail("Invalid ID");
        await moderate(target, data.remove ? "remove" : "dismiss");
      }
      return Response.json(await stats(), {
        headers: { "Cache-Control": "private, no-store" },
      });
    }
    if (action === "create") {
      const result = wish.safeParse(data);
      if (!result.success)
        return fail(
          "Check your name and message. Use a name and a respectful greeting without links, threats, spam or markup.",
        );
      const id = randomBytes(16).toString("hex");
      await save(id, result.data);
      return Response.json({
        path: "/wish/" + result.data.festival + "/" + id,
      });
    }
    if (action === "report") {
      if (
        !z.strictObject({ id: z.string().refine(goodId) }).safeParse(data)
          .success
      )
        return fail("Invalid request");
      await moderate(data.id);
    }
    if (action === "event") {
      const result = z
        .union([event, z.array(event).min(1).max(18)])
        .safeParse(data);
      if (!result.success) return fail("Invalid event");
      const items = Array.isArray(result.data) ? result.data : [result.data];
      await count(
        items.map((v) =>
          [
            v.event,
            v.festival,
            v.language,
            v.source,
            ...(v.magic ? [v.magic] : []),
          ].join("|"),
        ),
      );
    }
    return Response.json({ ok: true });
  } catch {
    return fail("Service unavailable. Please try again later.", 503);
  }
}
