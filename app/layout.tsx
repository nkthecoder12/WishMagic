import { validPublisher } from "../lib/publisher";

import "@fontsource/noto-sans-tamil/tamil-400.css";
import "@fontsource/noto-sans-devanagari/devanagari-400.css";
import "./style.css";
import "./forms.css";
import { url } from "../lib/meta";
const publisher = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
export const metadata = {
  other: validPublisher(publisher)
    ? { "google-adsense-account": publisher }
    : undefined,
  applicationName: "FestMagic",
  metadataBase: new URL(url),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {["outfit-400", "cormorant-garamond-600"].map((font) => (
          <link
            key={font}
            rel="preload"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
            href={"/fonts/" + font + ".woff2"}
          />
        ))}
      </head>
      <body>
        <noscript>
          <p className="script-help">
            You can read and copy wishes without JavaScript. To animate or save
            a greeting, turn it on.{" "}
            <a href="/templates">Read the wish library</a>
          </p>
        </noscript>
        {children}
      </body>
    </html>
  );
}
