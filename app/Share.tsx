"use client";
import { useEffect, useRef, useState } from "react";
import { animate } from "motion/mini";
import { X, Copy, Share2, Download, QrCode } from "lucide-react";
import { Wish, festivals, heading, words, sign } from "../lib/festivals";
import { experiences, localize, target } from "../lib/magic";
import { track } from "./metrics";
async function card(w: Wish, vertical: boolean) {
  await document.fonts?.ready;
  const f = festivals[w.festival],
    canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d")!;
  const width = (canvas.width = 1080),
    h = (canvas.height = vertical ? 1920 : 1080);
  const img = new Image();
  img.src = "/" + f.background + ".webp";
  if (img.decode) await img.decode();
  else if (!img.complete)
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });
  ctx.drawImage(
    img,
    (width - (h * img.width) / img.height) / 2,
    0,
    (h * img.width) / img.height,
    h,
  );
  ctx.fillStyle = "#030e32ad";
  ctx.fillRect(0, 0, width, h);
  ctx.textAlign = "center";
  const special =
    w.magic && (w.general || ["letter", "wheel", "cookie"].includes(w.magic));
  const sections = [
    special && w.magic
      ? experiences[w.magic].name + (w.recipient ? ", " + w.recipient : "")
      : heading(w),
    words(w),
    sign(w),
  ];
  function layout(scale: number) {
    return sections.flatMap((s, i) => {
      const size = Math.floor([85, 50, 54][i] * scale),
        font = i
          ? "400 " + size + "px Outfit, sans-serif"
          : "600 " + size + 'px "Cormorant Garamond", serif';
      ctx.font = font;
      const lines: string[] = [];
      let line = "";
      for (const part of typeof Intl.Segmenter === "function"
        ? new Intl.Segmenter(w.lang, { granularity: "grapheme" }).segment(s)
        : Array.from(s, (segment) => ({ segment }))) {
        if (
          ctx.measureText(line + part.segment).width > 915 ||
          part.segment === "\n"
        ) {
          const split = line.lastIndexOf(" ");
          if (part.segment !== "\n" && split > line.length / 2) {
            lines.push(line.slice(0, split));
            line = line.slice(split + 1);
          } else {
            lines.push(line);
            line = "";
          }
        }
        if (part.segment !== "\n") line += part.segment;
      }
      if (line) lines.push(line);
      return lines.map((text, j) => ({
        text,
        font,
        color: i === 1 ? "white" : "#ffdc8b",
        height: size * 1.52 + (j === 0 ? 28 : 0),
      }));
    });
  }
  let scale = 1,
    lines = layout(scale);
  const total = () => lines.reduce((a, b) => a + b.height, 0);
  while (total() > h * 0.73 && scale > 0.22) {
    scale -= 0.05;
    lines = layout(scale);
  }
  let y = (h - total()) / 2 - 50;
  for (const l of lines) {
    y += l.height;
    ctx.font = l.font;
    ctx.fillStyle = l.color;
    ctx.fillText(l.text, 540, y);
  }
  ctx.font = '600 48px "Cormorant Garamond"';
  ctx.fillStyle = "#ffdc8b";
  ctx.fillText("✦ FestMagic", 540, h - 64);
  const link = document.createElement("a");
  link.href = canvas.toDataURL();
  link.download = "FestMagic-" + (vertical ? "story" : "card") + ".png";
  link.click();
}
export default function Share({
  w,
  path,
  local,
  close,
  downloadOnly = false,
}: {
  w: Wish;
  path: string;
  local?: boolean;
  downloadOnly?: boolean;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    [qr, setQr] = useState(""),
    [status, set] = useState("");
  const url = location.origin + path,
    u = encodeURIComponent(url),
    title = w.magic
      ? localize(w.lang, [
          path.includes("result=")
            ? "Open this little piece of inspiration from FestMagic."
            : w.magic === "santa"
              ? "Someone sent you a Christmas surprise. Unwrap your gift!"
              : w.magic === "portal"
                ? "Your next chapter awaits. Enter " + target + "!"
                : "Something magical is waiting for you. Open your surprise!",
          "உங்களுக்காக ஓர் அற்புதப் பரிசு காத்திருக்கிறது!",
          "आपके लिए एक ख़ास सरप्राइज़ है!",
        ])
      : festivals[w.festival].headline[w.lang] + " ✨",
    txt = encodeURIComponent(title);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const a = animate(
        el,
        { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0)"] },
        { duration: 0.23 },
      );
      return () => a.stop();
    }
  }, []);
  async function act(type: string) {
    try {
      set("");
      if (type === "copy") {
        await navigator.clipboard.writeText(url);
        track("copy", w.festival, w.lang, "", w.magic);
        set("Link copied");
      } else if (type === "share") {
        await navigator.share({ title, text: title, url });
        track("shared", w.festival);
      } else if (type === "qr") {
        setQr(
          qr
            ? ""
            : await (await import("qrcode")).toDataURL(url, { width: 240 }),
        );
      } else {
        await card(w, type === "story");
        track("download", w.festival);
        set("Download requested");
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        set(
          downloadOnly
            ? "Unable to download here. Try a different browser."
            : "Unavailable here. Select and copy the link below.",
        );
    }
  }
  return (
    <dialog
      aria-label={downloadOnly ? "Download options" : "Share this wish"}
      ref={ref}
      onClose={close}
    >
      <button className="close" aria-label="Close" onClick={close}>
        <X />
      </button>
      <h2>{downloadOnly ? "Download options" : "Share this wish"}</h2>
      {!downloadOnly && (
        <>
          {local && (
            <p className="text-amber-200">
              Local development only. This link needs this local server and
              won’t work on other devices over the internet.
            </p>
          )}
          <p className="mb-4">Anyone with the link can view this greeting.</p>
        </>
      )}
      <div className="links">
        {!downloadOnly && (
          <>
            {typeof navigator.share === "function" && (
              <button onClick={() => act("share")}>
                <Share2 />
                Share…
              </button>
            )}
            <a
              href={"https://wa.me/?text=" + txt + "%20" + u}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a
              href={"https://t.me/share/url?url=" + u + "&text=" + txt}
              target="_blank"
              rel="noreferrer"
            >
              Telegram
            </a>
            <a
              href={"https://www.facebook.com/sharer/sharer.php?u=" + u}
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <button onClick={() => act("copy")}>
              <Copy />
              Copy link
            </button>
            <button onClick={() => act("qr")}>
              <QrCode />
              QR code
            </button>
          </>
        )}
        <button onClick={() => act("card")}>
          <Download />
          Square card
        </button>
        <button onClick={() => act("story")}>
          <Download />
          Story 9:16
        </button>
      </div>
      {!downloadOnly && (
        <input
          className="mt-4 w-full"
          readOnly
          value={url}
          onFocus={(e) => e.target.select()}
          aria-label="Greeting link"
        />
      )}
      <p role="status">{status}</p>
      {qr && (
        <img className="mx-auto mt-3" src={qr} alt="QR code for the greeting" />
      )}
    </dialog>
  );
}
