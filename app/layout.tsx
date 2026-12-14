import "@fontsource/great-vibes/latin-400.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-600.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/noto-sans-tamil/tamil-400.css";
import "@fontsource/noto-sans-devanagari/devanagari-400.css";
import "./style.css";
import "./forms.css";
import { url } from "../lib/meta";
export const metadata = {
  metadataBase: new URL(url),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
