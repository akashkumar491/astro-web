"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setDark((value) => !value)}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/40 bg-white/70 text-slate-900 shadow-sm backdrop-blur transition hover:border-gold dark:border-white/15 dark:bg-white/10 dark:text-white"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
