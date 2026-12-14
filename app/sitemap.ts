import { pages } from "../lib/pages";
import { festivals } from "../lib/festivals";
import { url } from "../lib/meta";
export default function sitemap() {
  return ["", "create", ...Object.keys(pages), ...Object.keys(festivals)].map(
    (s) => ({ url: url + "/" + s }),
  );
}
