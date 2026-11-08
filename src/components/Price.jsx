import React from "react";
import { ArrowRight, Check } from "lucide-react";
import SectionHeader from "./ui/section-header";
import { buttonVariants } from "./ui/button";
import { cn, sk } from "../lib/utils";

const NB = " ";

const packages = [
  {
    name: "Základný balík",
    description: "Pre menšie projekty a startupy",
    price: `2${NB}000 – 5${NB}000${NB}€`,
    timeframe: `2–4${NB}týždne`,
    features: [
      "Webová aplikácia (do 5 stránok)",
      "Responzívny dizajn",
      "Základná SEO optimalizácia",
      "Kontaktný formulár",
      "30 dní bezplatnej podpory",
    ],
  },
  {
    name: "Profesionálny balík",
    description: "Pre stredné firmy s komplexnejšími potrebami",
    price: `5${NB}000 – 15${NB}000${NB}€`,
    timeframe: `4–8${NB}týždňov`,
    recommended: true,
    features: [
      "Komplexná webová aplikácia",
      "Administračný panel",
      "Databázové riešenia",
      "API integrácie",
      "90 dní bezplatnej podpory",
      "Školenie používateľov",
    ],
  },
  {
    name: "Enterprise balík",
    description: "Komplexné riešenia pre veľké organizácie",
    price: `od 15${NB}000${NB}€`,
    timeframe: `8–16${NB}týždňov`,
    features: [
      "Škálovateľná platforma",
      "Pokročilé bezpečnostné funkcie",
      "Vlastné API a integrácie",
      "Cloudová infraštruktúra",
      "6 mesiacov bezplatnej podpory",
      "Dedikovaný projektový manažér",
    ],
  },
];

const process = [
  {
    title: "Bezplatná konzultácia",
    description: "Prejdeme vaše potreby a navrhneme vhodné riešenie",
  },
  {
    title: "Detailná ponuka",
    description: "Pripravíme transparentnú cenovú ponuku s presným rozpočtom",
  },
  {
    title: "Začiatok spolupráce",
    description: "Po odsúhlasení ponuky sa pustíme do realizácie",
  },
];

const included = [
  "Detailná analýza požiadaviek",
  "Dizajn UI/UX",
  "Kvalitný, testovaný kód",
  "Responzívne riešenie",
  "SEO optimalizácia",
  "Bezpečnostné opatrenia",
  "Dokumentácia projektu",
  "Základná podpora po spustení",
];

const Price = () => (
  <section id="price" className="section-space border-t border-line">
    <div className="page-shell">
      <SectionHeader
        eyebrow="Cena"
        title="Koľko stojí aplikácia na mieru"
        intro="Tri orientačné balíky podľa rozsahu projektu. Finálna cena závisí od vašich požiadaviek a presnú sumu dostanete v ponuke po bezplatnej konzultácii."
      />

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-3 lg:gap-8 xl:gap-12">
        {packages.map((pkg) => (
          <article
            key={pkg.name}
            className={cn(
              "flex min-w-0 flex-col border-t-2 pt-6",
              pkg.recommended ? "border-brand" : "border-line"
            )}
          >
            <p className="mb-4 min-h-[20px] text-sm font-medium text-brand" aria-hidden={!pkg.recommended}>
              {pkg.recommended ? "Odporúčame" : null}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 sm:items-end lg:block">
              <div>
                <h3 className="text-[24px] font-medium leading-tight tracking-[-0.02em] text-ink">{pkg.name}</h3>
                <p className="mt-3 text-[15px] leading-6 text-ink-2 lg:min-h-[48px]">{pkg.description}</p>
              </div>
              <div className="lg:mt-8">
                <p className="tabular whitespace-nowrap text-[28px] font-medium leading-tight tracking-[-0.03em] text-ink sm:text-[32px] lg:text-[28px] xl:text-[32px]">
                  {pkg.price}
                </p>
                <p className="mt-3 text-sm text-ink-3">Realizácia {pkg.timeframe}</p>
              </div>
            </div>

            <ul className="mt-8 grid gap-x-8 gap-y-3 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-1">
              {pkg.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-[15px] leading-6 text-ink-2">
                  <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-ink-3" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <a
                href="#contact"
                className={cn(buttonVariants({ variant: pkg.recommended ? "primary" : "secondary" }), "w-full")}
              >
                Získať ponuku
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h3 className="text-[32px] font-medium leading-tight tracking-[-0.02em] text-ink">Ako postupujeme</h3>
          <p className="mt-3 max-w-[30rem] text-[17px] leading-[1.65] text-ink-2">
            {sk("Postup je nastavený tak, aby ste mali plnú kontrolu nad rozpočtom aj harmonogramom")}
          </p>
        </div>
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-8">
          {process.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-6">
              <span className="font-mono text-[13px] text-brand" aria-hidden="true">
                0{index + 1}
              </span>
              <h4 className="mt-4 text-lg font-medium text-ink">{step.title}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{sk(step.description)}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-12 border-y border-line bg-surface px-6 py-8 sm:px-8 sm:py-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-12 lg:p-12">
        <h3 className="max-w-[18rem] font-display text-[36px] leading-[1.15] tracking-[-0.01em] text-ink lg:col-span-4">
          {sk("Čo je vždy zahrnuté v cene")}
        </h3>
        <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8 lg:mt-0">
          {included.map((item) => (
            <li key={item} className="flex gap-3 text-[16px] leading-6 text-ink">
              <Check size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-ink-2" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-[40rem]">
          <h3 className="font-display text-[36px] leading-[1.15] tracking-[-0.01em] text-ink sm:text-[40px]">Potrebujete individuálnu ponuku?</h3>
          <p className="mt-3 max-w-xl text-[17px] leading-[1.65] text-ink-2">
            {sk("Každý projekt je jedinečný. Ozvite sa a pripravíme vám ponuku na mieru.")}
          </p>
        </div>
        <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "shrink-0 self-start lg:self-auto")}>
          Bezplatná konzultácia
          <ArrowRight size={18} strokeWidth={1.5} />
        </a>
      </div>
    </div>
  </section>
);

export default Price;
