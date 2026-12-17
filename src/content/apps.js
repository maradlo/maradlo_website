import flexorIcon from "../assets/apps/flexor-icon.webp";
import detectifyIcon from "../assets/apps/detectify-icon.webp";
import racerIcon from "../assets/apps/racer-icon.webp";
import gridGeniusIcon from "../assets/apps/gridgenius-icon.webp";
import flexorCoach from "../assets/apps/flexor-ai-trener.webp";
import flexorMind from "../assets/apps/flexor-mentalne-zdravie.webp";
import flexorTrainer from "../assets/apps/flexor-trener-klient.webp";

// Language-neutral facts from the App Store listings. Texts live in sk.js and en.js under appText.
export const APPS = {
  flexor: {
    name: "Flexor",
    icon: flexorIcon,
    released: "2026-02-25",
    minOS: "18.0",
    schema: "HealthApplication",
    store: "https://apps.apple.com/sk/app/id6758482608",
    shots: [
      { src: flexorCoach, sk: "AI tréner vo Flexore s ponukou tréningov, jedálnička a výživy", en: "The AI coach in Flexor offering workouts, a meal plan and nutrition" },
      { src: flexorMind, sk: "Duševná pohoda vo Flexore s kontrolou nálady a dychovými cvičeniami", en: "Mental wellbeing in Flexor with a mood check and breathing exercises" },
      { src: flexorTrainer, sk: "Prepojenie trénera s klientom vo Flexore cez kód trénera", en: "Connecting a trainer and a client in Flexor with a trainer code" },
    ],
  },
  detectify: {
    name: "Detectify",
    icon: detectifyIcon,
    released: "2025-11-07",
    minOS: "18.6",
    schema: "HealthApplication",
    store: "https://apps.apple.com/sk/app/id6754537579",
  },
  racer: {
    name: "Fearless Racer",
    icon: racerIcon,
    released: "2025-11-18",
    minOS: "18.6",
    schema: "GameApplication",
    store: "https://apps.apple.com/sk/app/id6754826016",
  },
  gridgenius: {
    name: "Grid Genius",
    icon: gridGeniusIcon,
    released: "2024-10-14",
    minOS: "17.6",
    schema: "GameApplication",
    store: "https://apps.apple.com/sk/app/id6736571131",
  },
};
