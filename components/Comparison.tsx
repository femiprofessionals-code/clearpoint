"use client";

import { useState } from "react";

const fmt = (n: number) => "$" + Math.round(n).toLocaleString();

export default function Comparison() {
  const [pts, setPts] = useState(60000);
  const cash = pts * 0.01;
  const portal = pts * 0.015;
  const transfer = pts * 0.053;
  const max = transfer;

  return (
    <div className="bg-card border border-ink/10 rounded-[22px] shadow-soft p-[34px] mt-9">
      <div className="flex items-center gap-[18px] flex-wrap pb-6 border-b border-ink/[0.07]">
        <label className="font-semibold text-muted">You have</label>
        <span className="font-mono text-[34px] font-bold tracking-[-0.02em]">{pts.toLocaleString()}</span>
        <input
          type="range"
          min={10000}
          max={200000}
          step={5000}
          value={pts}
          onChange={(e) => setPts(+e.target.value)}
          className="flex-1 min-w-[220px] h-[5px] accent-forest"
        />
        <label className="font-semibold text-muted">points</label>
      </div>

      <div className="grid gap-[18px] mt-7">
        <Bar label="Cash back" sub="~1.0¢ per point" pct={(cash / max) * 100} amt={fmt(cash)} fill="bf-cash" />
        <Bar label="Card travel portal" sub="~1.5¢ per point" pct={(portal / max) * 100} amt={fmt(portal)} fill="bf-portal" />
        <Bar
          label="Transfer to airline"
          sub="5¢+ per point — ClearPoints"
          pct={100}
          amt={fmt(transfer)}
          fill="bf-transfer"
          accent
        />
      </div>

      <div className="mt-6 text-[15px] text-muted flex gap-2.5 items-center flex-wrap">
        <span className="bg-emerald-soft text-forest font-bold px-2.5 py-1 rounded-lg text-[13px]">
          {(transfer / cash).toFixed(1)}&times; more value
        </span>
        than redeeming for cash back. That gap is the entire product.
      </div>
    </div>
  );
}

function Bar({
  label,
  sub,
  pct,
  amt,
  fill,
  accent,
}: {
  label: string;
  sub: string;
  pct: number;
  amt: string;
  fill: string;
  accent?: boolean;
}) {
  return (
    <div className="grid grid-cols-[170px_1fr_auto] max-[880px]:grid-cols-[120px_1fr] items-center gap-[18px]">
      <div className={`font-semibold text-[15px] ${accent ? "text-forest" : ""}`}>
        {label}
        <small className="block text-muted-2 font-medium text-[12.5px]">{sub}</small>
      </div>
      <div className="h-[38px] bg-ink/5 rounded-[10px] overflow-hidden">
        <div className={`bar-fill ${fill}`} style={{ width: `${pct}%` }} />
      </div>
      <div className={`font-mono font-bold text-xl min-w-[96px] text-right max-[880px]:col-span-2 max-[880px]:text-left ${accent ? "text-forest" : ""}`}>
        {amt}
      </div>
    </div>
  );
}
