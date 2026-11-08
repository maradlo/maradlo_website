import React from "react";
import { BicepsFlexed, ChevronRight, Dumbbell, PersonStanding, Play, Sun } from "lucide-react";
import { cn } from "../lib/utils";

// The home screen of Flexor (light mode), rebuilt from its App Store screenshots.
const days = [
  { letter: "u", day: 24 },
  { letter: "s", day: 25 },
  { letter: "š", day: 26 },
  { letter: "p", day: 27 },
  { letter: "s", day: 28 },
  { letter: "n", day: 1 },
  { letter: "p", day: 2 },
];

const workouts = [
  { icon: Dumbbell, name: "Full Body Beginner Workout", count: "6 cvikov", date: "30. januára" },
  { icon: BicepsFlexed, name: "Biceps", count: "3 cviky", date: "30. januára" },
  { icon: Dumbbell, name: "Push", count: "4 cviky", date: "29. januára" },
];

const card = "rounded-[14px] bg-white shadow-[0_1px_3px_rgb(31_27_22/0.06)]";

const StatusBar = () => (
  <div className="flex h-9 items-end justify-between px-5 pb-1 text-flexor-ink">
    <span className="text-[14px] font-semibold">15:16</span>
    <span className="flex items-center gap-[5px]">
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
        <rect x="0" y="7" width="3" height="4" rx="0.8" />
        <rect x="4.5" y="5" width="3" height="6" rx="0.8" />
        <rect x="9" y="2.5" width="3" height="8.5" rx="0.8" />
        <rect x="13.5" y="0" width="3" height="11" rx="0.8" />
      </svg>
      <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M7.5 10.4 5.7 8.5a2.6 2.6 0 0 1 3.6 0Z" fill="currentColor" stroke="none" />
        <path d="M3.6 6.3a5.5 5.5 0 0 1 7.8 0" />
        <path d="M1.2 3.9a8.9 8.9 0 0 1 12.6 0" />
      </svg>
      <svg width="25" height="12" viewBox="0 0 25 12">
        <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" />
        <path d="M23 4.2v3.6a1.9 1.9 0 0 0 0-3.6Z" fill="currentColor" fillOpacity="0.45" />
      </svg>
    </span>
  </div>
);

const FlexorPhone = ({ className = "" }) => (
  <div
    role="img"
    aria-label="Aplikácia Flexor na iPhone: domovská obrazovka s dnešným tréningom a zoznamom tréningov"
    className={cn("relative h-[512px] w-[264px] shrink-0 select-none rounded-[40px] bg-[#1c1b1a] p-2 shadow-phone", className)}
  >
    <div className="pointer-events-none absolute inset-0 rounded-[40px] ring-1 ring-inset ring-white/10" />
    <span className="absolute -left-[2px] top-[112px] h-[28px] w-[3px] rounded-l-[2px] bg-[#2b2a28]" />
    <span className="absolute -left-[2px] top-[160px] h-[52px] w-[3px] rounded-l-[2px] bg-[#2b2a28]" />
    <span className="absolute -left-[2px] top-[222px] h-[52px] w-[3px] rounded-l-[2px] bg-[#2b2a28]" />
    <span className="absolute -right-[2px] top-[184px] h-[80px] w-[3px] rounded-r-[2px] bg-[#2b2a28]" />

    <div className="relative h-full overflow-hidden rounded-[32px] bg-flexor-cream font-sans">
      <div className="absolute left-1/2 top-2 z-10 h-5 w-[72px] -translate-x-1/2 rounded-full bg-black" />
      <StatusBar />

      <div className="px-3 pt-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="flex items-center gap-1 text-[12px] leading-4 text-flexor-muted">
              Dobré popoludnie
              <Sun size={12} strokeWidth={2.2} className="text-[#e3a23a]" />
            </p>
            <p className="mt-1 text-xl font-semibold leading-tight tracking-[-0.02em] text-flexor-ink">
              Janko Hraško
            </p>
          </div>
          <span className="mt-[2px] flex h-[34px] w-[34px] items-center justify-center rounded-full bg-flexor-clay text-[12px] font-semibold text-white ring-[3px] ring-flexor-clay-soft">
            JH
          </span>
        </div>

        <div className={cn(card, "mt-3 grid grid-cols-7 p-1")}>
          {days.map((d, i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col items-center rounded-lg py-1",
                i === 0 ? "bg-flexor-clay text-white" : "text-flexor-ink"
              )}
            >
              <span className={cn("text-[11px] leading-none", i === 0 ? "text-white/80" : "text-flexor-muted")}>
                {d.letter}
              </span>
              <span className="tabular mt-1 text-[14px] font-semibold leading-none">{d.day}</span>
            </div>
          ))}
        </div>

        <p className="mt-3 text-[14px] font-semibold text-flexor-ink">Dnešný tréning</p>
        <div className={cn(card, "mt-2 rounded-[16px] p-3")}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[14px] font-semibold leading-[1.25] text-flexor-ink">
                Full Body Beginner Workout
              </p>
              <p className="mt-1 flex items-center gap-1 text-[12px] text-flexor-muted">
                <PersonStanding size={13} strokeWidth={1.75} />6 cvikov
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-flexor-clay-soft text-flexor-clay">
              <Dumbbell size={20} strokeWidth={1.75} />
            </span>
          </div>
          <div className="mt-3 flex h-9 items-center justify-center gap-2 rounded-lg bg-flexor-clay text-[13px] font-semibold text-white">
            <Play size={11} fill="currentColor" strokeWidth={0} />
            Začať tréning
          </div>
        </div>

        <p className="mt-3 text-[14px] font-semibold text-flexor-ink">Vaše tréningy</p>
        <ul className="mt-2 space-y-1">
          {workouts.map((w) => (
            <li key={w.name} className={cn(card, "flex items-center gap-2 p-2")}>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-flexor-clay-soft text-flexor-clay">
                <w.icon size={17} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold text-flexor-ink">{w.name}</span>
                <span className="mt-[2px] block truncate text-[11px] text-flexor-muted">
                  {w.count} · {w.date}
                </span>
              </span>
              <ChevronRight size={14} className="shrink-0 text-[#bdb6b0]" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default FlexorPhone;
