"use client";
import { adPermission, type Decision } from "../lib/consent";
import { adConfigured } from "../lib/publisher";
import { useEffect, useRef, useState } from "react";
import { enabled, visit } from "./metrics";
import { Festival } from "../lib/festivals";
import { Logo, MenuButton } from "./Nav";
export function Header({ festival }: { festival: Festival }) {
  useEffect(() => visit(festival), []);
  return (
    <header>
      <Logo />
      <div className="tools">
        <a className="library-shortcut" href="/templates">
          Wishes
        </a>
        <a className="create-shortcut" href="/create">
          Create
        </a>
        <MenuButton />
      </div>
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
        try {
          localStorage.setItem("metrics", on ? "no" : "yes");
          if (on) {
            sessionStorage.removeItem("received");
            sessionStorage.removeItem("waitingView");
          }
        } catch {
          window.alert(
            "Storage is unavailable. Optional analytics needs a saved preference.",
          );
          return;
        }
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
  const live = adConfigured(client, slot, process.env.NEXT_PUBLIC_ADS_APPROVED);
  const started = useRef(false);
  const [canReview, setCanReview] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const winRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!live) return;
    type Result = Decision & { listenerId?: number };
    const win = window as Window & {
      googlefc?: {
        callbackQueue?: Record<string, () => void>[];
        showRevocationMessage?: () => void;
      };
      __tcfapi?: (
        cmd: string,
        v: number,
        cb: (data: Result, success: boolean) => void,
        id?: number,
      ) => void;
    };
    let active = true,
      listener: number | undefined;
    const cmp = (win.googlefc ??= {});
    const queue = (cmp.callbackQueue ??= []);
    queue.push({
      CONSENT_API_READY: () => {
        if (!active) return;
        if (typeof win.googlefc?.showRevocationMessage === "function") {
          winRef.current = () => win.googlefc?.showRevocationMessage?.();
          setCanReview(true);
        }
        win.__tcfapi?.("addEventListener", 2, (data, success) => {
          if (!active) return;
          if (typeof data?.listenerId === "number") listener = data.listenerId;
          const ok = adPermission(data, success);
          setAllowed(ok);
          if (!ok) started.current = false;
        });
      },
    });
    // AdSense delivers the published Google CMP. Auto ads must be off.
    // No tag is loaded until the account, approval flag and slot are ready.
    if (!document.querySelector("script[data-festmagic-cmp]")) {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.dataset.festmagicCmp = "google";
      script.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
        client;
      document.head.append(script);
    }
    return () => {
      active = false;
      if (listener !== undefined)
        win.__tcfapi?.("removeEventListener", 2, () => {}, listener);
    };
  }, [live, client]);
  useEffect(() => {
    if (!live || !allowed || started.current) return;
    started.current = true;
    const w = window as Window & { adsbygoogle?: object[] };
    (w.adsbygoogle ??= []).push({});
  }, [live, allowed]);
  return live ? (
    <>
      {canReview && (
        <button
          className="secondary"
          onClick={() => {
            started.current = false;
            setAllowed(false);
            winRef.current?.();
          }}
        >
          Privacy and cookie settings
        </button>
      )}
      <aside className="my-24 min-h-[300px] text-center text-xs">
        {allowed && (
          <>
            Advertisement
            <ins
              className="adsbygoogle block h-[250px] w-full"
              data-ad-client={client}
              data-ad-slot={slot}
              data-ad-format="horizontal"
              data-full-width-responsive="true"
            />
          </>
        )}
      </aside>
    </>
  ) : null;
}
