import { Guide } from "./Guide";
import Discover from "./magic/Discover";
import "./magic/scene.css";
import "./discovery.css";
import { meta } from "../lib/meta";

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "FestMagic",
            url: "https://festmagic.netlify.app/",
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
