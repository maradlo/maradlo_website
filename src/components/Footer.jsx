import React from "react";
import { ArrowUp } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "Webové aplikácie", href: "#why-us" },
  { label: "Mobilné aplikácie", href: "#why-us" },
  { label: "API integrácie", href: "#why-us" },
  { label: "Naše aplikácie", href: "#my-apps" },
];

const linkClass = "inline-flex min-h-11 items-center text-[15px] leading-6 text-night-ink-2 transition-colors hover:text-night-ink";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night text-night-ink">
      <div className="page-shell">
        <div className="grid gap-10 border-t border-night-line pt-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <div className="sm:col-span-2 lg:col-span-6">
            <a href="#top" aria-label="Maradlo — späť hore" className="inline-flex min-h-11 items-center">
              <Logo size={32} />
            </a>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-night-ink-2">
              Vyvíjame webové a mobilné aplikácie na mieru, od prvého návrhu až po podporu po spustení
            </p>
            <p className="mt-4 text-sm text-night-ink-3">5+ rokov skúseností · 20+ úspešných projektov</p>
          </div>

          <nav aria-label="Služby" className="lg:col-span-3">
            <h2 className="text-sm font-normal text-night-ink-3">Služby</h2>
            <ul className="mt-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 lg:col-span-3">
            <h2 className="text-sm font-normal text-night-ink-3">Kontakt</h2>
            <ul className="mt-2">
              <li>
                <a href="mailto:marek.zacik@maradlo.sk" className={`${linkClass} max-w-full [overflow-wrap:anywhere]`}>
                  marek.zacik@maradlo.sk
                </a>
              </li>
              <li>
                <a href="tel:+421904237003" className={`${linkClass} tabular`}>
                  +421 904 237 003
                </a>
              </li>
              <li className="mt-2 text-[15px] leading-6 text-night-ink-3">Po–Pi 9:00–17:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-night-line py-6 text-sm leading-6 text-night-ink-3 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p>© {year} Maradlo s.r.o. Všetky práva vyhradené.</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 self-start transition-colors hover:text-night-ink sm:self-auto">
            <ArrowUp size={18} strokeWidth={1.5} aria-hidden="true" />
            Späť hore
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
