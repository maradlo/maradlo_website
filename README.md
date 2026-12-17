# maradlo.sk

Static Slovak and English site for Maradlo, built with [Astro](https://astro.build).

```bash
npm install
npm start      # http://localhost:4321
npm test       # production build + checks of links, metadata, translations
npm run build  # output in build/, upload its contents to the web root
```

## Where things are

| What | Where |
| --- | --- |
| Pages, URLs | `src/lib/site.js` (`ROUTES`): navigation, hreflang, sitemap and llms.txt read it |
| Texts | `src/content/sk.js`, `src/content/en.js` (same keys in both) |
| Guides | `src/content/guides/{sk,en}/*.md` |
| App facts | `src/content/apps.js` |
| Company numbers and address | `COMPANY` in `src/lib/site.js` |
| Titles, structured data | `src/lib/pages.js` |
| Colours, type, spacing | `src/styles/global.css` |
| Font | `src/assets/fonts/`: Archivo, cut down to Slovak and English letters |

To add a page, add a route to `ROUTES` and its texts to both languages. `npm test` fails if a translation, title or link is missing.
