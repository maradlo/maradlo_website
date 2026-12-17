import { CONTENT, companyDetails, EMAIL, LANGS, ORIGIN, OWNER, PHONE, ROUTES, path, plain } from "../lib/site.js";
import { getPage } from "../lib/pages.js";

// Plain-text overview of the site for AI assistants.
export function GET() {
  const en = CONTENT.en;
  const list = (lang) => Object.keys(ROUTES)
    .map((id) => `- [${getPage(lang, id).name}](${ORIGIN}${path(lang, id)}): ${getPage(lang, id).description}`)
    .join("\n");
  const body = `# Maradlo

> ${en.meta.home.description}

- Company: ${companyDetails(en).join(", ")}, Slovakia
- Contact: ${OWNER}, ${EMAIL}, ${PHONE}
- Languages: Slovak, English
- Prices: ${en.pricing.packages.map((pkg) => `${pkg.name} ${pkg.price} (${pkg.time})`).join("; ")}. AI projects are quoted individually. The first consultation is free.

${LANGS.map((lang) => `## ${CONTENT[lang].langName}\n\n${list(lang)}`).join("\n\n")}
`;
  return new Response(plain(body));
}
