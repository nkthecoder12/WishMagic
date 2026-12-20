import type { Magic } from "./magic";
export const languages = { en: "English", ta: "தமிழ்", hi: "हिन्दी" };
export const groups = [
  "General",
  "Friends",
  "Family",
  "Parents",
  "Partner",
  "Colleagues",
] as const;
export type Lang = keyof typeof languages;
export type Wish = {
  festival: keyof typeof festivals;
  sender: string;
  recipient: string;
  message: string;
  lang: Lang;
  group: (typeof groups)[number];
  theme: "Classic" | "Stardust";
  publicSender: boolean;
  magic?: Magic;
  topic?: string;
  general?: boolean;
  chime?: boolean;
  addWheel?: boolean;
};
const base = {
  languages,
  accent: "#ffda88",
  font: "Great Vibes",
  arrival: 1.1,
};
export const festivals = {
  christmas: {
    ...base,
    id: "christmas",
    name: "Christmas",
    date: "2026-12-25",
    background: "village",
    character: "santa",
    gift: "gift",
    particles: "snow",
    scene: "present",
    next: "new-year",
    title: "Merry Christmas 2026 | Animated greetings with your name",
    description:
      "Open a gift from Santa in a snowy village and send a personal Christmas wish in English, Tamil or Hindi.",
    related: "christmas-wishes",
    headline: {
      en: "Merry Christmas",
      ta: "இனிய கிறிஸ்துமஸ் நல்வாழ்த்துகள்",
      hi: "क्रिसमस की शुभकामनाएँ",
    },
    templates: {
      en: [
        "May the lights in every window remind you how many hearts have a warm place for you. Merry Christmas!",
        "I wish we could wrap up one of our long, silly evenings and put it under the tree. Here’s to a hundred more.",
        "The best sound of Christmas is everyone talking at once around our table. I’m so lucky to be part of this family.",
        "You made ordinary December mornings feel like magic. This Christmas, I hope some of that wonder finds its way back to you.",
        "My favourite part of Christmas is the quiet minute after everyone leaves, when it’s just you, me and the tree lights.",
        "Thanks for turning busy days into a team effort. I hope your Christmas brings slow mornings and a very quiet inbox.",
      ],
      ta: [
        "கிறிஸ்துமஸ் நட்சத்திரத்தின் ஒளி போல உங்கள் இல்லம் அன்பாலும் மகிழ்ச்சியாலும் நிறையட்டும்.",
        "நாம் சேர்ந்து சிரித்த தருணங்கள் எல்லாம் எனக்குக் கிடைத்த பரிசுகள். இனிய கிறிஸ்துமஸ் வாழ்த்துகள்!",
        "நம் வீட்டில் ஒலிக்கும் சிரிப்புதான் எனக்குப் பிடித்த கிறிஸ்துமஸ் பாடல். என்றும் ஒன்றாக மகிழ்வோம்.",
        "என் சிறு வயது கிறிஸ்துமஸ் நாட்களை அழகாக்கிய அம்மா அப்பாவுக்கு என் அன்பும் நன்றியும்.",
        "உன் கை பிடித்து நடக்கும் ஒவ்வொரு மாலையும் எனக்குத் திருநாள்தான். இனிய கிறிஸ்துமஸ்!",
        "வேலை நாட்களை இனிமையாக்கிய உங்களுக்கு மனம் நிறைந்த நன்றி. இந்த விடுமுறை அமைதியாக அமையட்டும்.",
      ],
      hi: [
        "क्रिसमस की रोशनी में आपके घर का हर कोना प्यार और हँसी से भर जाए।",
        "काश हमारी लंबी गपशप भी तोहफ़े में भेजी जा सकती! इस क्रिसमस फिर साथ बैठें और खूब हँसें।",
        "सबकी आवाज़ों से गूँजता हमारा घर ही मेरा सबसे प्यारा क्रिसमस गीत है।",
        "माँ और पापा, मेरे बचपन के हर क्रिसमस में जादू भरने के लिए शुक्रिया।",
        "पेड़ की झिलमिलाती रोशनी में तुम्हारा हाथ थामना ही मेरा सबसे प्यारा तोहफ़ा है।",
        "आपके साथ मुश्किल काम भी आसान लगा। क्रिसमस पर आपको सुकून के पल मिलें।",
      ],
    },
  },
  "new-year": {
    ...base,
    id: "new-year",
    name: "New Year",
    date: "2027-01-01",
    background: "sky",
    character: null,
    gift: null,
    particles: "fireworks",
    scene: "midnight",
    next: null,
    title: "Happy New Year 2027 wishes with name and fireworks",
    description:
      "Watch the sky light up and send a personalized New Year greeting for 2027.",
    related: "new-year-wishes",
    headline: {
      en: "Happy New Year 2027",
      ta: "இனிய புத்தாண்டு 2027",
      hi: "नव वर्ष 2027 की शुभकामनाएँ",
    },
    templates: {
      en: [
        "May 2027 bring you the courage to begin, the time to wander and someone to call with every little bit of good news.",
        "Let’s put a few more adventures on the calendar and leave plenty of room for the unplanned ones. Happy 2027!",
        "May this year bring us more crowded tables, longer calls and fewer goodbyes at the station.",
        "For all the years you made room for my dreams, I hope 2027 gives you time to follow your own.",
        "Twelve new months to make small memories with you. I can’t wait for the first one.",
        "Here’s to good questions, kind teammates and work we’ll look back on with pride in 2027.",
      ],
      ta: [
        "புதிய ஆண்டில் உங்கள் கனவுகளுக்கு வழியும் மனதிற்கு அமைதியும் கிடைக்கட்டும்.",
        "இந்த ஆண்டும் நம் நட்பில் புதிய கதைகளும் தீராத சிரிப்பும் சேரட்டும்.",
        "நம் குடும்பம் ஒன்றுகூடும் நாட்கள் இந்த ஆண்டு அதிகமாகட்டும்.",
        "அம்மா அப்பா, உங்கள் ஆசைகள் நிறைவேறும் ஆண்டாக இது அமையட்டும்.",
        "உன்னுடன் இன்னும் ஓராண்டு பயணிக்கப் போகும் மகிழ்ச்சியே தனி.",
        "நமது கூட்டு முயற்சிகள் இனிய வெற்றிகளாக மலரட்டும்.",
      ],
      hi: [
        "नया साल आपके सपनों को रास्ता और आपके मन को सुकून दे।",
        "इस साल हमारी दोस्ती की किताब में कई मज़ेदार किस्से जुड़ें।",
        "नए साल में हम सबको एक साथ बैठने के और भी मौके मिलें।",
        "माँ और पापा, यह साल आपके अपने सपने पूरे करने का हो।",
        "तुम्हारे साथ हर सुबह एक नई शुरुआत है। नया साल मुबारक हो।",
        "हमारी मेहनत रंग लाए और हम एक दूसरे की सफलता का जश्न मनाएँ।",
      ],
    },
  },
} as const;
export type Festival = keyof typeof festivals;
export const validFestival = (v: string): v is Festival =>
  Object.hasOwn(festivals, v);
export const blank = (festival: Festival = "christmas"): Wish => ({
  festival,
  sender: "",
  recipient: "",
  message: "",
  group: "General",
  lang: "en",
  theme: "Classic",
  publicSender: false,
});
export const words = (w: Wish) =>
  w.message.trim() ||
  festivals[w.festival].templates[w.lang][groups.indexOf(w.group)];
export const heading = (w: Wish) =>
  festivals[w.festival].headline[w.lang] +
  (w.recipient ? ", " + w.recipient : "") +
  "!";
export const sign = (w: Wish) =>
  w.sender
    ? (w.group === "Colleagues"
        ? { en: "Best wishes, ", ta: "நல்வாழ்த்துகளுடன், ", hi: "सादर, " }
        : { en: "With love, ", hi: "सप्रेम, ", ta: "அன்புடன், " })[w.lang] +
      w.sender
    : "";
