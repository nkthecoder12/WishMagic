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
    "WishMagic | Personalized festival greetings",
    "Open an animated Christmas gift or watch New Year fireworks. Create a free greeting with a name and share it by link.",
    season(),
  );
}
export default function Home() {
  return <Experience initial={blank(season())} />;
}
