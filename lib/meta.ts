import { festivals, Festival } from "./festivals";
const configured = process.env.NEXT_PUBLIC_SITE_URL;
export const url =
  configured &&
  /^https:\/\/[^/?#@]+\/?$/.test(configured) &&
  !/^https:\/\/(localhost|127\.)/.test(configured)
    ? new URL(configured).origin
    : process.env.NODE_ENV === "production"
      ? "https://festmagic.netlify.app"
      : "http://localhost:3000";
export function meta(
  path: string,
  title: string,
  description: string,
  f: Festival = "christmas",
  privateWish = false,
) {
  const images = [
    {
      url: "/og/" + f + (privateWish ? "?id=" + path.split("/").pop() : ""),
      width: 1200,
      height: 630,
      alt: festivals[f].headline.en,
    },
  ];
  return {
    title: title + " · FestMagic",
    description,
    alternates: { canonical: path },
    robots: privateWish ? { index: false, follow: false } : undefined,
    openGraph: { title, description, url: path, images, siteName: "FestMagic" },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images,
    },
  };
}
