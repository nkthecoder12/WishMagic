import { Guide } from "./Guide";
import Experience from "./Experience";
import { meta } from "../lib/meta";
import { blank } from "../lib/festivals";
export const revalidate = 3600;
const season = () => {
  const date = new Date().toISOString().slice(5, 10);
  return date > "12-25" || date < "02-01" ? "new-year" : "christmas";
};
export function generateMetadata() {
  return meta(
    "/",
    "Personalized Christmas and New Year greetings",
    "Open an animated Christmas gift or watch New Year fireworks. Create a free greeting with a name and share it by link.",
    season(),
  );
}
export default function Home() {
  const current = season();
  return (
    <>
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
      <Experience initial={blank(current)} />
      <Guide page="home" />
    </>
  );
}
