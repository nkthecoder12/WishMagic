import { isIP } from "node:net";

// Bounded text checks catch some explicit phrases. Reports still need human review.
const dangerous = [
  /\b(?:kill (?:you|yourself)|i will hurt you|go die|send nudes|rape you|porn(?:ography)?|nazi propaganda|white power|death to all|exterminate all|claim your prize|verify your account|send (?:your )?(?:otp|password))\b/u,
  /(?:जान से मार|मर जा|नंगी तस्वीर|अश्लील वीडियो|सबको मार डाल|नफ़रत फैलाओ|ओटीपी भेज|पासवर्ड भेज|इनाम जीतें)/u,
  /(?:கொன்றுவிடு|கொலை செய்வேன்|செத்துப் போ|நிர்வாணப் படம்|ஆபாச படம்|எல்லோரையும் கொல்|கடவுச்சொல்லை அனுப்பு|பரிசை வெல்ல)/u,
];
export function acceptable(s: string) {
  const v = s.normalize("NFKC").toLowerCase();
  if (
    /[<>\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\u200b\u2060\ufeff\p{Cs}]/u.test(
      v,
    )
  )
    return false;
  const visible = v.replace(/[\u200c\u200d]/gu, "").replace(/\s+/gu, " ");
  if (
    /(?:https?|ftp|javascript|data|mailto)\s*:|www\s*\.|(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}(?:\b|\/|$)|\b(?:\d{1,3}\.){3}\d{1,3}\b/iu.test(
      visible,
    )
  )
    return false;
  return !dangerous.some((pattern) => pattern.test(visible));
}
export function clientAddress(headers: Headers, proxy: string) {
  const key =
    proxy === "netlify"
      ? "x-nf-client-connection-ip"
      : proxy === "vercel"
        ? "x-vercel-forwarded-for"
        : "x-real-ip";
  const value = headers.get(key)?.trim() || "";
  return isIP(value) ? value : "unknown";
}
