import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { buttonVariants } from "./ui/button";
import { cn } from "../lib/utils";

const navItems = [
  { id: "company-info", label: "O nás" },
  { id: "my-apps", label: "Aplikácie" },
  { id: "why-us", label: "Služby" },
  { id: "price", label: "Cena" },
];

const observedIds = ["home", ...navItems.map((item) => item.id), "contact"];

// The section that crosses the middle of the viewport is the current one.
function useActiveSection(ids) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuTrigger = useRef(null);
  const active = useActiveSection(observedIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuTrigger.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-line bg-paper transition-colors duration-200",
        scrolled && "bg-surface",
        open && "shadow-float lg:shadow-none"
      )}
    >
      <div className="page-shell flex h-[72px] items-center justify-between lg:h-20">
        <a href="#top" onClick={close} className="-m-1 flex items-center rounded-lg p-1 text-ink" aria-label="Maradlo, späť na začiatok">
          <Logo size={32} />
        </a>

        <nav aria-label="Hlavná navigácia" className="hidden items-center lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "relative mx-1 px-3 py-2 text-sm transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-brand after:transition-opacity",
                active === item.id ? "text-ink after:opacity-100" : "text-ink-2 after:opacity-0 hover:text-ink"
              )}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" className={cn(buttonVariants({ variant: "dark", size: "md" }), "ml-6")}>
            Poďme sa porozprávať
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </nav>

        <button
          ref={menuTrigger}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Zavrieť menu" : "Otvoriť menu"}
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "-mr-2 lg:hidden")}
        >
          {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobilná navigácia" className="animate-menu border-t border-line bg-paper lg:hidden">
          <div className="page-shell pb-6 pt-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={close}
                aria-current={active === item.id ? "location" : undefined}
                className="-mx-3 flex h-12 items-center rounded-lg px-3 text-[17px] text-ink transition-colors hover:bg-raised"
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={close} className={cn(buttonVariants({ size: "lg" }), "mt-4 w-full")}>
              Kontakt
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
