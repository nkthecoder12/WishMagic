import { Guide } from "../Guide";
import Creator from "./Creator";
import { meta } from "../../lib/meta";
export const metadata = meta(
  "/create",
  "Create your own magical wish",
  "Add a name, choose a wish and preview your free greeting before sharing.",
);
export default function Page() {
  return (
    <>
      <Creator local={!process.env.DATABASE_URL} />
      <Guide page="create" />
    </>
  );
}
