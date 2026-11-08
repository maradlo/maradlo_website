import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FlexorPhone from "./FlexorPhone";
import { buttonVariants } from "./ui/button";
import { flexor } from "../data/apps";
import { sk } from "../lib/utils";

const Splash = () => (
  <section id="home" className="pt-[72px] lg:pt-20">
    <div className="page-shell grid items-center gap-12 py-12 sm:py-16 lg:min-h-[720px] lg:grid-cols-2 lg:gap-12 lg:py-12 xl:gap-20">
      <div className="animate-enter max-w-[36rem]">
        <p className="section-eyebrow mb-8">Webové a mobilné aplikácie na mieru</p>
        <h1 className="text-[48px] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-[72px] lg:text-[64px] xl:text-[76px]">
          <span className="block">Od nápadu</span>
          <span className="block">k vašej</span>
          <span className="block font-display text-[72px] font-normal leading-[1.02] tracking-[-0.02em] text-brand sm:text-[100px] lg:text-[92px] xl:text-[108px]">aplikácii</span>
        </h1>
        <p className="mt-8 max-w-[29rem] text-[17px] leading-[1.65] text-ink-2 sm:text-lg">
          {sk("Navrhneme, vyvinieme a spustíme vašu aplikáciu. Pre startupy aj zavedené firmy, s cenou vopred a podporou aj po spustení.")}
        </p>
        <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
          <a href="#contact" className={buttonVariants({ size: "lg" })}>
            Bezplatná konzultácia
            <ArrowRight size={18} strokeWidth={1.5} />
          </a>
          <a href="#my-apps" className="inline-flex h-12 items-center justify-center gap-2 px-4 text-base font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-brand hover:text-brand">
            Naše aplikácie
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <figure className="hero-stage max-[360px]:-mx-3">
        <FlexorPhone />
        <figcaption className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <div className="flex min-w-0 items-center gap-3">
            <img src={flexor.icon} alt="" width={32} height={32} className="shrink-0 rounded-lg" />
            <div>
              <span className="block text-sm font-medium text-ink">Flexor</span>
              <span className="block text-xs text-ink-2">Naša fitness aplikácia</span>
            </div>
          </div>
          <a href="#my-apps" className="flex h-11 shrink-0 items-center gap-2 text-sm text-ink-2 transition-colors hover:text-brand" aria-label="Pozrieť projekt Flexor">
            <span className="hidden min-[400px]:inline">Pozrieť projekt</span>
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </a>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Splash;
