import { APPS } from "../content/apps.js";
import { CONTENT, COMPANY, EMAIL, LANGS, ORIGIN, OWNER, PHONE, ROUTES, childrenOf, path, plain, typeset } from "./site.js";

const files = import.meta.glob("../content/guides/*/*.md", { eager: true });
export const guide = (lang, id) => files[`../content/guides/${lang}/${id}.md`];

const abs = (url) => new URL(url, ORIGIN).href;
const ORG = `${ORIGIN}/#maradlo`;
const PERSON = `${ORIGIN}/#marek-zacik`;

// Name, title, description and FAQ of a page, whatever kind it is.
export function getPage(lang, id) {
  const t = CONTENT[lang];
  const { parent } = ROUTES[id];
  if (parent === "ai") {
    const { name, metaTitle, metaDescription, faq } = t.services[id];
    return { name, title: metaTitle, description: metaDescription, faq };
  }
  if (parent === "apps") {
    const { metaTitle, short } = t.appText[id];
    return { name: APPS[id].name, title: metaTitle, description: short };
  }
  if (parent === "guides") {
    const { title, metaTitle, description } = guide(lang, id).frontmatter;
    return { name: typeset(lang, title), title: metaTitle, description: typeset(lang, description) };
  }
  return { name: t.labels[id], ...t.meta[id], faq: t[id]?.faq };
}

export function getSchema(lang, id) {
  const t = CONTENT[lang];
  const { parent } = ROUTES[id];
  const { packages } = t.pricing;
  const page = getPage(lang, id);
  const url = abs(path(lang, id));
  const image = abs("/og.png");

  const graph = [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG,
      name: COMPANY.name,
      alternateName: "Maradlo",
      url: ORIGIN,
      logo: abs("/icon-512.png"),
      image,
      description: t.footer.tagline,
      email: EMAIL,
      telephone: PHONE,
      address: { "@type": "PostalAddress", addressCountry: "SK", ...(COMPANY.address && { streetAddress: COMPANY.address }) },
      identifier: COMPANY.ids.ico,
      taxID: COMPANY.ids.dic,
      vatID: COMPANY.ids.vat,
      areaServed: "SK",
      knowsLanguage: LANGS,
      founder: { "@id": PERSON },
      openingHours: "Mo-Fr 09:00-17:00",
      priceRange: `${packages[0].from} € – ${packages.at(-1).from} €+`,
    },
    {
      "@type": "Person",
      "@id": PERSON,
      name: OWNER,
      url: abs(path(lang, "about")),
      worksFor: { "@id": ORG },
      knowsAbout: childrenOf("ai").map((child) => t.services[child].name).concat(t.labels.development),
    },
    { "@type": "WebSite", "@id": `${ORIGIN}/#web`, url: ORIGIN, name: "Maradlo", publisher: { "@id": ORG }, inLanguage: LANGS },
    { "@type": "WebPage", "@id": url, url, name: page.title, description: page.description, inLanguage: lang, isPartOf: { "@id": `${ORIGIN}/#web` }, about: { "@id": ORG } },
  ];

  if (id !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: ["home", parent, id].filter(Boolean).map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: getPage(lang, item).name, item: abs(path(lang, item)),
      })),
    });
  }
  if (page.faq) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  if (parent === "ai" || id === "development") {
    graph.push({ "@type": "Service", name: page.name, description: page.description, url, provider: { "@id": ORG }, areaServed: "SK" });
  }
  if (id === "pricing") {
    graph.push({
      "@type": "OfferCatalog",
      name: t.pricing.title,
      itemListElement: packages.map((pkg) => ({
        "@type": "Offer",
        name: pkg.name,
        description: pkg.features.join(", "),
        priceSpecification: { "@type": "PriceSpecification", priceCurrency: "EUR", minPrice: pkg.from, ...(pkg.to && { maxPrice: pkg.to }) },
      })),
    });
  }
  if (parent === "apps") {
    const app = APPS[id];
    graph.push({
      "@type": ["SoftwareApplication", "MobileApplication"],
      name: app.name,
      description: t.appText[id].lead,
      applicationCategory: app.schema,
      operatingSystem: `iOS ${app.minOS}`,
      datePublished: app.released,
      installUrl: app.store,
      image: abs(app.icon.src),
      featureList: t.appText[id].features,
      author: { "@id": ORG },
      offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    });
  }
  if (parent === "guides") {
    graph.push({
      "@type": "Article",
      headline: page.name,
      description: page.description,
      datePublished: guide(lang, id).frontmatter.date,
      dateModified: guide(lang, id).frontmatter.date,
      inLanguage: lang,
      image,
      mainEntityOfPage: { "@id": url },
      author: { "@id": PERSON },
      publisher: { "@id": ORG },
    });
  }
  return plain(JSON.stringify({ "@context": "https://schema.org", "@graph": graph })).replaceAll("<", "\\u003c");
}
