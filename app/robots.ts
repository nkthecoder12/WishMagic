import { url } from "../lib/meta";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] },
    sitemap: url + "/sitemap.xml",
  };
}
