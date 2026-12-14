"use client";
import { useEffect, useRef, useState } from "react";
import { enabled, visit } from "./metrics";
import { Festival } from "../lib/festivals";
import { Logo, MenuButton } from "./Nav";
export function Header({ festival }: { festival: Festival }) {
  useEffect(() => visit(festival), []);
  return (
    <header>
      <Logo />
      <MenuButton />
    </header>
  );
}
export function Choices() {
  const [on, set] = useState(false);
  useEffect(() => set(enabled()), []);
  return (
    <button
      aria-pressed={on}
      className="secondary"
      onClick={() => {
        localStorage.setItem("metrics", on ? "no" : "yes");
        location.reload();
      }}
    >
      {on ? "Disable" : "Allow"} optional analytics
    </button>
  );
}
export function Ad() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
    slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  const live =
    process.env.NEXT_PUBLIC_ADS_APPROVED === "yes" &&
    /^ca-pub-\d{16}$/.test(client || "") &&
    /^\d+$/.test(slot || "");
  const started = useRef(false);
  useEffect(() => {
    if (!live) return;
    const win = window as Window & {
      adsbygoogle?: object[];
      wishMagicAdsAllowed?: boolean;
    };
    function start() {
      if (started.current || win.wishMagicAdsAllowed !== true) return;
      started.current = true;
      const s = document.createElement("script");
      s.async = true;
      s.crossOrigin = "anonymous";
      s.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
        client;
      document.head.append(s);
      (win.adsbygoogle ??= []).push({});
    }
    start();
    window.addEventListener("wm-ad-consent", start);
    return () => window.removeEventListener("wm-ad-consent", start);
  }, [live]);
  return live ? (
    <aside className="my-24 min-h-[300px] text-center text-xs">
      Advertisement
      <ins
        className="adsbygoogle block h-[250px] w-full"
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="horizontal"
      />
    </aside>
  ) : null;
}
