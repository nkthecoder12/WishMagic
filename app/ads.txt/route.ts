import { validPublisher } from "../../lib/publisher";
export const dynamic = "force-static";
export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  return new Response(
    validPublisher(client)
      ? "google.com, " + client.slice(3) + ", DIRECT, f08c47fec0942fa0\n"
      : "# No advertising configured\n",
    { headers: { "Content-Type": "text/plain" } },
  );
}
