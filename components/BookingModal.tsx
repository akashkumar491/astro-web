"use client";

import { CheckCircle2, Send, X } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

export function BookingModal() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOpen(false);
    setToast(true);
    window.setTimeout(() => setToast(false), 3200);
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-slate-950 shadow-glow transition hover:translate-y-[-2px]">
        <Send size={17} />
        Book Consultation
      </button>
      {open ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/72 px-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <div className="w-full max-w-lg rounded-lg border border-white/10 bg-white p-6 shadow-2xl dark:bg-slate-950">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="booking-title" className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">Book a private consultation</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Share your details and the team will confirm the best slot.</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close booking modal" className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 dark:border-white/10">
                <X size={18} />
              </button>
            </div>
            <form className="mt-6 grid gap-4" onSubmit={submit}>
              <input required aria-label="Name" placeholder="Name" className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-white/5" />
              <input required type="email" aria-label="Email" placeholder="Email" className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-white/5" />
              <select aria-label="Consultation type" className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-slate-900">
                <option>Birth Chart Analysis</option>
                <option>Career Guidance</option>
                <option>Marriage Compatibility</option>
                <option>Business Astrology</option>
              </select>
              <button type="submit" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white dark:bg-gold dark:text-slate-950">Request Booking</button>
            </form>
          </div>
        </div>
      ) : null}
      {toast ? (
        <div role="status" className="fixed bottom-5 right-5 z-[80] flex items-center gap-3 rounded-lg border border-emerald-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-card dark:border-emerald-400/30 dark:bg-slate-950 dark:text-white">
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          Consultation request captured.
        </div>
      ) : null}
    </>
  );
}
