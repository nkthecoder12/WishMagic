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
  "christmas-wishes-for-work": {
    title: "Christmas wishes for colleagues and clients",
    intro:
      "A good work greeting can be read on the last afternoon before a break without creating one more job. Choose a line for the person who will open it.",
    group: "Colleagues",
    examples: [
      "Thank you for sitting with me through my first few calls. I still use the question you taught me to ask. Merry Christmas, and enjoy the break.",
      "To everyone keeping things running over Christmas, thank you. I’ve put my hand up for the first January shift so you can take a turn away.",
      "Your questions at our first meeting changed the direction of the project for the better. Thank you for trusting us with it. Wishing you a peaceful Christmas.",
      "It’s been a pleasure working with your team this year. I hope the year ends gently for everyone at your end, and I look forward to seeing you in January.",
    ],
    sections: [
      [
        "To a colleague",
        "Replace “thanks for all your support” with one moment you could point to on a calendar. “Your notes after Monday’s meeting helped me make my first presentation” gives the reader a reason to feel proud. Mention cover for a shift only if you have actually arranged it.",
      ],
      [
        "To a client",
        "Write to the person, even when you sign on behalf of a team. Acknowledge a helpful decision without quoting figures or revealing confidential work. Keep proposals, invoices and requests for feedback in a separate conversation. A greeting should be complete even if the client never replies.",
      ],
      [
        "To a group with different traditions",
        "If you know someone celebrates Christmas, use their usual greeting. For a wider distribution list, try “Thank you for making space for every new voice this year. Wishing you a restful end to December.” The Christmas card still displays a Christmas headline. For a neutral note, copy the text into an ordinary email.",
      ],
      [
        "Before pressing send",
        "Use the name you normally use at work. Keep Colleagues selected for a professional closing and check the preview. For an unfamiliar client, a short message in an existing email thread may be easier to trust than a surprise link.",
      ],
    ],
  },
  "new-year-wishes-in-tamil": {
    title: "2027 ஆங்கிலப் புத்தாண்டு வாழ்த்துகள்",
    intro:
      "ஜனவரி முதல் நாளில் யாருக்கு முதலில் வாழ்த்துச் சொல்ல நினைக்கிறீர்கள்? அவர்களுடன் பகிர்ந்த ஒரு சிறிய நினைவைச் சேர்த்தால், உங்கள் வாழ்த்து இன்னும் நெருக்கமாக இருக்கும்.",
    festival: "new-year",
    lang: "ta",
    list: true,
    sections: [
      [
        "நண்பருக்கு எழுதும்போது",
        "“இந்த ஆண்டும் சந்திப்போம்” என்பதற்குப் பதிலாக, “போன ஆண்டு ரயில் நிலையத்தில் அவசரமாகக் குடித்த தேநீர் நினைவிருக்கிறதா? இந்த முறை நிதானமாகப் பேசிக்கொண்டே தேநீர் குடிப்போம். ஜனவரியில் எப்போது வருகிறாய்?” என்று கேட்கலாம்.",
      ],
      [
        "பெரியவர்களிடம் நன்றி சொல்ல",
        "“நான் வேலையில் சேர்ந்த முதல் நாள் காலையிலேயே அழைத்து வாழ்த்தினீர்கள். அந்த வார்த்தைகள் எனக்குத் துணையாக இருந்தன. உங்களுக்கும் உங்கள் குடும்பத்தினருக்கும் இனிய புத்தாண்டு நல்வாழ்த்துகள்!” என்று அவர்கள் செய்த உதவியை நினைவுகூரலாம்.",
      ],
      [
        "ஒரே வாழ்த்தை உறவினர்களுக்கு அனுப்ப",
        "பெயருக்கான இடத்தைக் காலியாக விடுங்கள். “இந்தப் புத்தாண்டில் நாம் எல்லோரும் பாட்டி வீட்டில் ஒன்றாகச் சாப்பிட ஒரு நாள் குறிக்கலாமா?” என்று முடிக்கலாம். அனுப்புவதற்கு முன், உங்கள் பெயர் தமிழில் சரியாகத் தெரிகிறதா என்று பாருங்கள்.",
      ],
    ],
  },
  "new-year-wishes-in-hindi": {
    title: "नए साल 2027 की शुभकामनाएँ",
    intro:
      "किसी को बीते साल की एक अच्छी बात याद दिलानी है या नए साल के लिए साथ में कुछ तय करना है? अपने रिश्ते के हिसाब से एक संदेश चुनिए और उसमें अपनी बात जोड़िए।",
    festival: "new-year",
    lang: "hi",
    list: true,
    sections: [
      [
        "दोस्त को भेजने के लिए",
        "“कभी मिलते हैं” की जगह कोई छोटा सा बहाना ढूँढ़िए। जैसे, “पिछली बार तुम्हारे साथ पतंग उड़ाते हुए आधा दिन कब बीत गया, पता ही नहीं चला। इस जनवरी में फिर छत पर मिलें? चाय मेरी तरफ़ से।”",
      ],
      [
        "बड़ों को लिखते समय",
        "अगर आप हर साल आशीर्वाद माँगते हैं तो इस बार उनकी कोई सीख भी याद कीजिए। “आपने कहा था कि मुश्किल दिन में भी एक पन्ना ज़रूर पढ़ना। इसी तरह मेरी पहली किताब पूरी हुई। नए साल में भी आपका आशीर्वाद बना रहे।”",
      ],
      [
        "मुश्किल दौर से गुज़र रहे किसी अपने के लिए",
        "तुरंत खुश होने या नई शुरुआत करने का दबाव न डालें। “नया साल तुम्हारे लिए थोड़ा सुकून लेकर आए। कल शाम टहलने का मन हो तो बताना। बात करने का मन न भी हो तो हम साथ चल सकते हैं।”",
      ],
    ],
  },
  "greeting-guide": {
    title: "How to turn a memory into a digital greeting",
    intro:
      "Start with a moment only the two of you would recognise. Here’s how to turn an ordinary thank-you into a note, a small surprise and a keepsake.",
    sections: [
      [
        "1. Write the part you usually leave out",
        "Suppose your first draft is “Thanks for being there this year.” What did being there look like? Perhaps your sister stayed on a video call while you cooked alone in your new flat. Write the detail that makes you smile. “You watched me burn the first pancake from 800 kilometres away and stayed for the whole stack.”",
      ],
      [
        "2. Give the memory an ending",
        "Add one thing the reader can picture happening next. “On Christmas morning, will you put your phone by the stove again? I’ll bring a better pan.” For someone having a difficult December, leave the invitation open. “Any morning you’d like company, my phone will be by the kettle.”",
      ],
      [
        "3. Choose how the words arrive",
        "Hide a breakfast invitation inside Santa’s parcel. For a quiet thank-you, put a familiar place inside the snow globe by describing it in your note. For a January reunion, write a fictional letter looking back on the day you finally met. Mark a real invitation clearly so it won’t be mistaken for part of the story.",
      ],
      [
        "4. Match the greeting to the screen",
        "Choose a scene, enter your name and add the recipient if it’s for one person. The card supplies a headline and signature, so leave those out of your text. Read the preview aloud. Check the spelling, the relationship and the language. A custom note stays in the language you wrote it in.",
      ],
      [
        "5. Deliver a surprise in two parts",
        "Send a clue in your usual chat first. “Remember the smoke alarm in my first flat?” Then share the greeting link. For a surprise at the breakfast table, print the QR code inside a folded place card and test the print on a second phone. Anyone who scans it can read the note.",
      ],
      [
        "6. Keep a copy that travels well",
        "Use a square card in a family chat or a vertical picture for a story. Save the picture before travelling if the connection may be poor. The image holds the words without the animation or sound. Include the message as plain text too if the reader uses a screen reader.",
      ],
    ],
  },
  faq: {
    title: "Creating and sharing greetings · Help and FAQ",
    intro:
      "Find a saved link, fix a spelling mistake, share without an app or deal with an unwanted message.",
    sections: [
      [
        "Can I try a surprise before saving?",
        "Yes. Open an experience from the homepage, or select one in the creator and use Play preview. The classic greeting shows a text preview. Creating a link requires a sender name. No account or address book is needed.",
      ],
      [
        "Why did the suggestion change?",
        "The suggestion follows your language, relationship or message category. A library example can be replaced when you change selections. Edit it to make it your own. Clear your custom text to return to the suggestion.",
      ],
      [
        "Where is my greeting link?",
        "Choose Create & share, then Copy link. If clipboard access is blocked, select the address in the sharing window and copy it yourself. Save it in a private note or look in your sent conversation. There is no account history or search by name.",
      ],
      [
        "Can I correct a greeting after sending it?",
        "Create a corrected version and send the new link. The previous address still works until it expires or is removed. For removal, send the old address privately to support. A downloaded image or cached preview may remain with its recipient.",
      ],
      [
        "Why does a link open without music or a preview picture?",
        "Sound starts only when the viewer chooses it. Messaging apps decide whether to fetch an image and may reuse old versions. Try opening the full link in a browser. A square download is another way to send the words.",
      ],
      [
        "What if the link will not open?",
        "Ask the sender to copy the full address again, including the long code. A link stops working after 180 days or when removed. If the service is temporarily unavailable, retry later. A QR code points to the same address and has the same expiry.",
      ],
      [
        "How do I report abuse?",
        "Open Menu on the greeting and choose Report this wish. Wait for confirmation. If it fails, use Contact and send the link privately. Reporting flags the record for review. It does not notify the sender or immediately erase the record.",
      ],
    ],
  },
  "editorial-guidelines": {
    title: "How FestMagic creates and corrects its library",
    intro:
      "The wish library contains prepared examples. Private greetings stay separate from the public collection. Here’s what goes into an example and how to request a change.",
    sections: [
      [
        "What a useful example does",
        "Each collection serves a conversation, such as thanking a colleague or inviting family to a call. Examples use imagined situations. Replace details and promises with your own. We avoid invented endorsements, claims about readers and quotations passed off as original work.",
      ],
      [
        "Language and creative tools",
        "FestMagic uses AI assistance for writing, software and illustrations. English, Tamil and Hindi suggestions are stored with the site. Selecting a language chooses prepared wording. It does not send your private text to an AI service for translation. Some interface labels remain in English.",
      ],
      [
        "Traditions and personal beliefs",
        "The celebration ideas describe activities you can adapt. Customs differ between families and communities. Wheel and cookie results are for entertainment, and future letters are fictional. They do not predict events or offer financial advice.",
      ],
      [
        "Corrections and rights",
        "Use Contact with the public page address, the line or illustration in question and the change you suggest. For a language correction, tell us who the words are addressed to and which form of address sounds natural. For a rights concern, identify the original work and where it appears. Please keep private greetings out of public examples.",
      ],
      [
        "Personal greetings",
        "The sender decides what to write. Automated checks reject some harmful submissions but can miss context in any language. Use the greeting menu to flag abuse. The administrator can review reported links, dismiss a report or remove a greeting. Use Contact to question a removal.",
      ],
    ],
  },
  templates: {
    title: "Christmas and New Year wish library",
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
      [
        "When you don’t know the family well",
        "For a neighbour who celebrates Christmas, try “Thank you for watering our plants in May. The jasmine is flowering again. Wishing you a lovely Christmas.” If you’re unsure what they celebrate, leave the occasion out and hand them a note of thanks.",
      ],
      [
        "For the person you love",
        "Try a tiny observation instead of a list of compliments. “I noticed you always turn the tree lights back on when you hear my key. Coming home to you is my favourite part of December.” If you’re sharing a picture publicly, keep the most intimate line for a separate message.",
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
      [
        "Getting back in touch",
        "After a long silence, start with the reason you thought of them today. “I found the star we made in class with one point missing. It still hangs a little crooked.” Skip the apology for every missed call. A warm memory makes it easy to answer, even months later.",
      ],
      [
        "A joke for two",
        "A line about a disastrous group trip may be funny in a private chat and uncomfortable on a public story. Before posting, read it as if the newest person in the group had just joined. Save the punchline for a voice note if it needs explaining.",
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
      [
        "For a partner on a late shift",
        "“I put one present back under the tree. When you get home, we can sit on the floor in our socks and open it together.” A small plan like this gives your partner a part in the celebration without asking them to hurry.",
      ],
      [
        "When somebody is missing",
        "Use their name if the family welcomes it. “I made Uncle Ravi’s ginger tea today. I’d love to hear your favourite story about him whenever you feel like talking.” Send it privately first if you’re unsure how a group will receive it.",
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
      [
        "Why repeat a small ritual?",
        "A child who once watched someone hang a star can later teach a cousin how to fold it. That change of hands is one way a family keeps a story alive. In a mixed gathering, let each person explain what the light means to them. Someone might speak about faith, another about finding the way home.",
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
      [
        "Keep the good parts of last year",
        "Try a wish that asks for more of something they already enjoy. “More Sundays with the newspaper spread across the kitchen table, more early trains to the coast and more time to tell me about both.” It suits a friend who has had enough advice about fresh starts.",
      ],
      [
        "Write for the first Monday back",
        "If a colleague returns to a busy week, a specific offer may be more useful than a resolution. “Happy 2027. I’ve kept the first hour on Tuesday free if you’d like to sort through the handover together.” Check your calendar before promising the time.",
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
      [
        "What to change in a first draft",
        "“This will be your year” asks the person to believe a prediction. Think about the work you actually saw. “I watched you go back to rehearsals after that audition. I’d love to be in the front row next time.” This leaves room for whatever happens.",
      ],
      [
        "When the goal has changed",
        "A friend who has stopped training for a race might still love a Sunday walk. Try “I miss those mornings by the lake. Want to take the long way to breakfast in January?” Let them decide whether to mention the race.",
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
      [
        "Two midnights, one exchange",
        "Agree to send a picture of the sky when each of your clocks reaches twelve. Write the local time under each one. If the other person is asleep, mute the group and compare pictures over breakfast. The timer won’t send a message or adjust a friend’s clock.",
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
      [
        "The week in between",
        "On 26 December, choose a moment from the gathering worth thanking someone for. On 30 December, ask before sharing a group photo. On 31 December, check the date in the other person’s city. A message sent after your own dinner may arrive the following morning.",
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
        "Send the link or the 32-character code after the festival name, before any question mark privately to the operator. State whether you want removal or have a privacy question. Do not include the message itself, passwords, identity documents or payment information.",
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
        "Creating a greeting saves the sender name, optional recipient and message, language, festival, relationship, experience, optional topic, sound preference when supplied, animation choice and preview preference. The database also holds a random identifier, creation and expiry times and a count of reports. An administrator can review flagged links. We don’t ask for an account or a contact list.",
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
        "Optional measurement is off by default. This browser saves your choice in local storage until changed or cleared. With permission a session flag in this tab helps count when a recipient creates a greeting. With consent, this tab can also hold one pending view so actions can be counted together. First-party totals include actions, festival, experience type, language and broad referral category. Reports use a 90-day window. The scheduled cleanup is designed to remove older totals. These events exclude names, wish identifiers and message text.",
      ],
      [
        "Cookies and browser storage",
        "The greeting works without analytics cookies. The metrics key in local storage records your choice. With permission, received and waitingView in session storage help group visits in this tab. Clearing site data resets those choices. External sharing destinations have their own cookie policies. If Google Analytics is enabled in future and you allow measurement, Google may process interaction and device data and use cookies on public pages. The creator and personal greeting screens exclude its tag. You can withdraw below and clear existing cookies using your browser settings.",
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
