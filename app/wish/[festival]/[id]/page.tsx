import { isMagic } from "../../../../lib/magic";
import Scene from "../../../magic/Scene";
import { notFound } from "next/navigation";
import { meta } from "../../../../lib/meta";
import { validFestival } from "../../../../lib/festivals";
import { getWish, local } from "../../../../lib/store";
import Experience from "../../../Experience";
type Props = {
  searchParams: Promise<{ scene?: string }>;
  params: Promise<{ festival: string; id: string }>;
};
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props) {
  const { festival, id } = await params;
  return meta(
    "/wish/" + festival + "/" + id,
    "A special wish for you",
    "Open your personal greeting on FestMagic.",
    validFestival(festival) ? festival : "christmas",
    true,
  );
}
export default async function Page({ params, searchParams }: Props) {
  const { festival, id } = await params;
  if (!validFestival(festival)) notFound();
  const w = await getWish(id);
  if (!w || w.festival !== festival) notFound();
  if (isMagic(w.magic)) return <Scene wish={w} id={id} local={local} />;
  const { scene } = await searchParams;
  return (
    <Experience
      scene={scene && validFestival(scene) ? scene : undefined}
      initial={w}
      id={id}
      local={local}
    />
  );
}
