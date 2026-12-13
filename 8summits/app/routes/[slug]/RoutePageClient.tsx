"use client";

import Link from "next/link";
import { ArrowUpRight, Bike, Mountain } from "lucide-react";
import { Container, Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import type { Journey } from "../../../lib/journeys";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { useLanguage } from "../../providers";

export function RoutePageClient({ journey, related }: { journey: Journey; related: Journey[] }) {
  const { language } = useLanguage();
  const ro = language === "ro";

  return (
    <Box className="site-shell route-page">
      <Container className="main-container" maxW="1480px" px={{ base: 5, md: 8 }}>
        <SiteHeader />

        <main>
          <Box className="route-hero">
            <img src={journey.image} alt={`${journey.name} in Romania`} />
            <Box className="route-hero-shade" />
            <Flex className="route-hero-content" align="end" justify="space-between">
              <Box>
                <Text className="eyebrow">{journey.number} / {journey.place}</Text>
                <Heading as="h1">{journey.name}</Heading>
              </Box>
              <Flex className="route-type" align="center">
                {journey.type === "TREK" ? <Mountain size={14} /> : <Bike size={14} />}
                {journey.type === "BIKE" ? "BIKE" : (ro ? "DRUMETIE" : "TREK")}
              </Flex>
            </Flex>
          </Box>

          <Grid className="route-overview">
            <Box className="route-summary">
              <Text className="section-kicker">{ro ? "PREZENTAREA TRASEULUI" : "ROUTE OVERVIEW"}</Text>
              <Text className="route-description">{journey.description}</Text>
            </Box>
            <Grid className="route-facts">
              <Box><Text>{ro ? "DATE" : "DATES"}</Text><strong>{journey.date}</strong></Box>
              <Box><Text>{ro ? "DURATA" : "DURATION"}</Text><strong>{ro ? journey.days.replace("days", "zile").replace("day", "zi") : journey.days}</strong></Box>
              <Box><Text>{ro ? "DISTANTA" : "DISTANCE"}</Text><strong>{journey.distance}</strong></Box>
              <Box><Text>{ro ? "URCARE" : "ASCENT"}</Text><strong>{journey.ascent}</strong></Box>
              <Box><Text>{ro ? "NIVEL" : "LEVEL"}</Text><strong>{ro && journey.level === "Moderate" ? "Mediu" : ro && journey.level === "Challenging" ? "Dificil" : ro && journey.level === "Intermediate" ? "Intermediar" : journey.level}</strong></Box>
              <Box><Text>{ro ? "GRUP" : "GROUP"}</Text><strong>{ro ? "Max. 8" : "Max 8"}</strong></Box>
            </Grid>
          </Grid>

          <Box className="route-gallery">
            {journey.gallery.map((image, index) => (
              <img key={image} src={image} alt={`${journey.name} view ${index + 1}`} />
            ))}
          </Box>

          <Grid className="route-details-grid">
            <Box className="route-highlights">
              <Text className="section-kicker">{ro ? "REPERE" : "HIGHLIGHTS"}</Text>
              {journey.highlights.map((highlight, index) => (
                <Flex key={highlight} align="center" justify="space-between">
                  <Text>{highlight}</Text><Text>0{index + 1}</Text>
                </Flex>
              ))}
            </Box>
            <Box className="route-equipment">
              <Text className="section-kicker">{ro ? "ECHIPAMENT ESENTIAL" : "ESSENTIAL EQUIPMENT"}</Text>
              <Grid>
                {journey.equipment.map((item) => (
                  <Text key={item}>{item}</Text>
                ))}
              </Grid>
            </Box>
          </Grid>

          <Box className="related-routes">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">{ro ? "ȚI AR PUTEA PLĂCEA" : "YOU MAY ALSO LIKE"}</Text>
                <Heading as="h2">{ro ? "Alte trasee" : "Other routes"}</Heading>
              </Box>
              <Link className="route-back" href="/#adventures">{ro ? "VEZI TOATE" : "VIEW ALL"} <ArrowUpRight size={14} /></Link>
            </Flex>
            <Grid className="journey-grid">
              {related.map((item) => (
                <Link className="journey-card" href={`/routes/${item.slug}`} key={item.number}>
                  <Box className="journey-image">
                    <img src={item.image} alt={`${item.name} in Romania`} />
                    <Flex className="journey-type" align="center">
                      {item.type === "TREK" ? <Mountain size={14} /> : <Bike size={14} />}
                      {item.type}
                    </Flex>
                    <Text className="journey-date">{item.date}</Text>
                    <Text className="journey-number">{item.number}</Text>
                  </Box>
                  <Box className="journey-meta">
                    <Box>
                      <Heading as="h3">{item.name}</Heading>
                      <Text>{item.place} · {item.days}</Text>
                    </Box>
                    <ArrowUpRight size={18} />
                  </Box>
                </Link>
              ))}
            </Grid>
          </Box>
        </main>
        <SiteFooter />
      </Container>
    </Box>
  );
}
