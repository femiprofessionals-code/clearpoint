"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Tier = "free" | "premium";

interface AppState {
  tier: Tier;
  setTier: (t: Tier) => void;
  programs: string[];
  toggleProgram: (p: string) => void;
  airports: string[];
  toggleAirport: (a: string) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [tier, setTier] = useState<Tier>("free");
  const [programs, setPrograms] = useState<string[]>(["AMEX_MR", "CHASE_UR"]);
  const [airports, setAirports] = useState<string[]>(["JFK"]);

  const toggleProgram = (p: string) =>
    setPrograms((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  const toggleAirport = (a: string) =>
    setAirports((cur) => (cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a]));

  return (
    <Ctx.Provider value={{ tier, setTier, programs, toggleProgram, airports, toggleAirport }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppState must be used within AppStateProvider");
  return v;
}
