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
  if (validFestival(slug)) return <Experience initial={blank(slug)} />;
  if (!Object.hasOwn(pages, slug)) notFound();
  const p = pages[slug],
    festival = p.festival || "christmas",
    f = festivals[festival],
    lang = p.lang || "en";
  const w = { ...blank(festival), lang, group: p.group || "General" };
  const examples = p.list
    ? groups.map((group) => words({ ...w, group }))
    : [...(p.group ? [words(w)] : []), ...(p.examples || [])];
  const email = process.env.CONTACT_EMAIL;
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
            <blockquote key={s}>
              {s}
              <a
                href={
                  "/create?festival=" +
                  festival +
                  "&lang=" +
                  lang +
                  "&group=" +
                  (p.list ? groups[i] : w.group) +
                  (p.list ? "" : "&wish=" + encodeURIComponent(s))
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
            <Choices />
            <a href="https://policies.google.com/technologies/partner-sites">
              How Google uses partner data
            </a>
          </>
        )}
        {slug === "contact" &&
          (email ? (
            <a href={"mailto:" + email}>{email}</a>
          ) : (
            <p>
              Contact email is not configured for this installation. In-greeting
              reports are available from the menu.
            </p>
          ))}
        {slug === "christmas-traditions" && <Ad />}
        {["templates", "festivals"].includes(slug) ? (
          Object.values(festivals).map((v) => (
            <section key={v.id}>
              <h2>{v.name}</h2>
              <a href={"/" + v.id}>Open {v.name} greeting →</a>
              {Object.entries(pages)
                .filter(
                  ([, page]) =>
                    (page.festival || "christmas") === v.id &&
                    (page.list || page.examples || page.festival),
                )
                .map(([key, page]) => (
                  <a key={key} href={"/" + key}>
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
          </>
        )}
      </main>
      <footer>
        {[
          "create",
          "christmas-traditions",
          "countdown",
          "festivals",
          "about",
          "contact",
          "privacy",
          "terms",
        ].map((s) => (
          <a key={s} href={"/" + s}>
            {pages[s]?.title || "Create a wish"}
          </a>
        ))}
      </footer>
    </>
  );
}
