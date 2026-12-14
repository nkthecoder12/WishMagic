import { festivals, Festival } from "./festivals";
export const url = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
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
    title: title + " · WishMagic",
    description,
    alternates: { canonical: path },
    robots: privateWish ? { index: false, follow: false } : undefined,
    openGraph: { title, description, url: path, images, siteName: "WishMagic" },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images,
    },
  };
}
