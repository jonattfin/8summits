import { notFound } from "next/navigation";
import { ridges } from "../../../lib/ridges";
import { RidgePageClient } from "./RidgePageClient";

export const instant = false;

export function generateStaticParams() {
  return ridges.map((ridge) => ({ slug: ridge.slug }));
}

export default async function RidgePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ridge = ridges.find((item) => item.slug === slug);

  if (!ridge) notFound();

  const related = ridges.filter((item) => item.slug !== ridge.slug).slice(0, 3);
  return <RidgePageClient ridge={ridge} related={related} />;
}
