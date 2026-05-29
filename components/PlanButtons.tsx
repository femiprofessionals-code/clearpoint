"use client";

import { useRouter } from "next/navigation";
import { useAppState } from "@/context/AppState";

export function FreeButton() {
  const { setTier } = useAppState();
  return (
    <button className="btn btn-solid w-full" onClick={() => setTier("free")}>
      Start free
    </button>
  );
}

export function PremiumButton() {
  const { setTier } = useAppState();
  const router = useRouter();
  return (
    <button
      className="btn btn-brass w-full"
      onClick={() => {
        setTier("premium");
        router.push("/explorer");
      }}
    >
      Start 7-day free trial
    </button>
  );
}
