import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import en from "../src/content/en.js";
import sk from "../src/content/sk.js";
import { LANGS, ORIGIN, ROUTES, glue, path, plain } from "../src/lib/site.js";

const BUILD = new URL("../build", import.meta.url).pathname;
const read = (url) => readFileSync(join(BUILD, url, "index.html"), "utf8");
const pages = LANGS.flatMap((lang) => Object.keys(ROUTES).map((id) => ({ lang, id, url: path(lang, id), html: read(path(lang, id)) })));
const all = (html, regex) => [...html.matchAll(regex)].map((match) => match[1]);

test("every page is readable without JavaScript and has complete metadata", () => {
  const titles = new Set(), descriptions = new Set();
  for (const { url, html, lang, id } of pages) {
    assert.equal(all(html, /<h1[^>]*>([^<]+)</g).length, 1, `${url} needs exactly one h1`);
    const [title] = all(html, /<title>([^<]+)</g);
    const [description] = all(html, /<meta name="description" content="([^"]+)"/g);
    assert.ok(title.length <= 65, `${url} title is ${title.length} characters`);
    assert.ok(description.length >= 50 && description.length <= 170, `${url} description is ${description.length} characters`);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes(`<html lang="${lang}"`));
    assert.ok(html.includes(`<link rel="canonical" href="${ORIGIN}${url}"`), `${url} canonical`);
    for (const code of LANGS) assert.ok(html.includes(`hreflang="${code}" href="${ORIGIN}${path(code, id)}"`), `${url} hreflang ${code}`);
  }
  assert.equal(titles.size, pages.length, "titles must be unique");
  assert.equal(descriptions.size, pages.length, "descriptions must be unique");
});

test("structured data parses and FAQ answers are visible on the page", () => {
  for (const { url, html } of pages) {
    const [json] = all(html, /<script type="application\/ld\+json">(.+?)<\/script>/gs);
    const graph = JSON.parse(json)["@graph"];
    const faq = graph.find((node) => node["@type"] === "FAQPage");
    const visible = plain(html.replace(json, "")).replaceAll("&#39;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&");
    for (const item of faq?.mainEntity ?? []) assert.ok(visible.includes(item.acceptedAnswer.text), `${url}: ${item.name}`);
  }
});

test("internal links and assets exist", () => {
  for (const { url, html } of [...pages, { url: "/404.html", html: readFileSync(join(BUILD, "404.html"), "utf8") }]) {
    for (const link of new Set(all(html, /(?:href|src)="(\/[^"?#]*)/g))) {
      assert.ok(existsSync(join(BUILD, link, link.endsWith("/") ? "index.html" : "")), `${url} links to missing ${link}`);
    }
  }
});

test("sitemap and llms.txt list every page", () => {
  const sitemap = readFileSync(join(BUILD, "sitemap.xml"), "utf8");
  const llms = readFileSync(join(BUILD, "llms.txt"), "utf8");
  for (const { url } of pages) {
    assert.ok(sitemap.includes(`<loc>${ORIGIN}${url}</loc>`), `sitemap ${url}`);
    assert.ok(llms.includes(`(${ORIGIN}${url})`), `llms.txt ${url}`);
  }
});

test("Slovak and English content have the same shape", () => {
  const shape = (value, key = "") => Array.isArray(value) ? value.flatMap((item, i) => shape(item, `${key}[${i}]`))
    : value && typeof value === "object" ? Object.entries(value).flatMap(([name, item]) => shape(item, `${key}.${name}`)) : [key];
  // The free-text verb field only exists in Slovak, the glosses only in English.
  const same = (keys) => keys.filter((key) => !/^\.hero\.(placeholder|make|invalid|chips)/.test(key));
  assert.deepEqual(same(shape(sk)), same(shape(en)));
  const prices = (content) => content.pricing.packages.map(({ from, to }) => [from, to]);
  assert.deepEqual(prices(sk), prices(en), "package prices must match");
});

test("one-letter Slovak words stay with the next word", () => {
  assert.equal(glue("Aplikácie a AI na mieru v jednom"), "Aplikácie a\u00a0AI na\u00a0mieru v\u00a0jednom");
});
