import React from "react";
import SectionHeader from "./ui/section-header";
import { cn, sk } from "../lib/utils";

const facts = [
  { figure: "5+", label: "rokov skúseností" },
  { figure: "20+", label: "dokončených projektov" },
  { figure: "100 %", label: "spokojnosť klientov" },
];

const values = [
  {
    title: "Klientsky prístup",
    description:
      "Ku každému projektu pristupujeme individuálne, s dôrazom na potreby a ciele našich klientov.",
  },
  {
    title: "Kvalita a bezpečnosť",
    description:
      "Dbáme na kvalitu kódu a bezpečnosť, každé riešenie testujeme a nasadzujeme cez CI/CD.",
  },
  {
    title: "Termíny a spoľahlivosť",
    description:
      "Dodržiavame dohodnuté termíny a komunikujeme otvorene počas celého projektu aj po jeho spustení.",
  },
  {
    title: "Dlhodobé partnerstvo",
    description:
      "Po dokončení projektu neodchádzame. Poskytujeme podporu, konzultácie aj školenia pre váš tím.",
  },
];

const CompanyInfo = () => (
  <section id="company-info" className="section-space">
    <div className="page-shell">
      <SectionHeader
        eyebrow="O nás"
        title="Rozumieme kódu aj vášmu biznisu"
        intro="Sme špecialisti na vývoj softvéru na mieru. Kombinujeme technické know-how s porozumením pre biznis našich klientov."
      />

      <dl className="mt-12 grid grid-cols-3 border-y border-line lg:mt-16">
        {facts.map((fact, index) => (
          <div
            key={fact.label}
            className={cn(
              "flex min-w-0 flex-col-reverse justify-end py-8 lg:py-10",
              index > 0 && "border-l border-line pl-4 sm:pl-8 lg:pl-12"
            )}
          >
            <dt className="mt-3 max-w-[10rem] text-[13px] leading-5 text-ink-2 sm:text-[15px]">{fact.label}</dt>
            <dd className="tabular font-display text-[32px] leading-none tracking-[-0.02em] text-ink min-[375px]:text-[40px] sm:text-[64px] lg:text-[80px]">
              {fact.figure}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        <p className="section-eyebrow lg:col-span-3 lg:self-start lg:pt-3">Naša misia</p>
        <div className="lg:col-span-9">
          <p className="max-w-[56rem] font-display text-[32px] leading-[1.15] tracking-[-0.01em] text-ink sm:text-[40px] lg:text-[48px]">
            {sk(
              "Z nápadov našich klientov robíme digitálne riešenia, ktoré prinášajú skutočnú hodnotu ich biznisu aj používateľom"
            )}
          </p>

          <ul className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-16 lg:gap-y-10">
            {values.map((value) => (
              <li key={value.title} className="border-t border-line pt-6">
                <h3 className="text-xl font-medium tracking-[-0.01em] text-ink">{value.title}</h3>
                <p className="mt-3 max-w-[25rem] text-[15px] leading-[1.7] text-ink-2">{sk(value.description)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default CompanyInfo;
