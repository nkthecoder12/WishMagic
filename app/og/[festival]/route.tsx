import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { festivals, validFestival } from "../../../lib/festivals";
import { getWish } from "../../../lib/store";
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
export async function GET(
  req: Request,
  { params }: { params: Promise<{ festival: string }> },
) {
  const { festival } = await params;
  if (!validFestival(festival)) return new Response(null, { status: 404 });
  const f = festivals[festival],
    id = new URL(req.url).searchParams.get("id");
  const [bg, santa, w] = await Promise.all([
    image(f.background),
    f.character ? image(f.character) : null,
    id ? getWish(id) : null,
  ]);
  const sender = w?.publicSender && w.festival === festival ? w.sender : "";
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
        <div style={{ fontSize: 36 }}>WishMagic</div>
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
        "Cache-Control": id ? "private, no-store" : "public, max-age=86400",
      },
    },
  );
}
