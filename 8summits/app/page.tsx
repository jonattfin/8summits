"use client";

import { Box, Button, Container, Flex, Grid, Heading, Image, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bike, Mountain } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { useLanguage } from "./providers";
import { journalArticles } from "../lib/journal";

const journeys = [
  {
    number: "01",
    slug: "bucegi-traverse",
    name: "The Bucegi Traverse",
    place: "Bucegi Mountains",
    days: "3 days",
    date: "18–20 JUN",
    level: "Moderate",
    type: "TREK",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=88",
  },
  {
    number: "02",
    slug: "fagaras-ridge",
    name: "Făgăraș Ridge",
    place: "Southern Carpathians",
    days: "5 days",
    date: "02–06 JUL",
    level: "Challenging",
    type: "TREK",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=88",
  },
  {
    number: "03",
    slug: "apuseni-flow",
    name: "Apuseni Flow",
    place: "Apuseni Mountains",
    days: "2 days",
    date: "11–12 JUL",
    level: "Intermediate",
    type: "BIKE",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1600&q=88",
  },
  {
    number: "04",
    slug: "retezat-crossing",
    name: "Retezat Crossing",
    place: "Retezat Mountains",
    days: "4 days",
    date: "24–27 JUL",
    level: "Challenging",
    type: "TREK",
    image: "https://images.unsplash.com/photo-1486911278844-a81c5267e227?auto=format&fit=crop&w=1600&q=88",
  },
  {
    number: "05",
    slug: "rodna-wildlands",
    name: "Rodna Wildlands",
    place: "Rodna Mountains",
    days: "4 days",
    date: "08–11 AUG",
    level: "Moderate",
    type: "TREK",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=88",
  },
  {
    number: "06",
    slug: "maramures-trails",
    name: "Maramureș Trails",
    place: "Maramureș",
    days: "3 days",
    date: "15–17 AUG",
    level: "Intermediate",
    type: "BIKE",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1600&q=88",
  },
  {
    number: "07",
    slug: "ceahlau-ascent",
    name: "Ceahlău Ascent",
    place: "Ceahlău Massif",
    days: "2 days",
    date: "29–30 AUG",
    level: "Moderate",
    type: "TREK",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1600&q=88",
  },
  {
    number: "08",
    slug: "piatra-craiului",
    name: "Piatra Craiului",
    place: "Piatra Craiului",
    days: "3 days",
    date: "12–14 SEP",
    level: "Challenging",
    type: "TREK",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=88",
  },
];

