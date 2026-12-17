import sk from "../content/sk.js";
import en from "../content/en.js";

export const ORIGIN = "https://www.maradlo.sk";
export const OWNER = "Marek Žáčik";
export const EMAIL = "marek.zacik@maradlo.sk";
export const PHONE = "+421 904 237 003";
export const PHONE_HREF = `tel:${PHONE.replaceAll(" ", "")}`;

// Shown in the footer, on the contact page, in structured data and in llms.txt. The address appears once filled in.
export const COMPANY = {
  name: "Maradlo s.r.o.",
  address: "",
  ids: { ico: "55833586", dic: "2122101795", vat: "SK2122101795" },
};

export const LANGS = ["sk", "en"];

// Every page of the site. Navigation, hreflang, sitemap and llms.txt all read this list.
// Top-level pages have their own view; child pages share the view of their section.
export const ROUTES = {
  home: { tone: "yellow", sk: "", en: "en" },
  ai: { sk: "ai-pre-firmy", en: "en/ai-for-business" },
  assistants: { parent: "ai", sk: "ai-pre-firmy/chatboty-a-asistenti", en: "en/ai-for-business/chatbots-and-assistants" },
  automation: { parent: "ai", sk: "ai-pre-firmy/automatizacia-procesov", en: "en/ai-for-business/process-automation" },
  integration: { parent: "ai", sk: "ai-pre-firmy/ai-do-existujuceho-softveru", en: "en/ai-for-business/ai-in-existing-software" },
  consulting: { parent: "ai", sk: "ai-pre-firmy/konzultacie-a-skolenia", en: "en/ai-for-business/consulting-and-training" },
  development: { sk: "vyvoj-aplikacii", en: "en/app-development" },
  apps: { sk: "aplikacie", en: "en/apps" },
  flexor: { parent: "apps", sk: "aplikacie/flexor", en: "en/apps/flexor" },
  detectify: { parent: "apps", sk: "aplikacie/detectify", en: "en/apps/detectify" },
  racer: { parent: "apps", sk: "aplikacie/fearless-racer", en: "en/apps/fearless-racer" },
  gridgenius: { parent: "apps", sk: "aplikacie/grid-genius", en: "en/apps/grid-genius" },
  pricing: { sk: "cennik", en: "en/pricing" },
  guides: { sk: "poradna", en: "en/guides" },
  start: { parent: "guides", sk: "poradna/ako-zacat-s-ai-vo-firme", en: "en/guides/how-to-start-with-ai" },
  cost: { parent: "guides", sk: "poradna/kolko-stoji-aplikacia-na-mieru", en: "en/guides/how-much-does-a-custom-app-cost" },
  documents: { parent: "guides", sk: "poradna/chatbot-nad-firemnymi-dokumentmi", en: "en/guides/chatbot-over-company-documents" },
  about: { sk: "o-mne", en: "en/about" },
  contact: { tone: "yellow", sk: "kontakt", en: "en/contact" },
};

export const childrenOf = (parent) => Object.keys(ROUTES).filter((id) => ROUTES[id].parent === parent);
export const NAV = childrenOf(undefined).slice(1); // every top-level page except home

export const path = (lang, id) => `/${ROUTES[id][lang]}/`.replace("//", "/");

// Slovak typography: one-letter prepositions and conjunctions never end a line, and "na mieru" stays together.
export const glue = (text) => text.replace(/(?<=^|[\s(])([aiouksvzAIOUKSVZ]|na(?= mieru)) (?=\S)/g, "$1\u00a0");
export const typeset = (lang, text) => (lang === "sk" ? glue(text) : text);
// Back to ordinary spaces, for text that machines read
export const plain = (text) => text.replaceAll("\u00a0", " ");

// Name, address and numbers, labelled in the language of the page
export const companyDetails = (t) => [
  COMPANY.name,
  COMPANY.address,
  ...Object.entries(COMPANY.ids).map(([key, value]) => `${t.company[key]}:\u00a0${value}`),
].filter(Boolean);

export const CONTENT = { sk: JSON.parse(JSON.stringify(sk), (key, value) => (typeof value === "string" ? glue(value) : value)), en };
