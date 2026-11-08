import React from "react";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { cn, sk } from "../lib/utils";

const EMAIL = "marek.zacik@maradlo.sk";
const PHONE = "+421 904 237 003";
const PHONE_HREF = "tel:+421904237003";

const channels = [
  { label: "E-mail", note: "Odpovieme do 24 hodín", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "Telefón", note: "Po–Pi 9:00–17:00", value: PHONE, href: PHONE_HREF },
];

const details = [
  { label: "Stretnutie", value: "Po dohode" },
  { label: "Pracovný čas", value: "Po–Pi 9:00–17:00", note: "Urgentné veci riešime aj mimo pracovného času" },
];

const promises = ["Bezplatná konzultácia a analýza", "Transparentná cenová ponuka", "Žiadne skryté poplatky"];

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="section-space bg-night text-night-ink">
    <div className="page-shell">
      <p className="section-eyebrow text-night-ink-2">Kontakt</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
        <h2
          id="contact-title"
          className="text-[clamp(3rem,6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.04em] lg:col-span-7"
        >
          Začnime <span className="block font-display tracking-[-0.02em]">spoluprácu</span>
        </h2>
        <p className="max-w-sm text-lg leading-[1.65] text-night-ink-2 lg:col-span-5 lg:pb-2">
          {sk("Máte nápad na projekt alebo potrebujete konzultáciu? Ozvite sa, prvá konzultácia je zadarmo.")}
        </p>
      </div>

      <div className="mt-12 grid gap-12 border-t border-night-line pt-8 lg:mt-16 lg:grid-cols-12 lg:gap-16 lg:pt-12">
        <div className="min-w-0 lg:col-span-7">
          <ul className="divide-y divide-night-line">
            {channels.map((channel) => (
              <li key={channel.label} className="pb-8 pt-8 first:pt-0">
                <p className="text-[15px] leading-6 text-night-ink-3">
                  <span className="text-night-ink-2">{channel.label}</span> · {channel.note}
                </p>
                <a
                  href={channel.href}
                  className="tabular mt-2 inline-flex min-h-12 max-w-full items-center text-[clamp(1.5rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.025em] text-night-ink underline decoration-night-ink/25 decoration-1 underline-offset-8 transition-colors hover:text-white hover:decoration-night-ink [overflow-wrap:anywhere]"
                >
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
          <dl className="grid gap-8 border-t border-night-line pt-8 sm:grid-cols-2">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-[15px] text-night-ink-3">{detail.label}</dt>
                <dd className="mt-2 text-base text-night-ink">{detail.value}</dd>
                {detail.note && <dd className="mt-2 max-w-64 text-[15px] leading-6 text-night-ink-2">{sk(detail.note)}</dd>}
              </div>
            ))}
          </dl>
        </div>

        <div className="border-t border-night-line pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <h3 className="text-2xl font-normal leading-tight tracking-[-0.02em]">Ponuka do 24 hodín</h3>
          <p className="mt-4 text-[17px] leading-[1.65] text-night-ink-2">
            {sk(
              "Popíšte nám váš projekt a do 24 hodín vám pošleme detailnú ponuku s cenovou kalkuláciou a harmonogramom"
            )}
          </p>
          <ul className="mt-8 space-y-4">
            {promises.map((promise) => (
              <li key={promise} className="flex gap-3 text-base leading-6 text-night-ink">
                <Check size={18} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0 text-night-ink-3" />
                {sk(promise)}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={`mailto:${EMAIL}`}
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "border-night-ink bg-night-ink text-night hover:border-white hover:bg-white"
              )}
            >
              Napísať e-mail
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={PHONE_HREF}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "text-night-ink-2 hover:bg-night-raised hover:text-night-ink"
              )}
            >
              <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
              Zavolať
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
