import { Guide } from "./Guide";
import Discover from "./magic/Discover";
import "./magic/scene.css";
import "./discovery.css";
import { meta, url } from "../lib/meta";

export const revalidate = 3600;
const season = () => {
  const date = new Date().toISOString().slice(5, 10);
  return date > "12-25" || date < "02-01" ? "new-year" : "christmas";
};
export function generateMetadata() {
  return meta(
    "/",
    "Personalized Christmas and New Year greetings",
    "Create an interactive Christmas delivery, a New Year portal or a tiny fortune. Personalize, preview and share a free surprise by link.",
    season(),
  );
}
export default function Home() {
  const current = season();
  return (
    <div className="lobby">
      <link
        rel="preload"
        as="image"
        media="(max-width: 700px)"
        href="/magic/hero-mobile.webp"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "FestMagic",
            url: url + "/",
          }),
        }}
      />
      {current === "christmas" && (
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="/fonts/great-vibes-400.woff2"
        />
      )}
      <Discover />
      <Guide page="home" />
    </div>
  );
}
