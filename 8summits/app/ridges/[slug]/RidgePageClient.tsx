"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mountain } from "lucide-react";
import { Box, Container, Flex, Grid, Heading, Image, Text } from "@chakra-ui/react";
import { climbRomaniaBase, climbRomaniaSources, type Ridge } from "../../../lib/ridges";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { useLanguage } from "../../providers";

export function RidgePageClient({ ridge, related }: { ridge: Ridge; related: Ridge[] }) {
  const { language } = useLanguage();
  const ro = language === "ro";

  return (
    <Box className="site-shell ridge-page">
      <Container className="main-container" maxW="1480px" px={{ base: 5, md: 8 }}>
        <SiteHeader />
        <main>
          <Box className="ridge-hero">
            <Image src={ridge.image} alt={`${ridge.name} mountain ridge`} />
            <Box className="ridge-hero-shade" />
            <Flex className="ridge-hero-content" align="end" justify="space-between">
              <Box>
                <Text className="eyebrow">{ridge.number} / {ro ? ridge.place.ro : ridge.place.en}</Text>
                <Heading as="h1">{ridge.name}</Heading>
              </Box>
              <Flex className="ridge-type" align="center">
                <Mountain size={14} />
                {ro ? "CREASTĂ" : "RIDGE"}
              </Flex>
            </Flex>
          </Box>

          <Grid className="ridge-overview">
            <Box>
              <Text className="section-kicker">{ro ? "DESPRE LINIE" : "ABOUT THE LINE"}</Text>
              <Text className="ridge-summary">{ro ? ridge.summary.ro : ridge.summary.en}</Text>
              <a
                className="climb-source-link"
                href={ridge.sourceUrl ?? climbRomaniaSources[ridge.slug] ?? climbRomaniaBase}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ro ? "VEZI PE CLIMB ROMANIA" : "VIEW ON CLIMB ROMANIA"}
                <ArrowUpRight size={14} />
              </a>
            </Box>
            <Grid className="ridge-facts">
              <Box><Text>{ro ? "ALTITUDINE" : "ALTITUDE"}</Text><strong>{ridge.altitude}</strong></Box>
              <Box><Text>{ro ? "DISTANȚĂ" : "DISTANCE"}</Text><strong>{ridge.distance}</strong></Box>
              <Box><Text>{ro ? "SEZON" : "SEASON"}</Text><strong>{ridge.season}</strong></Box>
              <Box><Text>{ro ? "LINIA INTERIOARĂ" : "INNER LINE"}</Text><strong>{ro ? ridge.innerLine.ro : ridge.innerLine.en}</strong></Box>
            </Grid>
          </Grid>

          <Box className="ridge-map-section">
            <Flex className="ridge-map-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">{ro ? "HARTA LINIEI" : "LINE MAP"}</Text>
                <Heading as="h2">{ro ? "Creasta în perspectivă" : "The ridge in context"}</Heading>
              </Box>
              <Text className="ridge-map-scale">SCHEMATIC / NOT FOR NAVIGATION</Text>
            </Flex>
            <Box className="ridge-map" aria-label={`${ridge.name} schematic route map`}>
              <svg viewBox="0 0 1000 420" role="img" aria-label={`${ridge.name} route sketch`}>
                <path className="map-contour" d="M20 330 C150 260 210 350 320 285 C430 220 520 310 630 210 C760 95 890 180 980 90" />
                <path className="map-contour" d="M20 280 C150 210 240 300 350 235 C460 170 560 260 680 155 C790 70 900 130 980 45" />
                <path className="map-contour" d="M20 370 C150 300 250 390 390 320 C510 260 610 350 730 250 C840 165 920 220 980 150" />
                <path className="map-route" d="M110 322 C180 300 230 330 300 278 C380 220 430 250 500 205 C580 150 650 168 720 128 C790 88 840 108 900 70" />
                <circle className="map-point map-point-start" cx="110" cy="322" r="8" />
                <circle className="map-point map-point-high" cx="720" cy="128" r="11" />
                <circle className="map-point map-point-end" cx="900" cy="70" r="8" />
                <text className="map-label" x="78" y="350">{ro ? "PLECARE" : "START"}</text>
                <text className="map-label" x="682" y="108">{ro ? "CREASTĂ" : "RIDGE"}</text>
                <text className="map-label" x="862" y="50">{ro ? "VÂRF" : "HIGH POINT"}</text>
              </svg>
              <Flex className="ridge-map-caption" justify="space-between">
                <Text>{ridge.place.ro} / {ridge.name}</Text>
                <Text>{ridge.distance} / {ridge.season}</Text>
              </Flex>
            </Box>
          </Box>

          <Grid className="ridge-detail-grid">
            <Box className="ridge-character-block">
              <Text className="section-kicker">{ro ? "CARACTER" : "CHARACTER"}</Text>
              <Heading as="h2">{ro ? ridge.character.ro : ridge.character.en}</Heading>
            </Box>
            <Box className="ridge-approach">
              <Text className="section-kicker">{ro ? "ABORDARE" : "APPROACH"}</Text>
              <Text>{ro ? ridge.approach.ro : ridge.approach.en}</Text>
            </Box>
          </Grid>

          <Grid className="ridge-challenges">
            <Box>
              <Text className="section-kicker">{ro ? "PROVOCARE" : "CHALLENGES"}</Text>
              {ridge.challenges.map((challenge, index) => (
                <Flex key={index} justify="space-between" align="center">
                  <Text>{ro ? challenge.ro : challenge.en}</Text>
                  <Text>0{index + 1}</Text>
                </Flex>
              ))}
            </Box>
            <Box>
              <Text className="section-kicker">{ro ? "NOTE DE PLANIFICARE" : "PLANNING NOTES"}</Text>
              {ridge.notes.map((note, index) => (
                <Text className="ridge-note" key={index}>{ro ? note.ro : note.en}</Text>
              ))}
            </Box>
          </Grid>

          <Grid className="ridge-gallery">
            {ridge.gallery.map((image, index) => (
              <Image key={image} src={image} alt={`${ridge.name} landscape ${index + 1}`} />
            ))}
          </Grid>

          <Box className="related-ridges">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">{ro ? "ALTE LINII" : "OTHER LINES"}</Text>
                <Heading as="h2">{ro ? "Continuă lista" : "Continue the list"}</Heading>
              </Box>
              <Link className="ridge-back" href="/#adventures">
                <ArrowLeft size={14} /> {ro ? "TOATE CRESTELE" : "ALL RIDGES"}
              </Link>
            </Flex>
            <Grid className="journey-grid">
              {related.map((item) => (
                <Link className="journey-card" href={`/ridges/${item.slug}`} key={item.slug}>
                  <Box className="journey-image">
                    <Image src={item.image} alt={`${item.name} ridge`} />
                    <Flex className="journey-type" align="center"><Mountain size={14} />{ro ? "CREASTĂ" : "RIDGE"}</Flex>
                    <Text className="journey-number">{item.number}</Text>
                  </Box>
                  <Box className="journey-meta">
                    <Box>
                      <Heading as="h3">{item.name}</Heading>
                      <Text>{ro ? item.place.ro : item.place.en} · {item.distance}</Text>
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
