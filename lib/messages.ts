import type { Wish } from "./festivals";
import { letterTopics, localize, segments, target } from "./magic";
const letters = [
  [
    "I’m writing from the last evening of the year. Remember how you thought you needed a whole plan? You started with one honest conversation. I still think that was the bravest part.",
    "ஆண்டின் கடைசி மாலையில் எழுதுகிறேன். எல்லாவற்றுக்கும் திட்டம் வேண்டும் என நினைத்தாய். ஒரு நேர்மையான உரையாடலில் தொடங்கினாய். அதுதான் உன் துணிச்சல்.",
    "साल की आख़िरी शाम से लिख रहा हूँ। याद है, तुम्हें लगता था कि पूरी योजना चाहिए? शुरुआत एक सच्ची बातचीत से हुई। वही तुम्हारी सबसे बड़ी हिम्मत थी।",
  ],
  [
    "The notebook is full now. On its first page is the question you were scared to ask in class. I’m glad you asked it. Keep leaving room for questions.",
    "உன் நோட்டுப் புத்தகம் நிறைந்துவிட்டது. முதல் பக்கத்தில் வகுப்பில் கேட்கத் தயங்கிய கேள்வி இருக்கிறது. நீ அதைக் கேட்டதில் மகிழ்ச்சி. இன்னும் கேள்விகள் கேள்.",
    "कॉपी भर गई है। पहले पन्ने पर वही सवाल है जिसे कक्षा में पूछने से डर लगता था। अच्छा हुआ तुमने पूछा। सवालों के लिए जगह बचाए रखना।",
  ],
  [
    "I kept a photo from that ordinary afternoon you nearly cancelled. The friends around that table made this year feel like home. Make time for them again.",
    "நீ ரத்து செய்ய நினைத்த சந்திப்பின் புகைப்படம் இன்னும் என்னிடம் இருக்கிறது. அந்த நண்பர்கள்தான் இந்த ஆண்டை அழகாக்கினார்கள். மீண்டும் அவர்களுக்காக நேரம் ஒதுக்கு.",
    "उस दोपहर की तस्वीर अब भी पास है जब तुम मिलने नहीं जाना चाहते थे। उन दोस्तों ने इस साल को घर जैसा बनाया। फिर उनके लिए समय निकालना।",
  ],
  [
    "The thing I remember most is the evening you put the phone away and let everyone finish their stories. Those stories are part of you now.",
    "அன்று கைப்பேசியை ஒதுக்கி வைத்துவிட்டு வீட்டில் எல்லோருடைய கதைகளையும் கேட்டாயே, அதுதான் நினைவில் நிற்கிறது. அந்தக் கதைகள் உன்னுள் வாழ்கின்றன.",
    "सबसे ज़्यादा याद है वह शाम जब तुमने फ़ोन रखकर घर में सबकी कहानियाँ पूरी सुनीं। अब वे तुम्हारा हिस्सा हैं।",
  ],
  [
    "Of all our plans, my favourite was the smallest. A walk after dinner, even in the rain. Thank you for choosing a little time together each day.",
    "நம் திட்டங்களில் எனக்குப் பிடித்தது இரவு உணவுக்குப் பின் மழையிலும் சேர்ந்து நடந்ததுதான். தினமும் நமக்காக நேரம் ஒதுக்கியதற்கு நன்றி.",
    "हमारी सबसे प्यारी योजना थी खाने के बाद साथ टहलना, बारिश में भी। हर दिन एक दूसरे के लिए समय निकालने का शुक्रिया।",
  ],
  [
    "Today I closed the laptop before sunset. I learned that good work can grow alongside a life I enjoy. Thank you for setting that first boundary.",
    "இன்று சூரியன் மறையும் முன் கணினியை மூடினேன். வேலையும் மகிழ்ச்சியான வாழ்க்கையும் ஒன்றாக வளர முடியும். அதற்கு வழி செய்த உனக்கு நன்றி.",
    "आज सूरज ढलने से पहले लैपटॉप बंद कर दिया। अच्छा काम और अपनी पसंद की ज़िंदगी साथ चल सकते हैं। पहली सीमा तय करने का शुक्रिया।",
  ],
  [
    "I found the list you wrote in January. Some things are still unfinished. Beside each one I can name something you learned. I’m proud of the way you kept beginning again.",
    "ஜனவரியில் எழுதிய பட்டியல் கிடைத்தது. சில வேலைகள் முடியவில்லை. ஆனால் ஒவ்வொன்றிலும் நீ கற்றதை என்னால் சொல்ல முடியும். மீண்டும் முயன்ற உன்னை நினைத்துப் பெருமை.",
    "जनवरी की सूची मिली। कुछ काम अभी अधूरे हैं, फिर भी हर कोशिश से मिली एक सीख याद है। तुम्हारे बार-बार नई शुरुआत करने पर गर्व है।",
  ],
];
export const notes = [
  [
    "Save one piece of work that makes you proud.",
    "பெருமை தரும் ஒரு படைப்பைச் சேமி.",
    "अपनी पसंद का एक काम सँभालकर रखो।",
  ],
  [
    "Make room for a small delight before the day gets busy.",
    "வேலை தொடங்கும் முன் ஒரு சிறிய மகிழ்ச்சிக்கு இடம் கொடு.",
    "व्यस्त होने से पहले छोटी सी खुशी के लिए समय निकालो।",
  ],
  [
    "Tell someone exactly what you appreciate about them.",
    "ஒருவரிடம் அவரின் எந்தப் பண்பு உனக்குப் பிடிக்கும் என்று சொல்.",
    "किसी को बताओ कि उनकी कौन सी बात तुम्हें पसंद है।",
  ],
  [
    "Ask one more question before you close a door.",
    "முடிவெடுக்கும் முன் இன்னொரு கேள்வி கேள்.",
    "फ़ैसला लेने से पहले एक और सवाल पूछो।",
  ],
  [
    "Take the scenic way home and notice one new thing.",
    "வீடு திரும்பும் வழியில் புதிதாக ஒன்றைக் கவனி.",
    "घर लौटते समय कुछ नया देखो।",
  ],
  [
    "Let yourself be a beginner at something you love.",
    "பிடித்த ஒன்றைப் புதிதாகக் கற்கத் தொடங்கு.",
    "मनपसंद हुनर की पहली सीख से शुरुआत करो।",
  ],
  [
    "Leave one evening free of plans.",
    "ஒரு மாலையை எந்தத் திட்டமும் இல்லாமல் கழி.",
    "एक शाम बिना किसी योजना के रखो।",
  ],
  [
    "Count the people you can call with good news.",
    "நல்ல செய்தியை யாருடன் பகிரலாம் என்று நினைத்துப் பார்.",
    "सोचो कि अच्छी ख़बर किसके साथ बाँटोगे।",
  ],
  [
    "Finish one small promise to yourself.",
    "உனக்கு நீ கொடுத்த ஒரு வாக்கைக் காப்பாற்று.",
    "अपने आप से किया एक छोटा वादा निभाओ।",
  ],
  [
    "Play the song that always gets you dancing.",
    "உன்னை ஆட வைக்கும் பாடலைக் கேள்.",
    "वह गाना लगाओ जिस पर तुम नाच उठते हो।",
  ],
  [
    "Give someone the gift of your full attention.",
    "ஒருவர் பேசும்போது முழு மனதுடன் கேள்.",
    "किसी की बात पूरे ध्यान से सुनो।",
  ],
  [
    "Show a friend the idea still sitting in your drafts.",
    "உன் வரைவை நண்பரிடம் காட்டு.",
    "अपना अधूरा ख़याल एक दोस्त से साझा करो।",
  ],
  [
    "Choose a neighbourhood you’ve never explored for your next walk.",
    "புதிய தெருவில் நடந்து பார்.",
    "अगली सैर किसी नई गली में करो।",
  ],
  [
    "Keep a note of the mistakes that taught you most.",
    "பாடம் கற்றுத் தந்த தவறுகளை எழுதி வை.",
    "उन गलतियों को लिखो जिनसे सबसे ज़्यादा सीखा।",
  ],
  [
    "Watch the sky change colour for five quiet minutes.",
    "ஐந்து நிமிடங்கள் வானத்தின் நிறம் மாறுவதை ரசித்துப் பார்.",
    "पाँच मिनट आसमान के बदलते रंग देखो।",
  ],
  [
    "Pass on a skill that someone once shared with you.",
    "உனக்குக் கற்றுத் தந்ததை இன்னொருவருக்குக் கற்றுக் கொடு.",
    "किसी से सीखा हुनर अब किसी और को सिखाओ।",
  ],
  [
    "Break a big goal into a step you can take this morning.",
    "இன்றே தொடங்கக்கூடிய சிறு படியைத் தேர்ந்தெடு.",
    "बड़े लक्ष्य का एक छोटा कदम आज उठाओ।",
  ],
  [
    "Write down the funniest thing that happened today.",
    "இன்று சிரிக்க வைத்ததை எழுது.",
    "आज की सबसे मज़ेदार बात लिखो।",
  ],
  [
    "Make a cup of tea for someone before they ask.",
    "கேட்கும் முன்பே ஒருவருக்குத் தேநீர் கொடு.",
    "किसी के माँगने से पहले चाय बनाओ।",
  ],
  [
    "Revisit an invitation you were once too shy to accept.",
    "முன்பு தயங்கிய அழைப்பை மீண்டும் யோசித்துப் பார்.",
    "जिस निमंत्रण से झिझक थी, उस पर फिर सोचो।",
  ],
  [
    "Taste a dish with a name you’ve never heard before.",
    "இதுவரை சுவைக்காத உணவைச் சுவைத்துப் பார்.",
    "किसी नए पकवान का स्वाद लो।",
  ],
  [
    "Notice what feels easier than it did last winter.",
    "கடந்த ஆண்டை விட இப்போது எது எளிதாக இருக்கிறது எனக் கவனி.",
    "देखो पिछले साल से क्या आसान हो गया है।",
  ],
  [
    "Take a deep breath before answering a difficult question.",
    "கடினமான கேள்விக்குப் பதில் சொல்லும் முன் மூச்சை ஆழமாக இழு.",
    "मुश्किल सवाल का जवाब देने से पहले गहरी साँस लो।",
  ],
  [
    "Enjoy a meal made from what you already have.",
    "வீட்டில் இருப்பதைக் கொண்டு ஒரு விருந்து சமை.",
    "घर में मौजूद चीज़ों से स्वादिष्ट खाना बनाओ।",
  ],
];
const bites = [
  [
    "A tiny start still counts.",
    "சிறு தொடக்கமும் முக்கியம்.",
    "छोटी शुरुआत भी मायने रखती है।",
  ],
  [
    "Try the first ten minutes. Decide the rest later.",
    "முதல் பத்து நிமிடம் முயற்சி செய். பிறகு முடிவெடு.",
    "पहले दस मिनट कोशिश करो। फिर तय करना।",
  ],
  [
    "A rough draft is a brave thing.",
    "முதல் வரைவு ஒரு துணிச்சல்.",
    "पहला मसौदा लिखना भी हिम्मत है।",
  ],
  [
    "A shared joke can travel any distance.",
    "நட்பின் சிரிப்புக்கு தூரம் இல்லை.",
    "दोस्ती की हँसी दूरियाँ पार कर लेती है।",
  ],
  [
    "Send an old photo with just two words. Remember this?",
    "பழைய புகைப்படம் அனுப்பு. இது நினைவிருக்கிறதா?",
    "पुरानी तस्वीर भेजकर पूछो, याद है?",
  ],
  [
    "Leave a seat for a new friend.",
    "புதிய நண்பருக்கு இடம் கொடு.",
    "एक नए दोस्त के लिए जगह रखो।",
  ],
  [
    "Save a minute to enjoy the last bite.",
    "கடைசிக் கவளத்தை நிதானமாக ரசி.",
    "आख़िरी निवाले का मज़ा लो।",
  ],
  [
    "Carry a little sunshine into someone’s afternoon.",
    "ஒருவரின் மதியத்தைச் சிரிப்பால் அழகாக்கு.",
    "किसी की दोपहर में थोड़ी खुशी बाँटो।",
  ],
  [
    "Good news deserves a second reading.",
    "நல்ல செய்தியை மீண்டும் படித்து மகிழ்.",
    "अच्छी ख़बर फिर से पढ़ो।",
  ],
  [
    "A new path begins with curiosity.",
    "ஆர்வம் புதிய வழியைக் காட்டும்.",
    "जिज्ञासा नई राह दिखाती है।",
  ],
  [
    "Make space for a different answer.",
    "வேறு பதிலுக்கும் இடம் கொடு.",
    "एक अलग जवाब के लिए जगह रखो।",
  ],
  [
    "You’re allowed to change your mind.",
    "மனதை மாற்றிக்கொள்ளலாம்.",
    "अपनी राय बदलना भी ठीक है।",
  ],
];
export function textFor(w: Wish, fallback: string) {
  if (w.message.trim()) return w.message.trim();
  if (w.magic === "letter")
    return localize(
      w.lang,
      letters[
        Math.max(
          0,
          letterTopics.findIndex((t) => t === w.topic),
        )
      ],
    );
  if (w.magic === "cookie" || w.general)
    return localize(w.lang, [
      "A little light for your day, wherever you are.",
      "உன் நாள் ஒளி நிறைந்ததாக அமையட்டும்.",
      "तुम्हारा दिन उजालों से भरा रहे।",
    ]);
  return fallback;
}
export function fortunes(w: Wish, n: number) {
  return localize(w.lang, w.magic === "cookie" ? bites[n] : notes[n]);
}
export const categories = [
  segments,
  ["வெற்றி", "மகிழ்ச்சி", "அன்பு", "வாய்ப்பு", "சாகசம்", "வளர்ச்சி", "அமைதி", "வளம்"],
  ["सफलता", "खुशी", "प्यार", "अवसर", "रोमांच", "विकास", "शांति", "समृद्धि"],
];
export const trio = [
  [
    "May patient work turn into something you’re proud of.",
    "May a new door open where you least expect it.",
    "May you have time to enjoy the people beside you.",
  ],
  [
    "உன் முயற்சி பெருமை தரட்டும்.",
    "எதிர்பாராத வாய்ப்புகள் மலரட்டும்.",
    "அன்பானவர்களுடன் நேரம் கிடைக்கட்டும்.",
  ],
  ["तुम्हारी मेहनत तुम्हें गर्व दे।", "नई राहें अचानक खुलें।", "अपनों के साथ मन भर समय मिले।"],
];
export const headlines = {
  letter: ["Dear future me", "அன்புள்ள எனக்கு", "प्रिय साथी"],
  cookie: ["A thought for you", "உனக்காக ஒரு சிந்தனை", "तुम्हारे लिए एक ख़याल"],
  wheel: ["A wish for " + target, target + " கனவுகள்", target + " की शुभकामना"],
  general: ["A wish for you", "உனக்கான வாழ்த்து", "तुम्हारे लिए शुभकामना"],
};
