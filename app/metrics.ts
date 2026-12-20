import type { Magic } from "../lib/magic";
import { tag } from "../lib/tag";
import type { Festival } from "../lib/festivals";
export function enabled() {
  try {
    return localStorage.getItem("metrics") === "yes";
  } catch {
    return false;
  }
}
let loaded = false;
type Sample = {
  event: string;
  festival: Festival;
  language: string;
  source: string;
  magic?: Magic;
};
let queue: Sample[] = [];
// Keep one isolated view in this tab until another view or an interaction arrives.
function restoreView() {
  try {
    const value = sessionStorage.getItem("waitingView");
    if (!value) return;
    sessionStorage.removeItem("waitingView");
    const [festival, source] = value.split("|");
    if (
      (festival === "christmas" || festival === "new-year") &&
      ["direct", "internal", "search", "social", "referral"].includes(source)
    )
      queue.push({ event: "page_view", festival, language: "", source });
  } catch {
    /* Optional storage. */
  }
}
let pending: number | undefined;
export function flush() {
  window.clearTimeout(pending);
  if (!enabled()) {
    queue = [];
    return;
  }
  if (!queue.length) return;
  if (queue.length === 1 && queue[0].event === "page_view") {
    const v = queue.shift()!;
    try {
      sessionStorage.setItem("waitingView", v.festival + "|" + v.source);
    } catch {
      /* Storage blocked. */
    }
    return;
  }
  const batch = queue.splice(0, 18);
  fetch("/api/event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(batch),
    keepalive: true,
  }).catch(() => {});
}
if (typeof window !== "undefined") {
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flush();
  });
}
export function track(
  event: string,
  festival: Festival = "christmas",
  language = "",
  source = "",
  magic?: Magic,
) {
  if (!enabled()) return;
  const payload = { event, festival, language, source, magic };
  // Collect a visit and interactions in a bounded batch. No idle animation telemetry.
  if (!queue.length) restoreView();
  queue.push(payload);
  window.clearTimeout(pending);
  if (queue.length >= 18) flush();
  else pending = window.setTimeout(flush, 5000);
  if (
    location.pathname.startsWith("/wish/") ||
    location.pathname === "/create" ||
    location.pathname === "/admin" ||
    location.search
  )
    return;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  if (!ga || !/^G-[A-Z0-9]+$/.test(ga)) return;
  const safe = {
    page_location: location.origin + "/" + festival,
    page_title: "FestMagic",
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
