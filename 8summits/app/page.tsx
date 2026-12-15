"use client";

import { Box, Button, Container, Flex, Grid, Heading, Image, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bike, Mountain } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { useLanguage } from "./providers";
import { journalArticles } from "../lib/journal";

const ridges = [
  ["netedu-buteanu","Netedu–Buteanu","Făgăraș","1A","Exposed alpine ridge","Classical Făgăraș line","Jun–Sep"],
  ["albota","Albota","Făgăraș","1B","Rock ridge / alpine terrain","Steep, sustained edge","Jun–Sep"],
  ["laita","Lăița","Făgăraș","1B","Alpine ridge","Northern grassy and rocky line","Jun–Sep"],
  ["tunsului","Tunsului","Făgăraș","1B","Exposed ridge","Technical decisions","Jun–Sep"],
  ["podragelului","Podrăgelului","Făgăraș","1A","Alpine ridge","Piscul Podrăgelului entry","Jun–Sep"],
  ["vartoapele-arpasel","Vârtopel–Arpășel","Făgăraș","3A / 4A","High ridge traverse","East–west 3A / west–east 4A","Jun–Sep"],
  ["zmeilor","Zmeilor","Făgăraș","Verify","Rock ridge","Characterful alpine terrain","Jun–Sep"],
  ["balii","Bâlii","Făgăraș","1B","Mountain ridge","Piscul Bâlii / friable rock","Jun–Sep"],
  ["buteanu-lespezi","Buteanu–Lespezi","Făgăraș","Verify","Ridge traverse","Two-summit continuity","Jun–Sep"],
  ["turnul-paltinului","Turnul Paltinului","Făgăraș","1B","Sharp ridge / tower","Rocky ridge with downclimbing","Jun–Sep"],
  ["padinei-popii","Padinei Popii","Piatra Craiului","Verify","Limestone ridge","Narrow mountain line","Jun–Oct"],
  ["frumoasa","Frumoasă","Piatra Craiului","Verify","Limestone ridge","Long airy traverse","Jun–Oct"],
  ["turnurilor","Turnurilor","Piatra Craiului","Verify","Ridge / towers","Tower movement","Jun–Oct"],
  ["galbinele","Gălbinele","Piatra Craiului","Verify","Limestone ridge","Possible Coștila–Gălbenele confusion","Jun–Oct"],
  ["rosie","Roșie","Piatra Craiului","Verify","Red limestone ridge","Committing limestone","Jun–Oct"],
  ["coltii-gemenii","Colții Gemeni","Piatra Craiului","Săritoare","Technical ridge","Dynamic alpine style","Jun–Oct"],
  ["padinei-inchise","Padinei Închise","Piatra Craiului","Verify","Narrow limestone line","Close, focused movement","Jun–Oct"],
  ["bucsoiul","Bucșoiul","Bucegi","Verify","Rock ridge","Classic Bucegi line","May–Oct"],
  ["morarului","Morarului","Bucegi","Verify","Sharp ridge","Technical limestone","May–Oct"],
  ["balaurului","Balaurului","Bucegi","Verify","Mountain crest","Long crest line","May–Oct"],
  ["costilei","Coștilei","Bucegi","Verify","Technical crest","Steep rock and grass","May–Oct"],
  ["vaii-albe","Văii Albe","Bucegi","Verify","Limestone ridge","Alpine approach","May–Oct"],
  ["malinului","Mălinului","Bucegi","Verify","Rocky ridge","Compact technical line","May–Oct"],
  ["slaveiului","Slaveiului","Retezat","Verify","Rock and alpine ridge","Remote granite line","Jul–Sep"],
  ["stanisoarei","Stânișoarei","Retezat","Verify","Alpine ridge","Weather-sensitive traverse","Jul–Sep"],
  ["custura-bucurei","Custura Bucurei","Retezat","Verify","High rock traverse","Lake-basin approach","Jul–Sep"],
  ["custura-papusii","Custura Păpușii","Retezat","Verify","Alpine crest","Long rock line","Jul–Sep"],
  ["custura-retezatului","Custura Retezatului","Retezat","Verify","Main ridge traverse","Classic Retezat line","Jul–Sep"],
  ["pietrosului","Pietrosul Rodnei","Rodnei","Verify","Rock ridge","Northern alpine line","Jun–Sep"],
  ["rebrei","Rebrei","Rodnei","Verify","Mountain crest","Quiet ridge traverse","Jun–Sep"],
  ["gargalaului","Gărgălăului","Rodnei","Verify","Rocky crest","Remote Rodnei terrain","Jun–Sep"],
].map(([slug,name,place,grade,character,reflection,season], index) => ({
  number: String(index + 1).padStart(2, "0"),
  slug, name, place, grade, character, reflection, season,
  distance: "Planning",
  characterRo: character,
  reflectionRo: reflection,
  level: grade,
  type: "TREK",
  image: [
    "https://images.unsplash.com/photo-1522163182402-834f871fd851",
    "https://images.unsplash.com/photo-1516592673884-4a382d1124c2",
    "https://images.unsplash.com/photo-1551632811-561732d1e306",
    "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
    "https://images.unsplash.com/photo-1516592673884-4a382d1124c2",
  ][index % 5] + "?auto=format&fit=crop&w=1600&q=88",
}));

