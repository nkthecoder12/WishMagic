import type { Festival, Lang, Wish } from "./festivals";
type Page = {
  title: string;
  intro: string;
  sections?: [string, string][];
  festival?: Festival;
  lang?: Lang;
  group?: Wish["group"];
  list?: boolean;
  examples?: string[];
};
export const pages: Record<string, Page> = {
  templates: {
    title: "Find the right words",
    intro:
      "Choose a festival and a tone. Each line opens in the creator so you can add a name, edit the wording and preview it before you send.",
  },
  "christmas-wishes": {
    title: "Merry Christmas wishes for 2026",
    intro:
      "Match your wish to the way you usually talk. If you rarely write a long note, one specific detail will mean more than a paragraph of grand promises.",
    list: true,
    sections: [
      [
        "Make the greeting yours",
        "Start with a memory from this December. Name the song you both keep humming, the cake that sank in the middle or the neighbour who always puts up lights first. Then add something you hope to do together in January.",
      ],
    ],
  },
  "christmas-wishes-for-friends": {
    title: "Christmas wishes for friends",
    intro:
      "A good friendship note sounds like the middle of a conversation. Pick up an old thread, add a shared joke or suggest the next time you’ll meet.",
    group: "Friends",
    examples: [
      "Our December tradition seems to be saying we’ll meet soon. This year I’m bringing cake on the 26th. Are you in?",
      "Across all these miles, I still know exactly how you laugh. Merry Christmas, my oldest friend.",
      "Thanks for picking up on the hard days too. I hope Christmas is gentle with you this year.",
    ],
    sections: [
      [
        "For someone who’s had a hard year",
        "Leave room for mixed feelings. A simple offer of a walk or a phone call can be a kinder gift than a demand to cheer up. Make the invitation easy to decline.",
      ],
    ],
  },
  "christmas-wishes-for-family": {
    title: "Christmas wishes for family",
    intro:
      "Think of a moment everyone at home would recognise. A familiar smell, a seat at the table or a line from an old song can bring the whole room back.",
    group: "Family",
    examples: [
      "Save me a corner piece of the plum cake. I’m sending all my love until I can be there to ask in person.",
      "To the cousins who turned every family photo into an adventure, let’s keep the tradition going.",
      "I miss the way we used to count the stars in the windows on the way home. Christmas always brings me back to you.",
    ],
    sections: [
      [
        "Writing to a family group",
        "Choose a memory that includes the newest family members too. Invite each household to send a photo of one decoration and the story behind it.",
      ],
    ],
  },
  "christmas-wishes-in-tamil": {
    title: "தமிழில் கிறிஸ்துமஸ் வாழ்த்துகள்",
    intro:
      "அன்பானவரின் பெயருடன் ஒரு சிறிய நினைவையும் சேர்த்துப் பாருங்கள். உங்கள் சொந்தக் குரலில் சொல்லும் வாழ்த்து மனதில் நீண்ட நாள் நிற்கும்.",
    lang: "ta",
    list: true,
    sections: [
      [
        "மரியாதையுடன் எழுத",
        "பெரியவர்களுக்கு எழுதும்போது “உங்கள்” என்றும் நெருங்கிய நண்பருக்கு “உன்” என்றும் தொடங்கலாம். இறுதியில் அடுத்த சந்திப்பைப் பற்றி ஒரு வரி சேர்க்கலாம்.",
      ],
    ],
  },
  "christmas-wishes-in-hindi": {
    title: "क्रिसमस की हार्दिक शुभकामनाएँ",
    intro:
      "इस बार नाम के साथ कोई छोटी सी याद भी भेजिए। साथ बिताई हुई एक शाम का ज़िक्र आपके संदेश को खास बना सकता है।",
    lang: "hi",
    list: true,
    sections: [
      [
        "अपना संदेश कैसे लिखें",
        "बड़ों के लिए “आप” और दोस्तों के लिए अपनी रोज़ की बोली चुनें। आख़िर में मिलने की कोई छोटी सी योजना जोड़ दें।",
      ],
    ],
  },
  "christmas-traditions": {
    title: "Christmas traditions to make your own",
    intro:
      "A tradition can begin with a scrap of paper and ten minutes after dinner. Here are four ways to build a small ritual that everyone can take part in, even from far away.",
    sections: [
      [
        "A star in the window",
        "Choose a paper star together and let a different person hang it each December. Before switching on the lights, ask them to name somebody who made the year brighter. Send that person a note while the memory is fresh. If you live apart, choose a time to light your windows together.",
      ],
      [
        "The travelling recipe",
        "During the next round of Christmas baking, record the details a recipe usually misses. How thick should the batter feel? Which bowl did your grandfather use? Write the answers beside the ingredients, photograph the page and pass it to the next cook. Leave space for their experiments.",
      ],
      [
        "A carol across time zones",
        "Pick a short refrain that everyone knows. Ask each household to record it at a comfortable time, then play the recordings in order after dinner. A child tapping a spoon or a relative humming a few bars belongs in the collection too. Ask before forwarding a recording outside the family.",
      ],
      [
        "A box for next December",
        "Keep a small envelope beside the decorations. Everyone can tuck in one good memory or a drawing before the tree comes down. Next year, open it before putting up the first ornament. Give people the choice to read silently, especially when a loved one is missing from the room.",
      ],
    ],
  },
  "new-year-wishes": {
    festival: "new-year",
    title: "Happy New Year 2027 wishes",
    intro:
      "Some friends want a fresh start. Others want to hold on to a good thing. Choose a wish that leaves room for either, then add one plan you’d love to share.",
    list: true,
    sections: [
      [
        "When midnight is too late",
        "Schedule a morning call in their local time. Ask about the first thing they want to do this year and offer to join them for it. A walk counts.",
      ],
    ],
  },
  "inspirational-new-year-messages": {
    festival: "new-year",
    title: "A little courage for 2027",
    intro:
      "Encouragement works best when it notices the effort someone has already made. Open with a detail from their year, then give them a little room to dream.",
    examples: [
      "May your first small step in January lead somewhere you couldn’t imagine in December.",
      "This year, I hope you’re as patient with yourself as you’ve always been with me.",
      "You kept going through a difficult season. I hope 2027 gives you time to enjoy what you built.",
      "Here’s to the quiet kind of progress you only see when you look back in December.",
    ],
    sections: [
      [
        "Offer to be there",
        "If they’re getting back to a hobby, offer a Saturday to do it together. For a friend starting a job, set a reminder to ask how the second week went.",
      ],
    ],
  },
  countdown: {
    festival: "new-year",
    title: "Countdown to 2027",
    intro:
      "Count down to midnight on 1 January in your device’s time zone. Friends abroad will see the time remaining where they are.",
    sections: [
      [
        "Before the last minute",
        "Write your greeting early and keep the link ready. If you’re gathering together, ask everyone for a favourite moment from 2026 before the countdown begins.",
      ],
    ],
  },
  festivals: {
    title: "Upcoming festivals",
    intro:
      "Christmas on 25 December 2026 and New Year’s Day on 1 January 2027 are our first two celebrations. Explore both below.",
    sections: [
      [
        "Looking ahead",
        "We’re planning greetings for Pongal, Diwali, Holi, Ramadan and Valentine’s Day, along with birthdays and anniversaries.",
      ],
    ],
  },
  about: {
    title: "About WishMagic",
    intro:
      "WishMagic turns a few words into a small celebration you can send by link. We write each set of wishes around a relationship, from the friend you miss to the team that got you through December.",
    sections: [
      [
        "How it works",
        "Choose Christmas or New Year, type your name and preview the message. Change any words that feel unlike you. The recipient can read it without installing anything or signing up.",
      ],
      [
        "Our approach",
        "We use original illustrations, optional synthesized music and lightweight motion. We welcome corrections to the English, Tamil and Hindi wording through our contact page.",
      ],
    ],
  },
  contact: {
    title: "Contact WishMagic",
    intro:
      "For a greeting that feels unsafe, open its menu and choose Report this wish. Reports flag the greeting for administrator review.",
    sections: [
      [
        "Removal requests",
        "Include the greeting link and a short explanation. Avoid sending the message itself or sensitive personal information.",
      ],
      [
        "Suggestions and accessibility",
        "Tell us the page, device and what you were trying to do. For wording corrections, include the language and the line you’d change.",
      ],
    ],
  },
  privacy: {
    title: "Privacy and cookie choices",
    intro:
      "Greetings are unlisted. Anyone who gets a link can read and forward it. Avoid confidential information. Links expire after 180 days. Copies, screenshots and cached social previews may last longer.",
    sections: [
      [
        "What we store",
        "We store your greeting fields, random link ID, timestamps and report count. Reported links are available to administrators for review. Your sender name appears in the social image only if you opt in. Contact us to request removal.",
      ],
      [
        "Site operation",
        "Hosting and database providers process requests to deliver the site. Hosting logs may include IP addresses and paths. Our abuse controls use a keyed digest of the network address in short-lived counters. A session flag helps identify when a recipient creates a greeting.",
      ],
      [
        "Optional measurement",
        "Measurement is off by default. If enabled, we count actions by festival, language and broad referral type for up to 90 days. Google Analytics, when configured, may set cookies and process device and interaction data. We omit names, message text and wish identifiers from event fields. Change your choice below and clear existing cookies through your browser.",
      ],
      [
        "Advertising and sharing",
        "Ads are off by default. Where enabled on editorial content, Google and its partners may use cookies and device information subject to your advertising choices in the consent platform. Sharing services receive the link when you use them. Downloaded cards contain the visible greeting.",
      ],
    ],
  },
  terms: {
    title: "Terms and conditions",
    intro:
      "Use WishMagic for lawful personal greetings. Send only to people who would welcome the message. You remain responsible for the text and names you submit.",
    sections: [
      [
        "Respect others",
        "Do not send harassment, impersonation, spam, unlawful content or private information without permission. We can remove abusive greetings and limit repeated requests.",
      ],
      [
        "Permission to deliver",
        "You retain rights in your message and give us permission to store and display it to people with the link. You may share the resulting cards for personal use.",
      ],
      [
        "Availability",
        "Keep your own copy of anything important. Links are temporary and availability can change. Contact us about errors or requests to remove a greeting.",
      ],
    ],
  },
};
