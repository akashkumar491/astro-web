"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "bg-white/78 shadow-sm backdrop-blur-xl dark:bg-slate-950/68" : "bg-transparent"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <a href="#home" className="flex items-center gap-3 font-serif text-xl font-semibold text-slate-950 dark:text-white">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 bg-gold/15 text-gold">A</span>
          Devansh Astro
        </a>
        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-700 transition hover:text-gold dark:text-slate-200">
              {item}
            </a>
          ))}
          <a href="#book" className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-slate-950 shadow-glow transition hover:translate-y-[-1px]">
            Book Consultation
          </a>
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-300/50 bg-white/70 text-slate-900 dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg dark:border-white/10 dark:bg-slate-950 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-3">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10">
                {item}
              </a>
            ))}
            <a href="#book" onClick={() => setOpen(false)} className="rounded-full bg-gold px-5 py-3 text-center text-sm font-bold text-slate-950">
              Book Consultation
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
