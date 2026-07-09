"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQAccordion({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map(([question, answer], index) => (
        <div key={question} className="rounded-lg border border-slate-200 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-950 dark:text-white"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
          >
            <span>{question}</span>
            <ChevronDown className={`h-5 w-5 shrink-0 transition ${open === index ? "rotate-180 text-gold" : ""}`} />
          </button>
          {open === index ? <p className="px-5 pb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">{answer}</p> : null}
        </div>
      ))}
    </div>
  );
}
