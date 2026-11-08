import flexorIcon from "../assets/apps/flexor-icon.webp";
import detectifyIcon from "../assets/apps/detectify-icon.webp";
import racerIcon from "../assets/apps/racer-icon.webp";
import gridGeniusIcon from "../assets/apps/gridgenius-icon.webp";
import flexorAiTrener from "../assets/apps/flexor-ai-trener.webp";
import flexorMentalneZdravie from "../assets/apps/flexor-mentalne-zdravie.webp";
import flexorTrenerKlient from "../assets/apps/flexor-trener-klient.webp";

// Apps published by Maradlo s.r.o. Icons, screenshots and release months come from the App Store.
export const flexor = {
  name: "Flexor",
  subtitle: "Fitness Companion",
  category: "Zdravie a fitness",
  released: "02/2026",
  icon: flexorIcon,
  appStoreUrl: "https://apps.apple.com/ca/app/flexor-fitness-companion/id6758482608",
  webUrl: "https://flexor.sk",
  webLabel: "flexor.sk",
  description:
    "Fitness partner, ktorý spája sledovanie tréningov, výživu, AI koučing a starostlivosť o mentálne zdravie v jednej aplikácii",
  features: [
    "AI generované tréningy a jedálničky",
    "Food Vision AI skener jedál",
    "Databáza viac ako 400 cvikov",
    "Integrácia s Apple Watch",
    "Sledovanie pokroku a fotografie",
    "Platforma pre trénerov a klientov",
  ],
  screenshots: [
    { src: flexorAiTrener, alt: "Flexor, obrazovka AI trénera s ponukou tréningov, jedálnička a výživy" },
    { src: flexorMentalneZdravie, alt: "Flexor, obrazovka mentálneho zdravia s kontrolou nálady a dychovými cvičeniami" },
    { src: flexorTrenerKlient, alt: "Flexor, prepojenie trénera s klientom cez kód trénera" },
  ],
};

export const otherApps = [
  {
    name: "Detectify",
    subtitle: "Food & Beauty",
    category: "Zdravie a fitness",
    released: "11/2025",
    icon: detectifyIcon,
    appStoreUrl: "https://apps.apple.com/ca/app/detectify-food-beauty/id6754537579",
    description:
      "Skenujte čiarové kódy a ingrediencie a odhaľte alergény, aditíva aj kľúčové nutričné hodnoty. Nakupujte s istotou.",
  },
  {
    name: "Fearless Racer",
    subtitle: "Endless Driver",
    category: "Hry",
    released: "11/2025",
    icon: racerIcon,
    appStoreUrl: "https://apps.apple.com/ca/app/fearless-racer-endless-driver/id6754826016",
    description:
      "Preteky, driftovanie a vyhýbanie sa prekážkam na nekonečných tratiach. Zbierajte mince a odomykajte autá.",
  },
  {
    name: "Grid Genius",
    subtitle: "Strategická hra",
    category: "Puzzle",
    released: "10/2024",
    icon: gridGeniusIcon,
    appStoreUrl: "https://apps.apple.com/ca/app/grid-genius/id6736571131",
    description: "Mriežková strategická hra. Súťažte proti AI na štyroch úrovniach obtiažnosti.",
  },
];
