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
  if (!p) return {};
  const m = meta("/" + slug, p.title, p.intro, p.festival);
  if (p.list && !p.festival)
    return {
      ...m,
      alternates: {
        ...m.alternates,
        languages: {
          en: "/christmas-wishes",
          ta: "/christmas-wishes-in-tamil",
          hi: "/christmas-wishes-in-hindi",
        },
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
  if (validFestival(slug)) return <Experience initial={blank(slug)} guide />;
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
  const info = ["about", "contact", "privacy", "terms"].includes(slug);
  return (
    <>
      <Header festival={festival} />
      <main className="paper">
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
        <article lang={lang}>
          <h1>{p.title}</h1>
          <p>{p.intro}</p>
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
        {slug === "christmas-traditions" && <Ad />}
        {info ? (
          <nav aria-label="Help and policies">
            {["about", "contact", "privacy", "terms"]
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
            <a className="primary mt-10" href={"/" + festival}>
              Open {f.name} greeting
            </a>
            <a href="/templates">Browse all wishes →</a>
            {slug !== f.related && (
              <a href={"/" + f.related}>{pages[f.related].title}</a>
            )}
            {festival === "christmas" ? (
              <a href="/christmas-traditions">Christmas traditions</a>
            ) : (
              <a href="/new-year">Fireworks for 2027</a>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
