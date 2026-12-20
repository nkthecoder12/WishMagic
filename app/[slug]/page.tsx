import { publicInbox } from "../../lib/publisher";
import { Footer } from "../Guide";
import { notFound } from "next/navigation";
import { pages } from "../../lib/pages";
import {
  blank,
  festivals,
  validFestival,
  words,
  groups,
} from "../../lib/festivals";
import { meta, url } from "../../lib/meta";
import Experience, { Countdown } from "../Experience";
import { Header, Choices, Ad } from "../Editorial";
const help = [
  "about",
  "contact",
  "privacy",
  "terms",
  "faq",
  "editorial-guidelines",
];
const related: Record<string, string[]> = {
  "christmas-wishes": [
    "christmas-wishes-for-family",
    "christmas-wishes-for-friends",
    "christmas-wishes-for-work",
  ],
  "christmas-wishes-for-family": [
    "christmas-traditions",
    "christmas-wishes-for-friends",
  ],
  "christmas-wishes-for-friends": [
    "christmas-wishes-for-family",
    "inspirational-new-year-messages",
  ],
  "christmas-wishes-for-work": ["new-year-wishes", "greeting-guide"],
  "christmas-traditions": ["christmas-wishes-for-family", "festivals"],
  "new-year-wishes": ["inspirational-new-year-messages", "countdown"],
  "inspirational-new-year-messages": ["new-year-wishes", "greeting-guide"],
  countdown: ["new-year-wishes", "festivals"],
  "greeting-guide": ["christmas-traditions", "faq", "templates"],
};
function languages(festival: "christmas" | "new-year") {
  const base = "/" + festival + "-wishes";
  return { en: base, ta: base + "-in-tamil", hi: base + "-in-hindi" };
}
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return [...Object.keys(pages), ...Object.keys(festivals)].map((slug) => ({
    slug,
  }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (validFestival(slug)) {
    const f = festivals[slug];
    return meta("/" + slug, f.title, f.description, slug);
  }
  const p = pages[slug];
  if (!Object.hasOwn(pages, slug)) return {};
  const base = meta("/" + slug, p.title, p.intro, p.festival);
  const cover = {
    ...base.openGraph.images[0],
    url: "/og/" + (p.festival || "christmas") + "?page=" + slug,
    alt: p.title,
  };
  const m = {
    ...base,
    openGraph: { ...base.openGraph, images: [cover] },
    twitter: { ...base.twitter, images: [cover] },
  };
  if (p.list)
    return {
      ...m,
      alternates: {
        ...m.alternates,
        languages: languages(p.festival || "christmas"),
      },
      openGraph: {
        ...m.openGraph,
        locale: p.lang === "ta" ? "ta_IN" : p.lang === "hi" ? "hi_IN" : "en_IN",
      },
    };
  return m;
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (validFestival(slug))
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: festivals[slug].title,
              description: festivals[slug].description,
              url: url + "/" + slug,
            }),
          }}
        />
        <Experience initial={blank(slug)} guide />
      </>
    );
  if (!Object.hasOwn(pages, slug)) notFound();
  const p = pages[slug],
    festival = p.festival || "christmas",
    f = festivals[festival],
    lang = p.lang || "en";
  const w = { ...blank(festival), lang, group: p.group || "General" };
  const examples = p.list
    ? groups.map((group) => words({ ...w, group }))
    : p.examples || [];
  const email = publicInbox(process.env.CONTACT_EMAIL);
  const labels = {
    en: groups,
    ta: [
      "அனைவருக்கும்",
      "நண்பர்களுக்கு",
      "குடும்பத்தினருக்கு",
      "பெற்றோருக்கு",
      "வாழ்க்கைத் துணைக்கு",
      "உடன் பணிபுரிவோருக்கு",
    ],
    hi: [
      "सभी के लिए",
      "दोस्तों के लिए",
      "परिवार के लिए",
      "माता-पिता के लिए",
      "जीवनसाथी के लिए",
      "सहकर्मियों के लिए",
    ],
  }[lang];
  const info = help.includes(slug);
  return (
    <>
      <Header festival={festival} />
      <main className="paper reading">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": p.sections && examples.length ? "Article" : "WebPage",
              name: p.title,
              headline: p.title,
              isPartOf: {
                "@type": "WebSite",
                name: "FestMagic",
                url: url + "/",
              },
              description: p.intro,
              inLanguage: lang,
              url: url + "/" + slug,
            }),
          }}
        />
        <nav aria-label="Section" className="trail">
          <a href="/">Home</a>
          {!info && slug !== "templates" && (
            <a href="/templates">Wish library</a>
          )}
          {info && slug !== "faq" && <a href="/faq">Help & FAQ</a>}
        </nav>
        <article lang={lang}>
          <h1>{p.title}</h1>
          <p className="lead">{p.intro}</p>
          {p.list && (
            <nav className="choices-row" aria-label="Languages">
              {Object.entries(languages(festival)).map(([code, path]) =>
                code === lang ? (
                  <strong key={code}>
                    {{ en: "English", ta: "தமிழ்", hi: "हिन्दी" }[lang]}
                  </strong>
                ) : (
                  <a key={code} href={path} lang={code} hrefLang={code}>
                    {{ en: "English", ta: "தமிழ்", hi: "हिन्दी" }[code]}
                  </a>
                ),
              )}
            </nav>
          )}
          {slug === "templates" && (
            <>
              <nav className="reading-links" aria-label="Choose a collection">
                <a href="/christmas-wishes">Christmas by relationship</a>
                <a href="/christmas-wishes-for-work">Notes for work</a>
                <a href="/new-year-wishes">New Year in three languages</a>
                <a href="/greeting-guide">Step-by-step writing guide</a>
              </nav>
              <h2>Choose a starting point</h2>
              <p>
                For a group chat, pick a shared memory everyone knows. For one
                person, add a detail that would make them recognise you before
                they reach the signature. Choose a language in the collection
                before you edit. The editor won’t translate your own words.
              </p>
            </>
          )}
          {slug === "christmas-wishes-for-work" && (
            <p>
              The first two examples are for colleagues. The last two are for
              clients. Selecting a message sets the closing to “Best wishes”.
            </p>
          )}
          {slug === "countdown" && <Countdown />}
          {examples.map((s, i) => (
            <div key={s}>
              {p.list && <p className="kicker">{labels[i]}</p>}
              <blockquote>
                {s}
                <a
                  href={
                    "/create?festival=" +
                    festival +
                    "&lang=" +
                    lang +
                    "&group=" +
                    (p.list ? groups[i] : w.group) +
                    "&wish=" +
                    encodeURIComponent(s)
                  }
                >
                  {lang === "ta"
                    ? "தேர்வு செய்"
                    : lang === "hi"
                      ? "संदेश चुनें"
                      : "Use this wish"}{" "}
                  →
                </a>
              </blockquote>
            </div>
          ))}
          {p.sections?.map(([h, text]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{text}</p>
            </section>
          ))}
        </article>
        {slug === "privacy" && (
          <>
            <h2>Manage optional measurement</h2>
            <Choices />
            <a href="https://myadcenter.google.com/">Google My Ad Center</a>
            <a href="https://policies.google.com/technologies/partner-sites">
              How Google uses partner data
            </a>
          </>
        )}
        {["privacy", "terms", "contact"].includes(slug) &&
          (email ? (
            <>
              <h2>
                {slug === "privacy"
                  ? "Privacy requests"
                  : slug === "terms"
                    ? "Questions about these terms"
                    : "Email FestMagic support"}
              </h2>
              <a href={"mailto:" + email}>{email}</a>
            </>
          ) : (
            <p>
              No public inbox is listed yet. To flag a specific greeting, open
              its menu and choose Report this wish.
            </p>
          ))}

        {info ? (
          <nav className="reading-links" aria-label="Help and policies">
            {help
              .filter((k) => k !== slug)
              .map((k) => (
                <a href={"/" + k} key={k}>
                  {pages[k].title}
                </a>
              ))}
          </nav>
        ) : slug === "festivals" ? (
          <nav aria-label="Festival dates">
            <a href="/christmas">25 December · Christmas</a>
            <a href="/new-year">1 January · New Year</a>
            <a href="/countdown">Check the countdown</a>
          </nav>
        ) : slug === "templates" ? (
          Object.values(festivals).map((v) => (
            <section key={v.id}>
              <h2>{v.name}</h2>
              {(v.id === "christmas"
                ? [
                    "A cup of chai, a slice of cake and your stories. That’s my Christmas list.",
                    "Thank you for keeping a seat for me through all the years I couldn’t come home.",
                  ]
                : [
                    "A fresh notebook, a free afternoon and one idea you can’t wait to try. Happy 2027!",
                    "Let’s pick a date for that trip we keep talking about. January is wide open.",
                  ]
              ).map((line) => (
                <blockquote key={line}>
                  {line}
                  <a
                    href={
                      "/create?festival=" +
                      v.id +
                      "&wish=" +
                      encodeURIComponent(line)
                    }
                  >
                    Personalize this greeting →
                  </a>
                </blockquote>
              ))}
              <a href={"/" + v.id}>Open {v.name} greeting →</a>
              {Object.entries(pages)
                .filter(
                  ([, page]) =>
                    (page.festival || "christmas") === v.id &&
                    (page.list || page.examples || page.festival),
                )
                .map(([key, page]) => (
                  <a key={key} lang={page.lang} href={"/" + key}>
                    {page.title}
                  </a>
                ))}
            </section>
          ))
        ) : (
          <>
            <h2>Try it yourself</h2>
            <a
              className="primary"
              href={
                slug === "greeting-guide"
                  ? "/create?experience=santa"
                  : "/create?festival=" +
                    festival +
                    "&lang=" +
                    lang +
                    "&group=" +
                    w.group
              }
            >
              {slug === "greeting-guide"
                ? "Make a surprise delivery"
                : "Write a " + f.name + " greeting"}
            </a>
            <nav className="reading-links" aria-label="Related reading">
              {slug !== "greeting-guide" && (
                <a href={"/" + festival}>Open {f.name} animation</a>
              )}
              {(related[slug] || [f.related, "greeting-guide"]).map((key) => (
                <a key={key} href={"/" + key}>
                  {pages[key].title}
                </a>
              ))}
            </nav>
          </>
        )}
        {slug === "faq" && (
          <a href="/create" className="primary">
            Open the greeting creator
          </a>
        )}
        {slug === "christmas-traditions" && (
          <section className="tradition-note">
            <h2>What would you keep?</h2>
            <p>
              After the gathering, ask each person which part they would miss if
              you skipped it next December. Write down the answer in their own
              words and tuck it into the ornament box. A five-minute call can
              matter more than an elaborate dinner.
            </p>
            <Ad />
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
