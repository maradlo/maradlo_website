import React from "react";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./ui/section-header";
import { buttonVariants } from "./ui/button";
import { cn, sk } from "../lib/utils";

const services = [
  {
    title: "Webové aplikácie",
    description: "Moderné, responzívne webové aplikácie postavené na súčasných technológiách",
    stack: ["React", "Vue", "Tailwind", "shadcn/ui"],
  },
  {
    title: "Mobilné aplikácie",
    description: "Natívne aj multiplatformové mobilné aplikácie pre iOS a Android",
    stack: ["React Native", "Flutter", "Swift", "Kotlin"],
  },
  {
    title: "Backend systémy",
    description: "Škálovateľné backendy s dôrazom na výkon a bezpečnosť",
    stack: ["Node.js", "Python", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Cloud riešenia",
    description: "Nasadenie a správa aplikácií v cloudovej infraštruktúre",
    stack: ["AWS", "Azure", "Google Cloud", "Docker"],
  },
  {
    title: "API integrácie",
    description: "Prepojenie s externými službami a návrh vlastných API",
    stack: ["REST", "GraphQL", "Webhooky", "Mikroslužby"],
  },
  {
    title: "Automatizácia",
    description: "Automatizácia firemných procesov a vývojového workflow",
    stack: ["CI/CD", "Testovanie", "Monitoring"],
  },
];

const steps = [
  { title: "Konzultácia", description: "Analýza požiadaviek a návrh riešenia" },
  { title: "Návrh", description: "Prototyp a technická špecifikácia" },
  { title: "Vývoj", description: "Implementácia s pravidelným reportingom pokroku" },
  { title: "Nasadenie", description: "Testovanie, optimalizácia a spustenie do produkcie" },
];

const WhyUs = () => (
  <section id="why-us" className="section-space border-t border-line">
    <div className="page-shell">
      <SectionHeader
        eyebrow="Služby"
        title="Od návrhu až po údržbu"
        intro="Webové a mobilné aplikácie, backend, cloud aj integrácie. Pracujeme s overenými technológiami a postupmi."
      />

      <ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:mt-16 lg:gap-x-20">
        {services.map((service, index) => (
          <li key={service.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-t border-line py-8 lg:py-10">
            <span className="pt-1 font-mono text-[13px] leading-6 text-brand" aria-hidden="true">0{index + 1}</span>
            <div className="flex flex-col">
              <h3 className="text-[24px] font-medium leading-tight tracking-[-0.02em] text-ink">{service.title}</h3>
              <p className="mt-3 max-w-[26rem] text-[15px] leading-[1.7] text-ink-2">{sk(service.description)}</p>
              <p className="mt-auto pt-6 font-mono text-xs leading-5 text-ink-3">{service.stack.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-16 lg:mt-24">
        <div className="grid gap-3 lg:grid-cols-12 lg:gap-12">
          <h3 className="text-[32px] font-medium leading-tight tracking-[-0.02em] text-ink lg:col-span-5">
            Ako pracujeme
          </h3>
          <p className="max-w-[36rem] text-[17px] leading-[1.65] text-ink-2 lg:col-span-7">
            {sk("Každý projekt prechádza rovnakými štyrmi krokmi, takže viete, čo sa práve deje a čo príde ďalej")}
          </p>
        </div>
        <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-x-12">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-6">
              <span className="font-display text-[40px] leading-none text-brand" aria-hidden="true">0{index + 1}</span>
              <h4 className="mt-6 text-xl font-medium text-ink">{step.title}</h4>
              <p className="mt-3 max-w-[18rem] text-[15px] leading-[1.7] text-ink-2">{sk(step.description)}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-16 flex flex-col gap-8 border-t border-line pt-10 lg:mt-24 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:pt-12">
        <div className="max-w-[40rem]">
          <h3 className="font-display text-[36px] leading-[1.15] tracking-[-0.01em] text-ink sm:text-[40px]">Pripravení začať váš projekt?</h3>
          <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
            {sk("Porozprávajme sa o vašich potrebách. Prvá konzultácia je zadarmo.")}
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

export default WhyUs;
