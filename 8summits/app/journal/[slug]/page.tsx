import { notFound } from "next/navigation";
import { journalArticles } from "../../../lib/journal";
import { JournalArticleClient } from "./JournalArticleClient";

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);

  if (!article) notFound();

  return <JournalArticleClient article={article} />;
}
