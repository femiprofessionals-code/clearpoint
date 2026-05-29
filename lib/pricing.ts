import { Deal, Cabin } from "./award-data/types";
import { TRANSFER_MAP } from "./reference/transfer-map";

// Typical cents-per-point you get redeeming through a bank travel portal.
export const PORTAL_CPP = 1.25;

// Value you are actually getting from this redemption, in cents per point.
export function cpp(deal: Deal): number {
  return (deal.cash / deal.pts) * 100;
}

// How many fewer points than the same cash fare would cost through a portal.
export function savingsVsPortal(deal: Deal): number {
  const portalPts = deal.cash / (PORTAL_CPP / 100);
  const pct = Math.round(((portalPts - deal.pts) / portalPts) * 100);
  return Math.max(0, Math.min(99, pct));
}

// Which of the user's bank programs can transfer to the airline on this deal.
export function reachablePrograms(programs: string[], airlineCode: string): string[] {
  return programs.filter((p) => (TRANSFER_MAP[p] || []).includes(airlineCode));
}

// Free tier sees economy within 90 days. Everything else is Premium-gated.
export function isLocked(tier: "free" | "premium", deal: Deal): boolean {
  return tier === "free" && (deal.cab !== "economy" || deal.days > 90);
}

export function rankByValue(deals: Deal[]): Deal[] {
  return deals.slice().sort((a, b) => cpp(b) - cpp(a));
}

export const fmtUsd = (n: number) => "$" + Math.round(n).toLocaleString();
export const fmtPts = (n: number) => n.toLocaleString();

export const CABIN_LABEL: Record<Cabin, string> = {
  economy: "Economy",
  business: "Business",
  first: "First",
};
