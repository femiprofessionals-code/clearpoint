"use client";

import { useState } from "react";
import { Deal } from "@/lib/award-data/types";
import { cpp, savingsVsPortal, reachablePrograms, isLocked, fmtUsd, fmtPts, CABIN_LABEL } from "@/lib/pricing";
import { AIRLINES } from "@/lib/reference/airlines";
import { PROGRAMS } from "@/lib/reference/programs";
import { CITY } from "@/lib/reference/cities";
import { useAppState } from "@/context/AppState";

const cabinTag: Record<string, string> = {
  economy: "bg-ink/[0.07] text-muted",
  business: "bg-emerald-soft text-forest",
  first: "bg-brass/15 text-brass",
};

export default function DealCard({ deal }: { deal: Deal }) {
  const { tier, programs, setTier } = useAppState();
  const [open, setOpen] = useState(false);

  const locked = isLocked(tier, deal);
  const value = cpp(deal).toFixed(1);
  const save = savingsVsPortal(deal);
  const reach = reachablePrograms(programs, deal.air);
  const cabin = CABIN_LABEL[deal.cab];

  return (
    <article className="relative bg-card border border-ink/10 rounded-[18px] overflow-hidden shadow-soft transition hover:-translate-y-[3px] hover:shadow-lg2">
      <span className={`absolute top-4 right-4 text-[11px] font-bold tracking-[0.06em] uppercase px-2.5 py-1 rounded-md ${cabinTag[deal.cab]}`}>
        {cabin}
      </span>

      <div className="p-5 pb-4 border-b border-ink/[0.07]">
        <div className="flex items-center gap-3 font-bold text-xl tracking-[-0.01em]">
          {deal.o} <span className="text-brass">&rarr;</span> {deal.d}
        </div>
        <div className="text-muted text-[13.5px] mt-1">
          {CITY[deal.o]} to {CITY[deal.d]} &middot; {deal.days} days out
        </div>
      </div>

      <div className={`p-5 ${locked ? "blur-[6px] select-none pointer-events-none" : ""}`}>
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-3xl font-bold tracking-[-0.02em]">{fmtPts(deal.pts)}</span>
          <span className="text-muted font-semibold text-sm">points + {fmtUsd(deal.tax)} taxes</span>
        </div>

        <div className="mt-3.5 inline-flex items-center gap-2 bg-emerald-soft text-forest font-bold text-[13.5px] px-3 py-1.5 rounded-[9px]">
          &#9733; {save}% fewer points than your card portal
        </div>

        <div className="flex gap-[18px] mt-3 flex-wrap">
          <div className="text-[13px] text-muted">
            Value<b className="block text-base text-emerald mt-0.5">{value}&cent; / point</b>
          </div>
          <div className="text-[13px] text-muted">
            Cash price<b className="block text-base text-ink mt-0.5">{fmtUsd(deal.cash)}</b>
          </div>
          <div className="text-[13px] text-muted">
            Operated by<b className="block text-sm text-ink mt-0.5">{AIRLINES[deal.air].split(" ")[0]}</b>
          </div>
        </div>

        {reach.length ? (
          <div className="mt-3.5 text-[13.5px] px-3 py-2.5 rounded-[11px] bg-paper border border-ink/[0.07] text-muted">
            <b className="text-ink">Your path:</b> Transfer {fmtPts(deal.pts)} pts from{" "}
            <b className="text-ink">{PROGRAMS[reach[0]]}</b> &rarr; {AIRLINES[deal.air]}.
          </div>
        ) : (
          <div className="mt-3.5 text-[13.5px] px-3 py-2.5 rounded-[11px] bg-[#FBF2E6] border border-brass/25 text-[#7a5a1e]">
            <b>No match yet.</b> Add a program that transfers to {AIRLINES[deal.air]}.
          </div>
        )}
      </div>

      {!locked && (
        <>
          <div className={`steps-wrap bg-paper-2 ${open ? "open px-5 py-4" : "px-5"}`}>
            <ol className="ml-4 grid gap-2.5 list-decimal">
              <li className="text-sm">
                Transfer {fmtPts(deal.pts)} points from {reach.length ? PROGRAMS[reach[0]] : "a transfer partner"} to {AIRLINES[deal.air]}.
              </li>
              <li className="text-sm">
                Search {AIRLINES[deal.air]} for {deal.o} &rarr; {deal.d}, {cabin.toLowerCase()}, around day {deal.days} out.
              </li>
              <li className="text-sm">
                Book directly with the airline and pay ~{fmtUsd(deal.tax)} in taxes and fees.
              </li>
            </ol>
          </div>
          <div className="flex border-t border-ink/[0.07]">
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex-1 py-3.5 font-semibold text-[14.5px] text-forest hover:bg-paper transition"
            >
              {open ? "Hide instructions" : "How to book \u2192"}
            </button>
          </div>
        </>
      )}

      {locked && (
        <div className="absolute inset-x-0 bottom-0 top-[58px] flex flex-col items-center justify-center gap-3 text-center px-6 bg-gradient-to-b from-white/30 via-white/90 to-white">
          <div className="w-[42px] h-[42px] rounded-xl bg-brass text-white grid place-items-center text-xl">&#9733;</div>
          <h4 className="text-base font-bold">Premium deal</h4>
          <p className="text-[13.5px] text-muted max-w-[24ch]">
            {deal.cab !== "economy" ? "Business & first class" : "Deals beyond 90 days"} unlock with Premium.
          </p>
          <button className="btn btn-brass !py-2.5 !px-4" onClick={() => setTier("premium")}>
            Unlock &mdash; 7-day trial
          </button>
        </div>
      )}
    </article>
  );
}
