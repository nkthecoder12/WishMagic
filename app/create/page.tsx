import { Guide } from "../Guide";
import Creator from "./Creator";
import { meta, url } from "../../lib/meta";
export const metadata = meta(
  "/create",
  "Create your own magical wish",
  "Add a name, choose a wish and preview your free greeting before sharing.",
);
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "FestMagic greeting creator",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web browser",
            url: url + "/create",
            description: metadata.description,
          }),
        }}
      />
      <Creator local={!process.env.DATABASE_URL} />
      <Guide page="create" />
    </>
  );
}
