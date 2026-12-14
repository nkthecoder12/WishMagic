import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { festivals, validFestival } from "../../../lib/festivals";
import { getWish, goodId, limit } from "../../../lib/store";
import sharp from "sharp";
async function image(key: string) {
  return (
    "data:image/png;base64," +
    (
      await sharp(await readFile(process.cwd() + "/public/" + key + ".webp"))
        .png()
        .toBuffer()
    ).toString("base64")
  );
}
const generic = new Map<string, Promise<ArrayBuffer>>();
export async function GET(
  req: Request,
  { params }: { params: Promise<{ festival: string }> },
) {
  const { festival } = await params;
  if (!validFestival(festival)) return new Response(null, { status: 404 });
  const f = festivals[festival],
    id = new URL(req.url).searchParams.get("id");
  if (id !== null) {
    if (!goodId(id)) return new Response(null, { status: 404 });
    try {
      if (!(await limit(req, "preview", 40)))
        return new Response(null, {
          status: 429,
          headers: { "Retry-After": "60" },
        });
      const w = await getWish(id);
      if (!w || w.festival !== festival)
        return new Response(null, { status: 404 });
      if (w.publicSender) return await render(f, w.sender);
    } catch {
      return new Response(null, { status: 503 });
    }
  }
  try {
    if (!generic.has(festival))
      generic.set(
        festival,
        render(f, "").then((r) => r.arrayBuffer()),
      );
    return new Response(await generic.get(festival), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": id ? "private, no-store" : "public, max-age=86400",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    generic.delete(festival);
    return new Response(null, { status: 503 });
  }
}
async function render(
  f: (typeof festivals)[keyof typeof festivals],
  sender: string,
) {
  const [bg, santa] = await Promise.all([
    image(f.background),
    f.character ? image(f.character) : null,
  ]);
  const fonts = await Promise.all(
    ["en", "ta", "hi"].map(async (name) => ({
      name,
      data: await readFile(process.cwd() + "/public/fonts/" + name + ".woff"),
    })),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#031635",
        color: "white",
      }}
    >
      <img
        src={bg}
        width={1200}
        height={675}
        style={{ position: "absolute", top: 0 }}
      />
      <div
        style={{
          position: "absolute",
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#00092866",
        }}
      />
      <div
        style={{
          display: "flex",
          width: 680,
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 36 }}>FestMagic</div>
        <div
          style={{
            fontSize: 112,
            color: "#ffdc85",
            lineHeight: 1.08,
            marginTop: 30,
          }}
        >
          {f.headline.en}
        </div>
        {sender && (
          <div
            style={{
              display: "flex",
              fontSize: sender.length > 24 ? 28 : 42,
              marginTop: 25,
            }}
          >
            From {sender}
          </div>
        )}
      </div>
      {santa && <img src={santa} width={407} height={490} />}
    </div>,
    {
      width: 1200,
      height: 630,
      fonts,
      headers: {
        "X-Robots-Tag": "noindex",
        "Cache-Control": sender ? "private, no-store" : "public, max-age=86400",
      },
    },
  );
}
