import type { Festival } from "../lib/festivals";
export function enabled() {
  try {
    return localStorage.getItem("metrics") === "yes";
  } catch {
    return false;
  }
}
let loaded = false;
export function track(
  event: string,
  festival: Festival = "christmas",
  language = "",
  source = "",
) {
  if (!enabled()) return;
  const payload = { event, festival, language, source };
  fetch("/api/event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
  if (location.pathname.startsWith("/wish/")) return;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  if (!ga || !/^G-[A-Z0-9]+$/.test(ga)) return;
  const win = window as Window & { dataLayer?: unknown[] };
  win.dataLayer ??= [];
  function tag(...args: unknown[]) {
    win.dataLayer!.push(arguments);
  }
  const safe = {
    page_location: location.origin + "/" + festival,
    page_title: "WishMagic",
    page_referrer: location.origin + "/",
  };
  if (!loaded) {
    loaded = true;
    const script = document.createElement("script");
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
    script.async = true;
    document.head.append(script);
    tag("js", new Date());
    tag("config", ga, {
      ...safe,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  }
  tag("event", event, { ...payload, ...safe });
}
export function visit(f?: Festival) {
  let host = "";
  try {
    host = new URL(document.referrer).hostname;
  } catch {}
  track(
    "page_view",
    f,
    "",
    !host
      ? "direct"
      : host === location.hostname
        ? "internal"
        : /google|bing|duckduckgo/.test(host)
          ? "search"
          : /facebook|instagram|whatsapp|t\.co/.test(host)
            ? "social"
            : "referral",
  );
}
