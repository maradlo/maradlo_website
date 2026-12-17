import { LANGS, ORIGIN, ROUTES, path } from "../lib/site.js";

export function GET() {
  const urls = Object.keys(ROUTES).flatMap((id) => LANGS.map((lang) => {
    const links = LANGS.map((code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${ORIGIN}${path(code, id)}"/>`).join("");
    return `<url><loc>${ORIGIN}${path(lang, id)}</loc>${links}</url>`;
  }));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`);
}
