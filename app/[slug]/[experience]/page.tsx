import { notFound } from "next/navigation";
import { experiences, ids, pathFor, target } from "../../../lib/magic";
import { blank } from "../../../lib/festivals";
import { meta, url } from "../../../lib/meta";
import { Footer } from "../../Guide";
import Scene from "../../magic/Scene";
const exercises = {
  santa: [
    "A two-part invitation",
    "“One present has to stay wrapped until you arrive. It makes a very suspicious rattling sound.” Follow up in your usual chat with a time to open it together. Leave home addresses out of a link that could travel beyond its first reader.",
  ],
  portal: [
    "A postcard from January",
    "“I’m looking forward to the first Sunday market of the year. Meet me by the flower stall?” Use a real date if you want a reply. The portal opens on demand, so the invitation can arrive well before midnight.",
  ],
  wheel: [
    "Play a round around the table",
    "Let each person spin once. Ask what their word might mean on an ordinary Tuesday. Peace could mean a phone-free bus ride. Opportunity might mean asking to watch someone practise a skill. Anyone can pass. Save a favourite result with its share link before another spin.",
  ],
  letter: [
    "Write backwards from a small victory",
    "Imagine finding a well-used sketchbook next December. Start with the last page. “There’s a drawing of our street here, right down to the tea stall. I’m glad you kept the pencil by the front door.” Then invite the reader to draw the first page today.",
  ],
  globe: [
    "Make a miniature map of home",
    "Ask a family member what they would put inside a globe of your street. A blue gate? A dog asleep on the steps? Describe one landmark without naming the address. Let the reader guess whose house you’re remembering before you tell them.",
  ],
  stars: [
    "A dedication you can read aloud",
    "Try “For every night you stayed up to talk me through a hard decision, here’s one light in the sky.” Check the spelling of the name in the script the recipient uses. For a group, leave the name blank and dedicate a line to everyone who kept in touch.",
  ],
  cookie: [
    "Make a conversation starter",
    "Choose Friendship and crack the cookie. Read the line aloud, then each think of a person it reminds you of. Send that person a specific thank-you in your own words. Sharing the result keeps the same prompt. Cracking another cookie gives you a new one.",
  ],
} as const;
type Params = { slug: string; experience: string };
type Props = { params: Promise<Params> };
export const dynamicParams = false;
export function generateStaticParams() {
  return ids.map((id) => {
    const [, slug, experience] = experiences[id].path.split("/");
    return { slug, experience };
  });
}
function resolve({ slug, experience }: Params) {
  const id = ids.find(
    (k) => experiences[k].path === "/" + slug + "/" + experience,
  );
  if (!id) notFound();
  return id;
}
export async function generateMetadata({ params }: Props) {
  const id = resolve(await params),
    v = experiences[id];
  const m = meta(
    v.path,
    v.name + " · Interactive surprise",
    v.caption,
    v.festival,
  );
  const images = [
    {
      ...m.openGraph.images[0],
      url: "/og/" + v.festival + "?experience=" + id,
      alt: v.name,
    },
  ];
  return {
    ...m,
    openGraph: { ...m.openGraph, images },
    twitter: { ...m.twitter, images },
  };
}
export default async function Page({ params }: Props) {
  const id = resolve(await params),
    v = experiences[id];
  return (
    <>
      <Scene
        wish={{
          ...blank(v.festival),
          magic: id,
          general: id === "stars" || id === "cookie",
          addWheel: id === "portal",
        }}
      />
      <section className="paper" aria-label="About the experience">
        <h2>{v.name}</h2>
        <p>{v.tip}</p>
        <h2>Make it personal</h2>
        <p>{v.idea}</p>
        <h2>{exercises[id][0]}</h2>
        <p>{exercises[id][1]}</p>
        <a href="/greeting-guide">Turn your idea into a personal message</a>
        <a className="primary" href={pathFor(id)}>
          Create this surprise
        </a>
        <a
          href={
            "/" +
            (v.festival === "christmas"
              ? "christmas-wishes"
              : "new-year-wishes")
          }
        >
          {v.festival === "christmas"
            ? "Browse Christmas wishes"
            : "Find a wish for " + target}
        </a>
        <a href="/#discover">More experiences</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: v.name,
              description: v.caption,
              url: url + v.path,
              isPartOf: {
                "@type": "WebSite",
                name: "FestMagic",
                url: url + "/",
              },
            }),
          }}
        />
      </section>
      <Footer />
    </>
  );
}
