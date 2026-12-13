"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Box, Container, Flex, Heading, Text } from "@chakra-ui/react";
import type { JournalArticle } from "../../../lib/journal";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { useLanguage } from "../../providers";

export function JournalArticleClient({ article }: { article: JournalArticle }) {
  const { language } = useLanguage();
  const ro = language === "ro";

  return (
    <Box className="site-shell">
      <Container className="main-container" maxW="1480px" px={{ base: 5, md: 8 }}>
        <SiteHeader />

        <main>
          <Box className="journal-article-hero">
            <img src={article.image} alt={ro ? article.title.ro : article.title.en} />
            <Box className="journal-article-shade" />
            <Box className="journal-article-title">
              <Flex className="journal-article-meta" align="center">
                <Text>{ro ? article.category.ro : article.category.en}</Text>
                <Text>{ro ? article.date.ro : article.date.en}</Text>
                <Text>{ro ? article.readTime.ro : article.readTime.en}</Text>
              </Flex>
              <Heading as="h1">{ro ? article.title.ro : article.title.en}</Heading>
            </Box>
          </Box>

          <article className="journal-article-body">
            <Link className="route-back" href="/#journal">
              <ArrowLeft size={14} /> {ro ? "ÎNAPOI LA JURNAL" : "BACK TO JOURNAL"}
            </Link>
            <Text className="journal-intro">{ro ? article.intro.ro : article.intro.en}</Text>
            {article.sections.map((section) => (
              <Box className="journal-section" key={ro ? section.title.ro : section.title.en}>
                <Heading as="h2">{ro ? section.title.ro : section.title.en}</Heading>
                <Text>{ro ? section.text.ro : section.text.en}</Text>
              </Box>
            ))}
          </article>
        </main>

        <SiteFooter />
      </Container>
    </Box>
  );
}
