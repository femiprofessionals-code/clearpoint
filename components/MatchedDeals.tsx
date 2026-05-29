"use client";

import { Deal } from "@/lib/award-data/types";
import { cpp, reachablePrograms } from "@/lib/pricing";
import { useAppState } from "@/context/AppState";
import DealCard from "./DealCard";

export default function MatchedDeals({ deals }: { deals: Deal[] }) {
  const { programs, airports } = useAppState();

  const ranked = deals.slice().sort((a, b) => {
    const aScore = (airports.includes(a.o) ? 1 : 0) + (reachablePrograms(programs, a.air).length ? 1 : 0);
    const bScore = (airports.includes(b.o) ? 1 : 0) + (reachablePrograms(programs, b.air).length ? 1 : 0);
    if (bScore !== aScore) return bScore - aScore;
    return cpp(b) - cpp(a);
  });

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-5 mt-[30px]">
      {ranked.slice(0, 6).map((d) => (
        <DealCard key={d.id} deal={d} />
      ))}
    </div>
  );
}