const heroSlides = [
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1486911278844-a81c5267e227?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=88",
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const { language } = useLanguage();
  const ro = language === "ro";

  const nextSlide = () => setSlide((current) => (current + 1) % heroSlides.length);
  const previousSlide = () => setSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const interval = window.setInterval(nextSlide, 7000);
    return () => window.clearInterval(interval);
  }, []);

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = ro ? "Cerere de informații 8Summits" : "8Summits trip enquiry";
    const message = [
      `${ro ? "Preferinta" : "Preference"}: ${data.get("activity")}`,
      `${ro ? "Persoane" : "People"}: ${data.get("people")}`,
      `${ro ? "Date preferate" : "Preferred dates"}: ${data.get("dates")}`,
      `${ro ? "Mesaj" : "Message"}: ${data.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:hello@8summits.ro?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <Box className="site-shell">
      <Container className="main-container" maxW="1480px" px={{ base: 5, md: 8 }}>
        <SiteHeader />

        <Box as="main">
          <Flex className="hero" id="about" align="center" position="relative">
            <Box className="hero-copy">
              <Text className="eyebrow">{ro ? "ROMANIA / CALATORII GHIDATE IN MUNTI" : "ROMANIA / GUIDED MOUNTAIN JOURNEYS"}</Text>
              <Heading as="h1" className="hero-title">
                {ro ? "Depaseste limitele." : "Move beyond."}<br />
                <Text as="span">{ro ? "Descopera in tine." : "Discover within."}</Text>
              </Heading>
              <Text className="hero-description">
                {ro
                  ? "Drumeții și mountain biking în grupuri mici în Carpații Românești — construite pentru provocare, conexiune și autocunoaștere."
                  : "Small-group trekking and mountain biking in the Romanian Carpathians—built around challenge, connection and self-discovery."}
              </Text>
              <Flex className="hero-actions" align="center" wrap="wrap">
                <a className="primary-button" href="#adventures">
                  {ro ? "EXPLOREAZĂ CALATORIILE" : "EXPLORE JOURNEYS"} <ArrowUpRight size={16} />
                </a>
                <Text className="group-limit"><Box as="span" />{ro ? "MAXIM 8 PERSOANE" : "MAX 8 PEOPLE"}</Text>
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
              <Text>45.6002° N</Text>
              <Text>25.3104° E</Text>
            </Box>
          </Flex>

          <Box as="section" className="section" id="adventures">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">01 / {ro ? "AVENTURI" : "ADVENTURES"}</Text>
                <Heading as="h2">{ro ? "Alege traseul" : "Choose your route"}</Heading>
              </Box>
              <Text className="section-note">2026 / {ro ? "PLECARI IN GRUPURI MICI" : "SMALL GROUP DEPARTURES"}</Text>
            </Flex>

            <Grid className="journey-grid">
              {journeys.map((journey) => (
                <Link className="journey-card" href={`/routes/${journey.slug}`} key={journey.number}>
                  <Box className="journey-image">
                    <Image src={journey.image} alt={`${journey.name} in Romania`} />
                    <Flex className="journey-type" align="center">
                      {journey.type === "TREK" ? <Mountain size={14} /> : <Bike size={14} />}
                      {journey.type === "BIKE" ? "BIKE" : (ro ? "DRUMETIE" : "TREK")}
                    </Flex>
                    <Text className="journey-date">{journey.date}</Text>
                    <Text className="journey-number">{journey.number}</Text>
                  </Box>
                  <Box className="journey-meta">
                    <Box>
                      <Heading as="h3">{journey.name}</Heading>
                      <Text>{journey.place} · {journey.days}</Text>
                    </Box>
                    <ArrowUpRight size={18} />
                  </Box>
                  <Flex className="journey-details">
                    <Text>{ro ? "NIVEL" : "LEVEL"} / {ro && journey.level === "Moderate" ? "Mediu" : ro && journey.level === "Challenging" ? "Dificil" : ro && journey.level === "Intermediate" ? "Intermediar" : journey.level}</Text>
                    <Text>{ro ? "GRUP" : "GROUP"} / 8</Text>
                  </Flex>
                </Link>
              ))}
            </Grid>
          </Box>

          <Box as="section" className="philosophy" id="philosophy">
            <Box className="philosophy-visual">
              <Image
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1500&q=88"
                alt="Hikers walking through a Romanian mountain landscape"
              />
              <Text className="photo-caption">CROSSING THE RIDGE / ROMANIA</Text>
            </Box>
            <Flex className="philosophy-copy" align="center">
              <Box>
                <Text className="section-kicker">02 / {ro ? "IDEEA NOASTRA" : "OUR IDEA"}</Text>
                <Heading as="h2">
                  {ro ? "Al optulea varf" : "The eighth summit"}<br />
                  <Text as="span">{ro ? "esti tu." : "is you."}</Text>
                </Heading>
                <Text className="philosophy-text">
                  {ro
                    ? "Muntele nu este niciodată doar un vârf de cucerit. Este un loc în care ascultăm, ne adaptăm și depășim limitele care deschid noi posibilități."
                    : "A mountain is never only a summit to reach. It is a place to listen, adapt and meet the limits that reveal new possibilities."}
                </Text>
                <Text className="philosophy-text">
                  {ro
                    ? "Inspirate de filosofia outward bound, fiecare călătorie combină ghidarea experimentată, provocarea reală și timpul pentru reflecție."
                    : "Inspired by the outward bound philosophy, every journey combines experienced guidance, real challenge and time for reflection."}
                </Text>
                <a className="outline-button" href="#routes">
                  {ro ? "DESCOPERĂ ABORDAREA" : "READ OUR APPROACH"} <ArrowUpRight size={16} />
                </a>
              </Box>
            </Flex>
          </Box>

          <Box as="section" className="section routes" id="routes">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">03 / {ro ? "CALATORIA" : "THE JOURNEY"}</Text>
                <Heading as="h2">{ro ? "Construit pentru conexiune" : "Built for connection"}</Heading>
              </Box>
              <Text className="section-note">OUTWARD / INWARD</Text>
            </Flex>
            <Grid className="principles-grid">
              {[
                ro
                  ? ["01", "Fără aglomeratie", "Niciodată mai mult de opt persoane. Fiecare traseu rămâne personal, concentrat și adaptabil."]
                  : ["01", "No crowding", "Never more than eight people. Every route stays personal, focused and adaptable."],
                ro
                  ? ["02", "Ghidaj real", "Conducere montană certificată, ritm atent și cunoștințe locale profunde."]
                  : ["02", "Real guidance", "Qualified mountain leadership, thoughtful pacing and deep local knowledge."],
                ro
                  ? ["03", "Schimbare durabilă", "Provocarea creează spațiu pentru încredere, modestie și un scop mai clar."]
                  : ["03", "Lasting change", "Challenge creates space for confidence, humility and a clearer sense of purpose."],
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
                <Text className="section-kicker">05 / {ro ? "ECHIPA" : "YOUR GUIDES"}</Text>
                <Heading as="h2">{ro ? "Conduși de localnici" : "Led by people who know"}</Heading>
              </Box>
              <Text className="section-note">{ro ? "SIGURANȚĂ / LOCAL / EXPERIENȚĂ" : "SAFETY / LOCAL / EXPERIENCED"}</Text>
            </Flex>
            <Grid className="guide-grid">
              {[
                {
                  name: "Andrei Catalin",
                  role: ro ? "Șef ghid montan" : "Lead mountain guide",
                  text: ro ? "Certificat în salvare montană, navigație și echipe mici în toate anotimpurile." : "Certified in mountain rescue, navigation and small-team leadership across all seasons.",
                  image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=88",
                },
                {
                  name: "Elena Radu",
                  role: ro ? "Ghid mountain bike" : "Mountain bike guide",
                  text: ro ? "Specializată în tehnică de trail, antrenament de rezistență și tururi locale în pădure." : "Specialist in trail technique, endurance riding and local forest routes.",
                  image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=88",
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

          <Box as="section" className="section trip-includes" id="preparation">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">06 / {ro ? "ÎNAINTE DE PLECARE" : "TRIP PREPARATION"}</Text>
                <Heading as="h2">{ro ? "Tot ce trebuie să știi" : "Everything you need to know"}</Heading>
              </Box>
            </Flex>
            <Grid className="includes-grid">
              <Box className="include-card">
                <Text className="section-kicker">{ro ? "INCLUS" : "INCLUDED"}</Text>
                {[
                  ro ? "Ghid certificat și asistență locală" : "Certified guide and local support",
                  ro ? "Planificarea traseului și briefing" : "Route planning and trip briefing",
                  ro ? "Cazare și mese conform itinerariului" : "Accommodation and meals shown in the itinerary",
                  ro ? "Transferuri montane incluse" : "Included mountain transfers",
                ].map((item) => <Text className="check-item" key={item}>{item}</Text>)}
              </Box>
              <Box className="include-card">
                <Text className="section-kicker">{ro ? "NEINCLUS" : "NOT INCLUDED"}</Text>
                {[
                  ro ? "Transport internațional" : "International travel",
                  ro ? "Asigurare personală" : "Personal insurance",
                  ro ? "Echipament personal" : "Personal equipment",
                  ro ? "Cheltuieli extra și băuturi" : "Extra purchases and drinks",
                ].map((item) => <Text className="check-item excluded" key={item}>{item}</Text>)}
              </Box>
              <Box className="include-card packing-card">
                <Text className="section-kicker">{ro ? "LISTA ESENȚIALĂ" : "PACKING ESSENTIALS"}</Text>
                {[
                  ro ? "Strat impermeabil" : "Waterproof outer layer",
                  ro ? "Încălțăminte montană" : "Mountain footwear",
                  ro ? "Rucsac de 30–40 L" : "30–40 L backpack",
                  ro ? "Crucea telefon mobil" : "Mobile phone and charger",
                ].map((item) => <Text className="check-item" key={item}>{item}</Text>)}
              </Box>
            </Grid>
          </Box>

          <Box as="section" className="section testimonials" id="testimonials">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">07 / {ro ? "PĂRERI" : "TRAVELLER NOTES"}</Text>
                <Heading as="h2">{ro ? "Povești din trasee" : "Stories brought home"}</Heading>
              </Box>
            </Flex>
            <Grid className="testimonial-grid">
              {(ro
                ? [
                    ["Ritmul a fost provocator, dar niciodată grăbit. În fiecare zi am avut timp pentru peisaj și pentru fiecare membru.", "Maya & Tom", "Creasta Făgăraș"],
                    ["Traseul prin pădure a fost minunat. Suficient de tehnic pentru concentrare și suficient de relaxat pentru bucurie.", "Daniel", "Apuseni Flow"],
                    ["Ghidaj clar, cunoștințe locale și o echipă primitoare. Punctul culminant a fost mai mult decât vârful.", "Ana", "Piatra Craiului"],
                  ]
                : [
                    ["The pace felt challenging but never rushed. Every day had space for the landscape and for each person in the group.", "Maya & Tom", "Făgăraș Ridge"],
                    ["The forest route was beautifully planned, technical enough to stay focused and relaxed enough to enjoy the ride.", "Daniel", "Apuseni Flow"],
                    ["Clear guidance, honest local knowledge and a genuinely welcoming team. The highlight was much more than the summit.", "Ana", "Piatra Craiului"],
                  ]
              ).map(([quote, name, route]) => (
                <Box className="testimonial-card" key={name}>
                  <Text className="testimonial-quote">“{quote}”</Text>
                  <Flex justify="space-between" align="end">
                    <Text className="testimonial-name">{name}</Text>
                    <Text className="testimonial-route">{route}</Text>
                  </Flex>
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

          <Box as="section" className="section faq-section" id="faq">
            <Flex className="section-heading" justify="space-between" align="end">
              <Box>
                <Text className="section-kicker">08 / FAQ</Text>
                <Heading as="h2">{ro ? "Întrebări frecvente" : "Good to know"}</Heading>
              </Box>
            </Flex>
            <Box className="faq-list">
              {[
                [
                  ro ? "Ce nivel de pregătire fizică este necesar?" : "What level of fitness do I need?",
                  ro ? "Alege traseul după descrierea de dificultate și pregătește-te cu 6–8 săptămâni de activitate constantă. Pentru orice neclaritate, echipa noastră poate recomanda o variantă potrivită." : "Choose a route by its difficulty level and prepare with 6–8 weeks of consistent activity. We can recommend the right option if you are unsure.",
                ],
                [
                  ro ? "Cum se adaptează traseul pentru vreme?" : "How do you handle weather changes?",
                  ro ? "Ghidul verifică prognoza și condițiile locale înainte și în timpul călătoriei. Pot modifica itinerariul, ritmul sau rutele alternative pentru siguranță." : "The guide checks forecasts and local conditions before and during the trip. Routes, pacing or alternatives may change to keep the group safe.",
                ],
                [
                  ro ? "Ce se întâmplă în caz de anulare?" : "What is the cancellation policy?",
                  ro ? "Termenii exacti sunt confirmați înainte de rezervare. Recomandăm o asigurare personală pentru anulări, boli și urgențe medicale." : "Exact terms are confirmed before booking. We recommend personal insurance for cancellation, illness and medical emergencies.",
                ],
                [
                  ro ? "Pot veni singur?" : "Can I join alone?",
                  ro ? "Da. Majoritatea călătoriilor sunt concepute pentru persoane individuale și grupuri mici, iar ritmul favorizează conexiunea naturală." : "Yes. Most trips welcome solo travellers and small groups, with a pace that encourages natural connection.",
                ],
                [
                  ro ? "Pot închiria echipamentul?" : "Can I rent equipment?",
                  ro ? "Pentru traseele cu bicicleta, posibilitatea de închiriere se confirmă în momentul rezervării în funcție de dimensiune și disponibilitate." : "For bike journeys, rental availability and frame size are confirmed when you book.",
                ],
              ].map(([question, answer], index) => (
                <Box className={`faq-item ${openFaq === index ? "open" : ""}`} key={question}>
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <Text>{question}</Text>
                    <Text className="faq-toggle">{openFaq === index ? "−" : "+"}</Text>
                  </button>
                  {openFaq === index && <Text className="faq-answer">{answer}</Text>}
                </Box>
              ))}
            </Box>
          </Box>

          <Box as="section" className="section sustainability" id="responsibility">
            <Grid className="responsibility-grid">
              <Box>
                <Text className="section-kicker">09 / {ro ? "RESPONSABILITATE" : "LEAVE IT BETTER"}</Text>
                <Heading as="h2">{ro ? "Mergem cu grijă" : "Travel with care"}</Heading>
              </Box>
              <Box className="responsibility-copy">
                <Text>
                  {ro
                    ? "Lucrăm cu ghizi, ferme, pensiuni și comunități locale. Grupurile mici, traseele respectuoase și lipsa deșeurilor protejează locurile pe care le vizităm."
                    : "We work with local guides, farms, guesthouses and communities. Small groups, respectful routes and low-waste practices protect the places we visit."}
                </Text>
                <Grid className="responsibility-values">
                  <Text>{ro ? "Echipă și furnizori locali" : "Local team and suppliers"}</Text>
                  <Text>{ro ? "Nu lăsăm urme" : "Leave no trace"}</Text>
                  <Text>{ro ? "Energie și apă responsabile" : "Low-impact resources"}</Text>
                  <Text>{ro ? "Sprijin pentru comunități" : "Community support"}</Text>
                </Grid>
              </Box>
            </Grid>
          </Box>

          <Box as="section" className="section booking" id="booking">
            <Grid className="booking-grid">
              <Box>
                <Text className="section-kicker">10 / {ro ? "REZERVARE" : "TRIP ENQUIRY"}</Text>
                <Heading as="h2">{ro ? "Începe propria călătorie" : "Start planning your journey"}</Heading>
                <Text className="booking-intro">
                  {ro
                    ? "Spune-ne ce te atrage și când ai în vedere să pleci. Revenim cu trasee, disponibilitate și următorii pași."
                    : "Tell us what interests you and when you would like to travel. We will reply with route options, availability and next steps."}
                </Text>
              </Box>
              <form className="booking-form" onSubmit={submitEnquiry}>
                <label>
                  {ro ? "Preferință" : "Preference"}
                  <select name="activity" defaultValue="">
                    <option value="" disabled>{ro ? "Alege o activitate" : "Choose an activity"}</option>
                    <option value="Trekking">{ro ? "Drumeție" : "Trekking"}</option>
                    <option value="Mountain biking">{ro ? "Mountain bike" : "Mountain biking"}</option>
                    <option value="Unsure">{ro ? "Încă nu sunt sigur" : "Not sure yet"}</option>
                  </select>
                </label>
                <label>
                  {ro ? "Număr de persoane" : "Number of people"}
                  <select name="people" defaultValue="1">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => <option value={count} key={count}>{count}</option>)}
                  </select>
                </label>
                <label>
                  {ro ? "Date preferate" : "Preferred dates"}
                  <input name="dates" type="text" placeholder={ro ? "Ex. 15–20 august" : "e.g. 15–20 August"} />
                </label>
                <label>
                  {ro ? "Mesaj" : "Message"}
                  <textarea name="message" rows={4} placeholder={ro ? "Experiență, obiective, nevoi..." : "Experience, goals, requirements..."} />
                </label>
                <button className="primary-button" type="submit">
                  {ro ? "TRIMITE CEREREA" : "SEND ENQUIRY"} <ArrowUpRight size={16} />
                </button>
              </form>
            </Grid>
          </Box>

          <Box as="section" className="cta" id="contact">
            <Box>
              <Text className="section-kicker">{ro ? "GATA PENTRU URMATOAREA CREASTA?" : "READY FOR THE NEXT RIDGELINE?"}</Text>
              <Heading as="h2">{ro ? "Începe o conversație." : "Start a conversation."}</Heading>
            </Box>
            <a className="primary-button" href="mailto:hello@8summits.ro">
              {ro ? "PLANIFICĂ O AVENTURĂ" : "PLAN AN ADVENTURE"} <ArrowUpRight size={16} />
            </a>
          </Box>
        </Box>

        <SiteFooter />
      </Container>
    </Box>
  );
}
