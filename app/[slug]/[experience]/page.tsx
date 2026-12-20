import { notFound } from "next/navigation";
import { experiences, ids, pathFor, target } from "../../../lib/magic";
import { blank } from "../../../lib/festivals";
import { meta, url } from "../../../lib/meta";
import { Footer } from "../../Guide";
import Scene from "../../magic/Scene";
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