const heroSlides = [
  "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1516592673884-4a382d1124c2?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1486911278844-a81c5267e227?auto=format&fit=crop&w=1800&q=88",
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [ridgePage, setRidgePage] = useState(1);
  const [ridgeMassif, setRidgeMassif] = useState("All");
  const { language } = useLanguage();
  const ro = language === "ro";
  const ridgePageSize = 8;
  const ridgeFilters = ["All", "Făgăraș", "Piatra Craiului", "Bucegi", "Retezat", "Rodnei"];
  const filteredRidges = ridgeMassif === "All"
    ? ridges
    : ridges.filter((ridge) => ridge.place === ridgeMassif);
  const ridgePageCount = Math.ceil(filteredRidges.length / ridgePageSize);
  const visibleRidges = filteredRidges.slice((ridgePage - 1) * ridgePageSize, ridgePage * ridgePageSize);

  const nextSlide = () => setSlide((current) => (current + 1) % heroSlides.length);
  const previousSlide = () => setSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const interval = window.setInterval(nextSlide, 7000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <Box className="site-shell">
      <Container className="main-container" maxW="1480px" px={{ base: 5, md: 8 }}>
        <SiteHeader />

        <Box as="main">
          <Flex className="hero" id="about" align="center" position="relative">
            <Box className="hero-copy">
              <Text className="eyebrow">{ro ? "ROMANIA / UN JURNAL PE CREASTA" : "ROMANIA / A JOURNAL ON THE RIDGE"}</Text>
              <Heading as="h1" className="hero-title">
                {ro ? "Pe creastă." : "On the ridge."}<br />
                <Text as="span">{ro ? "Mai aproape de tine." : "Closer to myself."}</Text>
              </Heading>
              <Text className="hero-description">
                {ro
                  ? "O călătorie personală prin crestele României — despre mișcare, atenție și descoperirea rezilienței din mine."
                  : "A personal journey across the ridges of Romania—about movement, attention and discovering the resilience within."}
              </Text>
              <Flex className="hero-actions" align="center" wrap="wrap">
                <a className="primary-button" href="#adventures">
                  {ro ? "VEZI CRESTELE" : "EXPLORE THE RIDGES"} <ArrowUpRight size={16} />
                </a>
                <Text className="group-limit"><Box as="span" />{ro ? "TRASEE / JURNAL / REFLECTIE" : "TRIPS / JOURNAL / REFLECTION"}</Text>
              </Flex>
            </Box>

            <Box className="hero-slider" aria-label="Romanian mountain image slider">
              {heroSlides.map((image, index) => (
                <Image
                  key={`hero-${index}`}
                  className={`hero-slide ${index === slide ? "active" : ""}`}
                  src={image}
                  alt={`Romanian mountain landscape ${index + 1}`}
                />
              ))}
              <Box className="slider-shade" />
              <Flex className="slider-controls" align="center" justify="space-between">
                <Text>{String(slide + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}</Text>
                <Flex gap="6px">
                  <Button aria-label="Previous image" className="slider-button" onClick={previousSlide}>
                    <ArrowLeft size={16} />
                  </Button>
                  <Button aria-label="Next image" className="slider-button" onClick={nextSlide}>
                    <ArrowRight size={16} />
                  </Button>
                </Flex>
              </Flex>
              <Flex className="slider-dots" gap="6px">
                {heroSlides.map((_, index) => (
                  <Button
                    aria-label={`View image ${index + 1}`}
                    key={`dot-${index}`}
                    className={`slider-dot ${index === slide ? "active" : ""}`}
                    onClick={() => setSlide(index)}
                  />
                ))}
              </Flex>
            </Box>

            <Box className="hero-index">
              <Text>ROMANIA</Text>
              <Text>FIELD JOURNAL</Text>
            </Box>
          </Flex>

          <Box as="section" className="section" id="adventures">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">01 / {ro ? "VREAU SĂ" : "WANT TO"}</Text>
                <Heading as="h2">{ro ? "Muchiile pe care vreau să le parcurg" : "The alpine ridges I want to cross"}</Heading>
              </Box>
              <Text className="section-note">ROMANIA / {ro ? "ALPINISM CLASIC" : "CLASSIC ALPINISM"}</Text>
            </Flex>

            <Flex className="ridge-filter" wrap="wrap" gap="8px">
              {ridgeFilters.map((filter) => (
                <Button
                  key={filter}
                  className={`ridge-filter-button ${ridgeMassif === filter ? "active" : ""}`}
                  onClick={() => {
                    setRidgeMassif(filter);
                    setRidgePage(1);
                  }}
                >
                  {filter === "All" ? (ro ? "TOATE" : "ALL") : filter}
                </Button>
              ))}
            </Flex>

            <Grid className="journey-grid">
              {visibleRidges.map((journey) => (
                <Link className="journey-card" href={`/ridges/${journey.slug}`} key={journey.number}>
                  <Box className="journey-image">
                    <Image src={journey.image} alt={`${journey.name} in the mountains`} />
                    <Flex className="journey-type" align="center">
                      <Mountain size={14} />
                      {ro ? "CREASTĂ" : "RIDGE"}
                    </Flex>
                    <Text className="journey-number">{journey.number}</Text>
                  </Box>
                  <Box className="journey-meta">
                    <Box>
                      <Heading as="h3">{journey.name}</Heading>
                      <Text>{journey.place} · {journey.grade}</Text>
                    </Box>
                    <ArrowUpRight size={18} />
                  </Box>
                  <Box className="ridge-details">
                    <Flex justify="space-between">
                      <Text>{ro ? "DISTANȚĂ" : "DISTANCE"} / {journey.distance}</Text>
                      <Text>{ro ? "SEZON" : "SEASON"} / {journey.season}</Text>
                    </Flex>
                    <Text className="ridge-character">{ro ? journey.characterRo : journey.character}</Text>
                    <Text className="ridge-reflection">
                      {ro ? "LINIA INTERIOARĂ" : "INNER LINE"} / {ro ? journey.reflectionRo : journey.reflection}
                    </Text>
                  </Box>
                  <Flex className="journey-details">
                    <Text>{ro ? "ALTITUDINE / TIP" : "ALTITUDE / TYPE"} / {journey.level}</Text>
                    <Text>{ro ? "LISTA" : "LIST"} / {journey.number}</Text>
                  </Flex>
                </Link>
              ))}
            </Grid>
            {ridgePageCount > 1 && (
              <Flex className="ridge-pagination" justify="space-between" align="center">
                <Button
                  className="ridge-page-button"
                  aria-label={ro ? "Pagina precedentă" : "Previous page"}
                  disabled={ridgePage === 1}
                  onClick={() => setRidgePage((page) => Math.max(1, page - 1))}
                >
                  <ArrowLeft size={15} />
                </Button>
                <Text>
                  {String(ridgePage).padStart(2, "0")} / {String(ridgePageCount).padStart(2, "0")}
                </Text>
                <Button
                  className="ridge-page-button"
                  aria-label={ro ? "Pagina următoare" : "Next page"}
                  disabled={ridgePage === ridgePageCount}
                  onClick={() => setRidgePage((page) => Math.min(ridgePageCount, page + 1))}
                >
                  <ArrowRight size={15} />
                </Button>
              </Flex>
            )}
          </Box>

          <Box as="section" className="philosophy" id="philosophy">
            <Box className="philosophy-visual">
              <Image
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500&q=88"
                alt="A quiet mountain landscape"
              />
              <Text className="photo-caption">THE JOURNEY / ROMANIA</Text>
            </Box>
            <Flex className="philosophy-copy" align="center">
              <Box>
                <Text className="section-kicker">02 / {ro ? "IDEEA" : "THE IDEA"}</Text>
                <Heading as="h2">
                  {ro ? "Pe creastă," : "On the ridge,"}<br />
                  <Text as="span">{ro ? "lucrurile devin clare." : "things become clear."}</Text>
                </Heading>
                <Text className="philosophy-text">
                  {ro
                    ? "Fiecare creastă este o conversație: cu vremea, cu oboseala, cu locul și cu propria mea atenție."
                    : "Every ridge is a conversation: with the weather, with fatigue, with the land and with my own attention."}
                </Text>
                <Text className="philosophy-text">
                  {ro
                    ? "Nu caut răspunsuri definitive. Documentez traseele, deciziile și schimbările care apar în timp."
                    : "I am not searching for fixed answers. I document the routes, decisions and changes that unfold in time."}
                </Text>
                <a className="outline-button" href="#guides">
                  {ro ? "DESPRE JURNAL" : "ABOUT THE JOURNAL"} <ArrowUpRight size={16} />
                </a>
              </Box>
            </Flex>
          </Box>

          <Box as="section" className="section routes" id="routes">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">03 / {ro ? "MODUL DE A DESCOPERI" : "HOW I DISCOVER"}</Text>
                <Heading as="h2">{ro ? "Observă. Ascultă. Rămâne." : "Notice. Listen. Stay."}</Heading>
              </Box>
              <Text className="section-note">OBSERVE / LISTEN / REMAIN</Text>
            </Flex>
            <Grid className="principles-grid">
              {[
                ro
                  ? ["01", "Observă", "Vremea, terenul și propriul ritm devin prima parte a călătoriei."]
                  : ["01", "Notice", "Weather, terrain and my own rhythm become the first part of the journey."],
                ro
                  ? ["02", "Ascultă", "Corpul și muntele arată adesea direcția înainte ca mintea să o formuleze."]
                  : ["02", "Listen", "The body and the mountain often show the direction before the mind can name it."],
                ro
                  ? ["03", "Rămâne", "Jurnalul păstrează ceea ce apare pe traseu și continuă să se clarifice după coborâre."]
                  : ["03", "Stay", "The journal keeps what emerges on the route and allows it to settle after the descent."],
              ].map(([number, title, text]) => (
                <Box className="principle" key={number}>
                  <Text className="principle-number">{number}</Text>
                  <Heading as="h3">{title}</Heading>
                  <Text>{text}</Text>
                  <ArrowUpRight size={18} />
                </Box>
              ))}
            </Grid>
          </Box>

          <Box as="section" className="section guide-section" id="guides">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">04 / {ro ? "DESPRE" : "ABOUT"}</Text>
                <Heading as="h2">{ro ? "Din teren, nu din teorie" : "From the field, not theory"}</Heading>
              </Box>
              <Text className="section-note">GUIDANCE / EXPERIENCE / DOCUMENTATION</Text>
            </Flex>
            <Grid className="guide-grid">
              {[
                {
                  name: ro ? "Ghid montan" : "Mountain guide",
                  role: ro ? "Jurnal personal" : "Personal journal",
                  text: ro ? "Notele, traseele și lecțiile acumulate în munți — documentate pentru a păstra nu doar locul, ci și felul în care am ajuns acolo." : "Notes, routes and lessons accumulated in the mountains—documented to preserve not only the place, but how I got there.",
                  image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=88",
                },
              ].map((guide) => (
                <Box className="guide-card" key={guide.name}>
                  <Box className="guide-image"><Image src={guide.image} alt={guide.name} /></Box>
                  <Box className="guide-copy">
                    <Text className="section-kicker">{guide.role}</Text>
                    <Heading as="h3">{guide.name}</Heading>
                    <Text>{guide.text}</Text>
                  </Box>
                </Box>
              ))}
            </Grid>
          </Box>

          <Box as="section" className="section journal" id="journal">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">04 / {ro ? "JURNAL" : "JOURNAL"}</Text>
                <Heading as="h2">{ro ? "Din munți" : "Notes from the mountains"}</Heading>
              </Box>
              <Text className="section-note">{ro ? "ISTORII / GHIDURI / DESPRE AVENTURA" : "STORIES / GUIDES / FROM THE TRAIL"}</Text>
            </Flex>
            <Grid className="journal-grid">
              {journalArticles.map((article) => (
                <Link className="journal-card" href={`/journal/${article.slug}`} key={article.slug}>
                  <Box className="journal-image">
                    <Image src={article.image} alt={ro ? article.title.ro : article.title.en} />
                  </Box>
                  <Flex className="journal-meta" justify="space-between">
                    <Text>{ro ? article.category.ro : article.category.en}</Text>
                    <Text>{ro ? article.date.ro : article.date.en}</Text>
                  </Flex>
                  <Heading as="h3">{ro ? article.title.ro : article.title.en}</Heading>
                  <Flex className="journal-card-footer" align="center" justify="space-between">
                    <Text className="journal-summary">{ro ? article.summary.ro : article.summary.en}</Text>
                    <ArrowUpRight size={18} />
                  </Flex>
                </Link>
              ))}
            </Grid>
          </Box>

        </Box>

        <SiteFooter />
      </Container>
    </Box>
  );
}
