"use client";

import { useState } from "react";
import { Deal, Cabin } from "@/lib/award-data/types";
import { rankByValue } from "@/lib/pricing";
import DealCard from "./DealCard";

const filters: { v: Cabin | ""; label: string }[] = [
  { v: "", label: "All" },
  { v: "economy", label: "Economy" },
  { v: "business", label: "Business" },
  { v: "first", label: "First" },
];

export default function ExplorerClient({ deals }: { deals: Deal[] }) {
  const [cabin, setCabin] = useState<Cabin | "">("");
  const list = rankByValue(deals.filter((d) => !cabin || d.cab === cabin));

  return (
    <>
      <div className="flex gap-2.5 flex-wrap mt-[26px] items-center">
        <span className="text-[13px] font-bold text-muted mr-1">Cabin</span>
        {filters.map((f) => (
          <button
            key={f.label}
            onClick={() => setCabin(f.v)}
            className={`chip ${cabin === f.v ? "chip-on" : ""}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-5 mt-[30px]">
        {list.map((d) => (
          <DealCard key={d.id} deal={d} />
        ))}
      </div>
    </>
  );
}
