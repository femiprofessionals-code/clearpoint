"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppState } from "@/context/AppState";

const links = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
  { href: "/explorer", label: "Top Deals" },
  { href: "/points101", label: "Points 101" },
];

export default function Nav() {
  const path = usePathname();
  const { tier, setTier } = useAppState();

  return (
    <header className="sticky top-0 z-[60] backdrop-blur-md bg-paper/80 border-b border-ink/[0.07]">
      <div className="wrap flex items-center gap-8 h-[72px]">
        <Link href="/" className="flex items-center gap-2.5 font-bold shrink-0">
          <span className="relative w-[30px] h-[30px] rounded-lg bg-forest">
            <span className="absolute inset-2 rounded-full border-2 border-brass-light" />
          </span>
          <span className="font-serif text-xl tracking-[-0.02em]">
            Clear<b className="text-forest">Points</b>
          </span>
        </Link>

        <nav className="hidden md:flex gap-1.5">
          {links.map((l) => {
            const active = path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3.5 py-2.5 rounded-[9px] text-[15px] font-medium transition ${
                  active ? "text-forest bg-white shadow-soft" : "text-muted hover:text-ink hover:bg-ink/5"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3.5">
          <div className="flex bg-ink/[0.06] rounded-[10px] p-[3px] text-[13px] font-semibold" title="Demo toggle: switch plan to see the gate">
            <button
              onClick={() => setTier("free")}
              className={`px-3 py-1.5 rounded-lg transition ${tier === "free" ? "bg-white text-forest shadow-soft" : "text-muted"}`}
            >
              Free
            </button>
            <button
              onClick={() => setTier("premium")}
              className={`px-3 py-1.5 rounded-lg transition ${tier === "premium" ? "bg-white text-brass shadow-soft" : "text-muted"}`}
            >
              Premium
            </button>
          </div>
          <button className="btn btn-ghost hidden sm:inline-flex">Sign in</button>
        </div>
      </div>
    </header>
  );
}
