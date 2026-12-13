import { notFound } from "next/navigation";
import { journeys } from "../../../lib/journeys";
import { RoutePageClient } from "./RoutePageClient";

export const instant = false;

export function generateStaticParams() {
  return journeys.map((journey) => ({ slug: journey.slug }));
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const journey = journeys.find((item) => item.slug === slug);

  if (!journey) notFound();

  const related = journeys
    .filter((item) => item.slug !== journey.slug)
    .sort((a, b) => (a.type === journey.type ? -1 : b.type === journey.type ? 1 : 0))
    .slice(0, 3);

  return <RoutePageClient journey={journey} related={related} />;
}
