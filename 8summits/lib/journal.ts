export type JournalArticle = {
  slug: string;
  date: { en: string; ro: string };
  category: { en: string; ro: string };
  title: { en: string; ro: string };
  summary: { en: string; ro: string };
  image: string;
  readTime: { en: string; ro: string };
  intro: { en: string; ro: string };
  sections: {
    title: { en: string; ro: string };
    text: { en: string; ro: string };
  }[];
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "prepare-for-a-long-ridge",
    date: { en: "18 JUN 2026", ro: "18 IUN 2026" },
    category: { en: "FIELD GUIDE", ro: "GHID" },
    title: {
      en: "How to prepare for a long ridge",
      ro: "Cum să te pregătești pentru o creastă lungă",
    },
    summary: {
      en: "Layered clothing, steady pacing and good decisions: the essentials for a day in the mountains.",
      ro: "Îmbrăcăminte în straturi, ritm constant și decizii bune: elementele esențiale pentru o zi în altitudine.",
    },
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=88",
    readTime: { en: "5 min read", ro: "5 min de citit" },
    intro: {
      en: "A long ridge rewards preparation that feels almost invisible once the walking begins. Comfort, balance and simple decisions matter more than carrying everything possible.",
      ro: "O creastă lungă recompenseză pregătirea care pare aproape invizibilă odată ce începe mersul. Confortul, echilibrul și deciziile simple contează mai mult decât a lua totul cu tine.",
    },
    sections: [
      {
        title: { en: "Dress for changing weather", ro: "Îmbracă-te pentru vreme schimbătoare" },
        text: {
          en: "Build a breathable base layer, an insulating mid-layer and a waterproof outer shell. Keep gloves and a warm hat accessible even on a clear morning.",
          ro: "Construiește un strat de bază respirabil, un strat izolator și o haină impermeabilă. Păstrează mănușile și o căciulă caldă la îndemână chiar și într-o dimineață senină.",
        },
      },
      {
        title: { en: "Move at a sustainable pace", ro: "Mergi într-un ritm sustenabil" },
        text: {
          en: "Start gently, keep the group together and pause before fatigue becomes the reason for a decision. Regular food and water prevent most avoidable energy dips.",
          ro: "Începe ușor, păstrează grupul împreună și fă pauze înainte ca oboseala să influențeze deciziile. Alimentele și apa regulate previn majoritatea scăderilor evitabile de energie.",
        },
      },
      {
        title: { en: "Plan an honest turnaround", ro: "Planifică o revenire realistă" },
        text: {
          en: "Agree the turnaround time before leaving camp and include weather, daylight and the slowest member of the group in every summit decision.",
          ro: "Stabiliți ora revenirii înainte de plecare și includeți vremea, lumina naturală și ritmul celui mai lent membru al grupului în orice decizie despre vârf.",
        },
      },
    ],
  },
  {
    slug: "morning-on-fagaras-ridge",
    date: { en: "02 JUL 2026", ro: "02 IUL 2026" },
    category: { en: "STORIES", ro: "POVESTI" },
    title: {
      en: "A morning on the Făgăraș Ridge",
      ro: "O dimineață pe Făgăraș",
    },
    summary: {
      en: "Before the light reaches the summits, cold air and silence change the rhythm of the whole group.",
      ro: "Înainte ca lumina să atingă culmile, tăcerea și aerul rece schimbă ritmul întregului grup.",
    },
    image: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&w=1600&q=88",
    readTime: { en: "4 min read", ro: "4 min de citit" },
    intro: {
      en: "At first light, the Făgăraș Ridge is less a destination than a changing line of shadow, stone and wind. The first hour asks for quiet attention.",
      ro: "La primele raze, Creasta Făgărașului este mai puțin o destinație și mai mult o linie în mișcare de umbră, piatră și vânt. Prima oră cere atenție și liniște.",
    },
    sections: [
      {
        title: { en: "Walking before sunrise", ro: "Mersul înainte de răsărit" },
        text: {
          en: "We leave with headlamps moving in a small line. The cold keeps everyone focused, while the approaching ridge gradually becomes visible beneath the clouds.",
          ro: "Plecăm cu lanternele frontale într-o linie compactă. Recea păstrează atenția fiecăruia, în timp ce creasta se conturează treptat sub nori.",
        },
      },
      {
        title: { en: "A shared rhythm", ro: "Un ritm împărtășit" },
        text: {
          en: "Ridge walking is easier when the group accepts one measured pace. Conversation becomes useful, not constant, and pauses become moments to look back.",
          ro: "Mersul pe creastă este mai ușor când grupul acceptă un ritm constant. Conversația devine utilă, nu continuă, iar pauzele sunt momente în care privim înapoi.",
        },
      },
      {
        title: { en: "Weather above the ridge", ro: "Vremea deasupra creastei" },
        text: {
          en: "A clear valley can still hide wind, cloud and fast temperature changes above. The route is chosen as a whole, not simply by the position of the summit.",
          ro: "O vale senină poate ascunde vânt, nor și schimbări rapide de temperatură în altitudine. Traseul se alege ca un întreg, nu doar în funcție de poziția vârfului.",
        },
      },
    ],
  },
  {
    slug: "why-we-choose-forest-lines",
    date: { en: "11 JUL 2026", ro: "11 IUL 2026" },
    category: { en: "RIDES", ro: "TRASEE" },
    title: {
      en: "Why we choose forest lines",
      ro: "De ce alegem liniile forestiere",
    },
    summary: {
      en: "Forest lines offer changing terrain, natural shelter and a closer connection to the landscape.",
      ro: "Traseele prin pădure oferă variație, protecție și o conexiune mai aproape cu natura.",
    },
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1600&q=88",
    readTime: { en: "6 min read", ro: "6 min de citit" },
    intro: {
      en: "A forest trail is not simply a softer alternative to an open ridge. It creates a different kind of mountain ride, full of rhythm, shade and technical choices.",
      ro: "Un traseu forestier nu este doar o alternativă mai ușoară la o creastă deschisă. Creează un alt tip de parcurs montan, plin de ritm, umbră și alegeri tehnice.",
    },
    sections: [
      {
        title: { en: "Read the trail", ro: "Citește traseul" },
        text: {
          en: "Look ahead through corners, let the bike roll and brake earlier than you think. Roots and wet stones demand clean sightlines and relaxed hands.",
          ro: "Privește înainte în curbe, lasă bicicleta să ruleze și frânează mai devreme. rădăcinile și pietrele ude cer privire clară și mâini relaxate.",
        },
      },
      {
        title: { en: "Choose grip over speed", ro: "Alege aderența în locul vitezei" },
        text: {
          en: "A controlled line is faster and safer over distance than short bursts of effort. Match gear choice to the climb so the next technical section starts with fresh legs.",
          ro: "O linie controlată este mai rapidă și mai sigură pe distanță decât explozii scurte de efort. Potrivește viteza cu urcarea pentru ca următoarea secțiune tehnică să înceapă cu picioare pregătite.",
        },
      },
      {
        title: { en: "Leave the forest as it is", ro: "Lasă pădurea așa cum este" },
        text: {
          en: "Stay on established tracks, avoid widening wet corners and carry out every piece of waste. Good mountain-bike practice preserves access for everyone.",
          ro: "Păstrează-te pe traseele stabilite, nu lărgi curbele ude și adună orice deșeu. Practica responsabilă de mountain biking păstrează accesul pentru toți.",
        },
      },
    ],
  },
];
