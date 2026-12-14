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
const field = (n: number) =>
  z
    .string()
    .trim()
    .max(n)
    .refine(
      (s) =>
        !/[<>\u0000-\u0008\u000b-\u001f\u202a-\u202e]|https?:|www\./iu.test(s),
    );
const festival = z.enum(["christmas", "new-year"]);
const wish = z.strictObject({
  sender: field(48).refine((s) => /[\p{L}\p{N}]/u.test(s)),
  recipient: field(48),
  message: field(350),
  festival,
  lang: z.enum(["en", "hi", "ta"]),
  theme: z.enum(["Classic", "Stardust"]),
  group: z.enum(groups),
  publicSender: z.boolean(),
});
const event = z.strictObject({
  festival,
  event: z.enum([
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
    !req.headers.get("content-type")?.startsWith("application/json") ||
    req.headers.get("sec-fetch-site") === "cross-site" ||
    (req.headers.get("origin") &&
      ![
        "https://" + req.headers.get("host"),
        "http://" + req.headers.get("host"),
      ].includes(req.headers.get("origin")!))
  )
    return fail("Invalid origin", 403);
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
      if (data?.remove && goodId(data.remove))
        await moderate(data.remove, true);
      return Response.json(await stats(), {
        headers: { "Cache-Control": "private, no-store" },
      });
    }
    if (action === "create") {
      const result = wish.safeParse(data);
      if (!result.success)
        return fail(
          "Check your name and message. Links, markup and control characters are not allowed.",
        );
      const id = randomBytes(16).toString("hex");
      await save(id, result.data);
      return Response.json({
        path: "/wish/" + result.data.festival + "/" + id,
      });
    }
    if (action === "report") {
      if (typeof data?.id !== "string" || !goodId(data.id))
        return fail("Invalid request");
      await moderate(data.id);
    }
    if (action === "event") {
      const result = event.safeParse(data);
      if (!result.success) return fail("Invalid event");
      const v = result.data;
      await count([v.event, v.festival, v.language, v.source].join("|"));
    }
    return Response.json({ ok: true });
  } catch {
    return fail("Service unavailable. Please try again later.", 503);
  }
}
