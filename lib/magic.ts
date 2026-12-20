import type { Festival, Wish, Lang } from "./festivals";
export const target = 2027;
export const ids = [
  "santa",
  "portal",
  "wheel",
  "letter",
  "globe",
  "stars",
  "cookie",
] as const;
export type Magic = (typeof ids)[number];
type Entry = {
  name: string;
  path: string;
  festival: Festival;
  collection: "Christmas" | "New Year" | "Quick Magic";
  caption: string;
  tip: string;
  idea: string;
  action: [string, string, string];
  delay: number;
};
export const experiences: Record<Magic, Entry> = {
  santa: {
    name: "Santa’s Secret Delivery",
    path: "/christmas/santa-surprise",
    festival: "christmas",
    collection: "Christmas",
    caption:
      "Follow a sleigh across the snow and unwrap a gift from someone special.",
    tip: "Watch for a trail of gold above the village. When the parcel lands, tap its bow or press Enter. Skip the flight whenever you like.",
    idea: "Give a memory instead of a thing. Tell them which December evening you would wrap up and give back to them, right down to the song playing in the kitchen.",
    action: ["Open your gift", "பரிசைத் திறக்கவும்", "तोहफ़ा खोलें"],
    delay: 800,
  },
  portal: {
    name: "Portal to " + target,
    path: "/new-year/portal",
    festival: "new-year",
    collection: "New Year",
    caption: "Step through a ring of light into a sky full of fireworks.",
    tip: "Enter the portal to see a symbolic change of year. The fireworks play when you choose. For a timer, use the separate countdown page.",
    idea: "Start with something they achieved this year. Add one small adventure you would love to share with them next year, then leave the third wish to the stars.",
    action: [
      "Enter " + target,
      target + " ஆம் ஆண்டுக்குள் செல்லுங்கள்",
      target + " में प्रवेश करें",
    ],
    delay: 1450,
  },
  wheel: {
    name: "Spin Your Destiny",
    path: "/new-year/fortune-wheel",
    festival: "new-year",
    collection: "Quick Magic",
    caption:
      "Spin the wheel to uncover a little inspiration for the year ahead.",
    tip: "Spin once, wait for the pointer to settle and read the idea below it. Share the result to show a friend the same prompt, or play again for another.",
    idea: "Try this together on New Year’s Eve. Each person can turn their word into a tiny January plan. For adventure, take a different route on your next walk. No prizes, stakes or predictions.",
    action: ["Spin the wheel", "சக்கரத்தைச் சுழற்றுங்கள்", "पहिया घुमाएँ"],
    delay: 3950,
  },
  letter: {
    name: "Message From Your Future Self",
    path: "/new-year/future-self",
    festival: "new-year",
    collection: "New Year",
    caption: "Open a letter imagined from the last night of " + target + ".",
    tip: "Choose a subject that matters to you, then open the seal. The date is part of the story. The note is fictional and uses prepared writing, never a prediction.",
    idea: "Write to a student after a tough week or a friend starting a new job. Describe the small decision they might thank themselves for a year from now.",
    action: ["Open my message", "என் கடிதத்தைத் திறக்கவும்", "मेरा संदेश खोलें"],
    delay: 1050,
  },
  globe: {
    name: "Magical Snow Globe",
    path: "/christmas/snow-globe",
    festival: "christmas",
    collection: "Christmas",
    caption:
      "Shake up a tiny winter village to find a name hidden in the snow.",
    tip: "Tap the glass or swipe gently across the cabin. You can also focus the button below the globe and press Enter. No device permissions are needed.",
    idea: "Choose one detail that says home to you, perhaps a lamp by the door or a favourite mug. Weave it into the note waiting inside the globe.",
    action: ["Tap or swipe the globe", "பனிப் பந்தைத் தொடவும்", "स्नो ग्लोब को छुएँ"],
    delay: 950,
  },
  stars: {
    name: "Wish Among the Stars",
    path: "/experiences/stars",
    festival: "new-year",
    collection: "Quick Magic",
    caption: "Gather the stars and watch a name light up the sky.",
    tip: "Tap the brightest star to draw the constellation together. The name appears as real text, so even a long name in Tamil or Hindi can be read aloud.",
    idea: "Use the sky for a quiet thank-you, a birthday or a festive wish. If you live far apart, name one place you both remember watching the same sky.",
    action: ["Gather the stars", "நட்சத்திரங்களைச் சேருங்கள்", "सितारे समेटें"],
    delay: 1050,
  },
  cookie: {
    name: "Fortune Cookie",
    path: "/experiences/fortune-cookie",
    festival: "new-year",
    collection: "Quick Magic",
    caption:
      "Crack open a golden cookie for a pocket-sized note of encouragement.",
    tip: "Choose a mood and crack the cookie to reveal a thought. Sharing keeps this exact result. Replay for a fresh one whenever you like.",
    idea: "For a long-distance friend, try pairing a friendship cookie with a voice note about the last time you laughed together. These prompts are for fun only.",
    action: ["Break the cookie", "பிஸ்கட்டை உடைக்கவும்", "कुकी खोलें"],
    delay: 750,
  },
};
export const isMagic = (id: unknown): id is Magic =>
  typeof id === "string" && Object.hasOwn(experiences, id);
export const pathFor = (id: Magic, reply = false) =>
  "/create?experience=" + id + (reply ? "&reply=1" : "");
export function accepts(id: Magic, festival: Festival) {
  return id === "stars" || experiences[id].festival === festival;
}
export const letterTopics = [
  "General motivation",
  "Students",
  "Friends",
  "Family",
  "Couples",
  "Working professionals",
  "Personal growth",
] as const;
export const cookieTopics = [
  "Motivation",
  "Friendship",
  "Happiness",
  "Personal growth",
] as const;
export const topics = (id?: Magic): readonly string[] =>
  id === "letter" ? letterTopics : id === "cookie" ? cookieTopics : [];
export function settingsFit(
  w: Pick<Wish, "magic" | "festival" | "topic" | "general">,
) {
  return (
    (!w.magic || accepts(w.magic, w.festival)) &&
    (w.topic === undefined || topics(w.magic).includes(w.topic)) &&
    (!w.general || w.magic === "stars" || w.magic === "cookie")
  );
}
export const localize = (lang: Lang, copy: readonly string[]) =>
  copy[lang === "ta" ? 1 : lang === "hi" ? 2 : 0] || copy[0];
export const segments = [
  "Success",
  "Happiness",
  "Love",
  "Opportunity",
  "Adventure",
  "Growth",
  "Peace",
  "Prosperity",
];
export const wheelAngle = (index: number) => 5 * 360 - 45 * index;
export const closing = (angle: number) =>
  ((Math.round(-angle / 45) % 8) + 8) % 8;
export function choose(
  id: Magic,
  topic: string | undefined,
  previous: number | undefined,
  random = Math.random,
) {
  const cookie = id === "cookie",
    n = cookie ? 3 : 24;
  const start = cookie
    ? Math.max(
        0,
        cookieTopics.findIndex((t) => t === topic),
      ) * 3
    : 0;
  const candidate = start + Math.floor(random() * n);
  return candidate === previous
    ? start + ((candidate - start + 1) % n)
    : candidate;
}
export function validResult(id: Magic, n: string | null) {
  if (!n || !/^\d{1,2}$/.test(n)) return;
  const max = id === "wheel" ? 24 : id === "cookie" ? 12 : 0;
  return +n < max ? +n : undefined;
}
