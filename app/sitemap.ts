import { ids, experiences } from "../lib/magic";
import { pages } from "../lib/pages";
import { festivals } from "../lib/festivals";
import { url } from "../lib/meta";
export default function sitemap() {
  return [
    "",
    "create",
    ...Object.keys(pages),
    ...Object.keys(festivals),
    ...ids.map((id) => experiences[id].path.slice(1)),
  ].map((s) => ({ url: url + "/" + s }));
}
