"use client";

import { useMemo, useState } from "react";
import { Deal, Cabin } from "@/lib/award-data/types";
import { rankByValue } from "@/lib/pricing";
import { CITY } from "@/lib/reference/cities";
import DealCard from "./DealCard";

export default function SearchClient({ deals }: { deals: Deal[] }) {
  const origins = useMemo(() => Array.from(new Set(deals.map((d) => d.o))).sort(), [deals]);
  const dests = useMemo(() => Array.from(new Set(deals.map((d) => d.d))).sort(), [deals]);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [cabin, setCabin] = useState<Cabin | "">("");
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState<Deal[]>(deals);

  const run = () => {
    setResults(
      deals.filter(
        (d) => (!from || d.o === from) && (!to || d.d === to) && (!cabin || d.cab === cabin)
      )
    );
    setSearched(true);
  };

  return (
    <>
      <div className="bg-card border border-ink/10 rounded-[20px] p-[22px] shadow-soft grid grid-cols-[repeat(4,1fr)_auto] max-[880px]:grid-cols-2 gap-3.5 items-end mt-[30px]">
        <div className="flex flex-col gap-[7px]">
          <label className="field-label">From</label>
          <select className="field-input" value={from} onChange={(e) => setFrom(e.target.value)}>
            <option value="">Any origin</option>
            {origins.map((o) => (
              <option key={o} value={o}>{o} &middot; {CITY[o]}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-[7px]">
          <label className="field-label">To</label>
          <select className="field-input" value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="">Anywhere</option>
            {dests.map((d) => (
              <option key={d} value={d}>{d} &middot; {CITY[d]}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-[7px]">
          <label className="field-label">Cabin</label>
          <select className="field-input" value={cabin} onChange={(e) => setCabin(e.target.value as Cabin | "")}>
            <option value="">Any cabin</option>
            <option value="economy">Economy</option>
            <option value="business">Business</option>
            <option value="first">First</option>
          </select>
        </div>
        <div className="flex flex-col gap-[7px]">
          <label className="field-label">Travelers</label>
          <select className="field-input">
            <option>1</option><option>2</option><option>3</option><option>4</option>
          </select>
        </div>
        <button className="btn btn-solid h-12" onClick={run}>Search</button>
      </div>

      <div className="mt-6 text-muted font-semibold">
        {searched
          ? `${results.length} result${results.length !== 1 ? "s" : ""} found`
          : `${results.length} routes in our sample inventory`}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-5 mt-[14px]">
        {rankByValue(results).map((d) => (
          <DealCard key={d.id} deal={d} />
        ))}
      </div>
    </>
  );
}
