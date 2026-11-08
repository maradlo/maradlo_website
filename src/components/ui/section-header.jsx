import React from "react";
import { cn, sk } from "../../lib/utils";

// Eyebrow and headline on the left, intro on the right on wide screens.
const SectionHeader = ({ eyebrow, title, intro, className = "" }) => (
  <header className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16", className)}>
    <div className="lg:col-span-7">
      <p className="section-eyebrow mb-6">{eyebrow}</p>
      <h2 className="max-w-[42rem] text-[36px] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px] lg:text-[48px]">
        {sk(title)}
      </h2>
    </div>
    {intro && (
      <p className="max-w-[32rem] text-[17px] leading-[1.65] text-ink-2 lg:col-span-5 lg:pb-1">
        {sk(intro)}
      </p>
    )}
  </header>
);

export default SectionHeader;
