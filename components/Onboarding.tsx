"use client";

import { useAppState } from "@/context/AppState";
import { PROGRAMS } from "@/lib/reference/programs";
import { TRANSFER_MAP } from "@/lib/reference/transfer-map";
import { CITY, ORIGINS } from "@/lib/reference/cities";

export default function Onboarding() {
  const { programs, toggleProgram, airports, toggleAirport } = useAppState();

  const reach = new Set<string>();
  programs.forEach((p) => (TRANSFER_MAP[p] || []).forEach((a) => reach.add(a)));

  return (
    <div className="grid grid-cols-[1.25fr_0.9fr] max-[880px]:grid-cols-1 gap-[30px] mt-9 items-start">
      <div className="panel">
        <h3 className="text-xl font-semibold tracking-[-0.01em]">Your points programs</h3>
        <p className="text-muted text-[14.5px] mt-1.5 mb-[18px]">Select the transferable currencies you hold.</p>
        <div className="flex flex-wrap gap-2.5">
          {Object.keys(PROGRAMS).map((p) => (
            <button
              key={p}
              onClick={() => toggleProgram(p)}
              className={`chip ${programs.includes(p) ? "chip-on" : ""}`}
            >
              {PROGRAMS[p]}
            </button>
          ))}
        </div>

        <h3 className="text-xl font-semibold tracking-[-0.01em] mt-6">Your home airports</h3>
        <p className="text-muted text-[14.5px] mt-1.5 mb-[18px]">We prioritize departures from these.</p>
        <div className="flex flex-wrap gap-2.5">
          {ORIGINS.map((a) => (
            <button
              key={a}
              onClick={() => toggleAirport(a)}
              className={`chip ${airports.includes(a) ? "chip-air-on" : ""}`}
            >
              {a} &middot; {CITY[a]}
            </button>
          ))}
        </div>
      </div>

      <div className="panel bg-forest-deep text-paper border-transparent relative overflow-hidden dot-texture">
        <div className="relative z-[2]">
          <h3 className="text-xl font-semibold text-paper">Why this matters</h3>
          <p className="text-paper/70 text-[14.5px] mt-1.5 mb-2">
            A deal is only useful if your points can reach the airline operating it.
          </p>
          <div className="font-mono text-[13px] text-brass-light mt-4">YOUR PROGRAMS</div>
          <div className="text-[15px] leading-[1.7] mt-2">
            {programs.length === 0 ? (
              "Select a program to see which airlines you can reach."
            ) : (
              <>
                {programs.map((p) => (
                  <div key={p}>&bull; {PROGRAMS[p]}</div>
                ))}
                <div className="font-mono text-[13px] text-brass-light mt-3.5">
                  CAN BOOK {reach.size} AIRLINE PROGRAMS
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
