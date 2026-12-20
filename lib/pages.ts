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
      "Start with a short greeting below or explore a full collection. Select a line to open it in the creator. Change the words, add a name and check the preview before sharing.",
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
      "When I hear the first Christmas song in a shop, I still look around for you to make that face. Miss you, old friend.",
      "You made room for me at your table when I was new here. There’s a place at mine for you this Christmas.",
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
      "To everyone celebrating in a different city, let’s open one present together on a call. I’ll wait for you.",
      "Grandma, I tried your cake recipe. The kitchen smells like home, even if the icing needs another year of practice.",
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
        "தொலைவில் இருக்கும் உறவுகளுக்கு",
        "“இந்த முறையும் வாசலில் நீ கட்டிய நட்சத்திரத்தைத்தான் தொங்கவிட்டிருக்கிறோம். மாலையில் அழைக்கிறேன். சேர்ந்து விளக்கேற்றலாம்!” என்று ஒரு பழைய நினைவோடு இந்த ஆண்டுக்கான திட்டத்தையும் சேர்த்து எழுதலாம்.",
      ],
      [
        "வாழ்த்தை எப்படி முடிப்பது?",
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
        "दूर रह रहे किसी अपने के लिए",
        "“आज खिड़की में वही कागज़ वाला तारा लगाया जो हमने साथ बनाया था। शाम को वीडियो कॉल पर तुम्हें दिखाऊँ?” ऐसे छोटे से सवाल से बातचीत फिर शुरू हो सकती है।",
      ],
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
        "Whose midnight counts?",
        "The timer uses the date and time zone on this device. For a friend in another city, add their city to your phone’s world clock and send the link when their clock reaches midnight. Check your automatic time settings if the countdown seems wrong.",
      ],
      [
        "Before the last minute",
        "Write your greeting early and keep the link ready. If you’re gathering together, ask everyone for a favourite moment from 2026 before the countdown begins.",
      ],
    ],
  },
  festivals: {
    title: "Festival calendar for winter 2026–27",
    intro:
      "Plan two messages a week apart. Save a Christmas invitation for Friday, 25 December 2026 and a New Year note for Friday, 1 January 2027.",
    sections: [
      [
        "25 December · Christmas",
        "For a gathering, send the invitation a few days ahead. Include the local start time and ask guests to reply directly. Keep private addresses out of a greeting that might be forwarded.",
      ],
      [
        "1 January · New Year’s Day",
        "For friends across time zones, decide whether to send at their midnight or over breakfast. Save a vertical card if you expect a patchy connection when the clock turns.",
      ],
    ],
  },
  about: {
    title: "About FestMagic",
    intro:
      "FestMagic is a free greeting maker hosted at festmagic.netlify.app. It’s for anyone who wants to send a personal holiday note, including families who share a language but live far apart.",
    sections: [
      [
        "Why a greeting you can open?",
        "An ordinary chat can move quickly. Opening a present or watching the fireworks gives one message a moment of its own. Visitors can skip straight to sharing. Music is optional.",
      ],
      [
        "From an idea to a link",
        "Choose Christmas or New Year, enter a sender name and pick English, Tamil or Hindi. The recipient and custom note are optional. Preview the words, then save a link or download a square or vertical image. Reading a greeting requires no account.",
      ],
      [
        "How the library works",
        "The site offers original examples organized by relationship and occasion. The suggestions are fixed texts. Changing a language selects a different suggestion and leaves anything you typed alone. Original generated illustrations, animated layers and synthesized bells bring the scenes to life.",
      ],
      [
        "Safety and feedback",
        "A sender’s words belong to their greeting. We keep them out of the public library. Automated checks can miss harmful wording. The greeting menu lets readers flag a link for administrator review and possible removal. Use Contact to suggest a translation correction, request removal or ask about privacy.",
      ],
    ],
  },
  contact: {
    title: "Contact FestMagic",
    intro:
      "Use this page for privacy questions, removal requests, wording corrections and problems opening a greeting.",
    sections: [
      [
        "Report an unwanted greeting",
        "Open the greeting, choose Menu and select Report this wish. A successful report adds a flag for the administrator. Reporting does not delete a greeting or send a reply. Avoid forwarding harmful material.",
      ],
      [
        "Request removal or ask about your data",
        "Send the link or the final 32 characters of its address privately to the operator. State whether you want removal or have a privacy question. Do not include the message itself, passwords, identity documents or payment information.",
      ],
      [
        "Report a technical or language problem",
        "Include the public page, the language and what you expected to happen. A device and browser name can help reproduce a display issue. Crop any personal details out of screenshots.",
      ],
    ],
  },
  privacy: {
    title: "Privacy and cookie choices",
    intro:
      "FestMagic provides unlisted greetings. Anyone with the link can read and forward the greeting without signing in. Avoid confidential information and get permission before using someone else’s details.",
    sections: [
      [
        "What gets saved",
        "Creating a greeting saves the sender name, optional recipient and message, language, festival, relationship, animation choice and preview preference. The database also holds a random identifier, creation and expiry times and a count of reports. An administrator can review flagged links. We don’t ask for an account or a contact list.",
      ],
      [
        "Links, pictures and previews",
        "We ask search engines to leave individual greetings out of results. That does not control who has a copy. Link previews omit the recipient and message. They may include the sender in the image if the sender allows it. Sharing services receive a link when you use them. QR codes encode that link. Downloaded pictures include the visible text and are created in your browser.",
      ],
      [
        "Storage, expiry and removal",
        "Supabase PostgreSQL stores greeting records. A greeting stops opening after 180 days or earlier if removed. A scheduled database cleanup is designed to purge expired rows daily. Backup, hosting log and social cache retention can differ. A deletion cannot recall downloaded pictures or copies made elsewhere. Use Contact for a request and include the link privately.",
      ],
      [
        "Hosting and abuse prevention",
        "Netlify delivers pages and runs server functions. Hosting and database providers may process network addresses, request paths, device information and timestamps for operation and security. Paths may contain greeting IDs. The application uses a secret-keyed network address digest that changes each minute for request limits. The daily cleanup targets counters older than one hour. Provider logs are separate.",
      ],
      [
        "Your measurement choice",
        "Optional measurement is off by default. This browser saves your choice in local storage until changed or cleared. With permission a session flag in this tab helps count when a recipient creates a greeting. With consent, this tab can also hold one pending view so actions can be counted together. First-party totals include actions, festival, experience type, language and broad referral category. Reports use a 90-day window. The cleanup job removes older totals. These events exclude names, wish identifiers and message text.",
      ],
      [
        "Analytics and cookies",
        "The greeting works without analytics cookies. If Google Analytics is enabled in future and you allow measurement, Google may process interaction and device data and use cookies on public pages. The creator and personal greeting screens exclude its tag. You can withdraw below and clear existing cookies using your browser settings.",
      ],
      [
        "Advertising choices",
        "Advertising is off at present. If activated on selected articles, Google and its partners may store or read cookies and device identifiers for delivery, measurement, fraud prevention and, with the required consent, personalized ads based on visits to this and other sites. Advertising permission will be separate from this page’s optional measurement control. You can manage Google personalization through My Ad Center and use the advertising consent controls when available.",
      ],
      [
        "Questions and requests",
        "Use Contact to ask about access, correction or deletion. A request sent by email includes your reply address and whatever details you supply. Share only what is needed to identify the issue.",
      ],
    ],
  },
  terms: {
    title: "Terms and conditions",
    intro:
      "Use FestMagic for personal greetings that the recipient would welcome. These terms cover creating, reading, downloading and sharing greetings.",
    sections: [
      [
        "Respect people and their privacy",
        "Only submit names and text you have permission to use. Do not send threats, harassment, hate speech, sexually explicit material, impersonation, phishing, misleading offers, spam or unlawful content. Never use automation to flood the service, interfere with access or generate artificial traffic.",
      ],
      [
        "Your work and our artwork",
        "You keep your rights in your original text. You give FestMagic permission to store, display and deliver your greeting to link holders, and to show the sender name in a preview if you choose. You may download and share the finished card for personal use. Respect the rights of others in messages, illustrations, fonts and software.",
      ],
      [
        "Access and sharing",
        "Anyone with the link can view the greeting. Check the audience before forwarding it or posting a screenshot. Links expire after 180 days. A separate social service may keep a copy under its own terms. Read the privacy policy for storage details and choices.",
      ],
      [
        "Moderation and availability",
        "Use Report this wish in the greeting menu or Contact for a removal request. We may remove content or limit submissions to address abuse. Filters can make mistakes. Contact the operator if you believe a greeting was removed in error. Outages and hosting limits may interrupt access. Keep a personal copy of important messages.",
      ],
    ],
  },
};
