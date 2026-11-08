import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import SectionHeader from "./ui/section-header";
import { buttonVariants } from "./ui/button";
import { flexor, otherApps } from "../data/apps";
import { cn, sk } from "../lib/utils";

const AppleLogo = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const AppIcon = ({ src, size }) => (
  <img
    src={src}
    alt=""
    width={size}
    height={size}
    className="shrink-0 rounded-[22.5%] shadow-[0_0_0_1px_rgb(31_27_22/0.08)]"
    style={{ width: size, height: size }}
  />
);

const ReleaseTag = ({ released, className = "" }) => (
  <span className={cn("font-mono text-xs text-ink-3", className)}>App Store · {released}</span>
);

const MyApps = () => (
  <section id="my-apps" className="section-space border-y border-line bg-raised/40">
    <div className="page-shell">
      <SectionHeader
        eyebrow="Aplikácie"
        title="Aplikácie, ktoré sme vydali v App Store"
        intro="Od fitness po hry. Všetky sme vytvorili sami a vydali pod menom Maradlo."
      />

      <article className="mt-12 grid overflow-hidden rounded-2xl border border-line bg-surface lg:mt-16 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:col-span-5 xl:p-10">
          <div className="flex items-center gap-4">
            <AppIcon src={flexor.icon} size={64} />
            <div>
              <h3 className="text-[28px] font-medium leading-tight tracking-[-0.02em] text-ink">{flexor.name}</h3>
              <p className="text-[15px] text-ink-3">{flexor.subtitle}</p>
            </div>
          </div>
          <p className="mt-6 text-[17px] leading-[1.65] text-ink-2">{sk(flexor.description)}</p>
          <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-1">
            {flexor.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-[15px] leading-6 text-ink-2">
                <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-ink-3" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={flexor.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "dark" })}
            >
              <AppleLogo />
              Stiahnuť v App Store
            </a>
            <a
              href={flexor.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 text-[15px] text-ink-2 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
            >
              {flexor.webLabel}
              <ArrowUpRight size={16} strokeWidth={1.5} className="text-ink-3" />
            </a>
          </div>
          <p className="mt-8 font-mono text-xs text-ink-3 lg:mt-auto lg:pt-8">
            {flexor.category} · App Store · {flexor.released}
          </p>
        </div>

        <div className="flex min-w-0 flex-col justify-center border-t border-line bg-[#eae8e0] p-6 sm:p-8 lg:col-span-7 lg:border-l lg:border-t-0 xl:p-10">
          <div role="region" aria-label="Ukážky aplikácie Flexor" tabIndex={0} className="app-gallery rounded-lg">
            {flexor.screenshots.map((shot, index) => (
              <figure key={shot.src}>
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={400}
                  height={866}
                  loading="lazy"
                  className="aspect-[400/866] w-full rounded-xl bg-surface object-cover shadow-sm"
                />
                <figcaption className="mt-4 text-center text-xs text-ink-2">
                  {["AI tréner", "Mentálne zdravie", "Tréner a klient"][index]}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-2 sm:hidden">Potiahnite a pozrite si ďalšie obrazovky</p>
        </div>
      </article>

      <div className="mt-12 grid gap-8 md:grid-cols-3 lg:mt-16">
        {otherApps.map((app) => (
          <a
            key={app.name}
            href={app.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-w-0 flex-col border-t border-ink/15 pt-6"
          >
            <div className="flex items-center gap-4">
              <AppIcon src={app.icon} size={48} />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-medium text-ink transition-colors group-hover:text-brand">{app.name}</h3>
                <p className="text-sm text-ink-3">{app.subtitle}</p>
              </div>
              <ArrowUpRight size={18} strokeWidth={1.5} className="shrink-0 text-ink-3 transition-colors group-hover:text-brand" />
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-2">{sk(app.description)}</p>
            <div className="mt-auto flex items-center justify-between gap-4 pt-8">
              <ReleaseTag released={app.released} />
              <span className="text-xs text-ink-3">{app.category}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default MyApps;
