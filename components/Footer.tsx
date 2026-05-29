import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70 mt-8 rounded-t-[34px]">
      <div className="wrap py-13 pt-13 flex justify-between flex-wrap gap-8" style={{ paddingTop: 52, paddingBottom: 38 }}>
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-bold">
            <span className="relative w-[30px] h-[30px] rounded-lg bg-forest">
              <span className="absolute inset-2 rounded-full border-2 border-brass-light" />
            </span>
            <span className="font-serif text-xl text-paper">
              Clear<b className="text-brass-light">Points</b>
            </span>
          </Link>
          <p className="max-w-[30ch] mt-4 text-[14.5px]">
            Turn the points you already have into the front of the plane.
          </p>
        </div>
        <div className="flex gap-16 flex-wrap">
          <div>
            <h5 className="text-paper text-[13px] tracking-[0.08em] uppercase mb-3.5 font-bold">Product</h5>
            <Link href="/search" className="block py-1 text-[14.5px] hover:text-brass-light transition">Search</Link>
            <Link href="/explorer" className="block py-1 text-[14.5px] hover:text-brass-light transition">Top Deals</Link>
            <Link href="/points101" className="block py-1 text-[14.5px] hover:text-brass-light transition">Points 101</Link>
          </div>
          <div>
            <h5 className="text-paper text-[13px] tracking-[0.08em] uppercase mb-3.5 font-bold">Legal</h5>
            <span className="block py-1 text-[14.5px]">Privacy</span>
            <span className="block py-1 text-[14.5px]">Terms</span>
          </div>
        </div>
      </div>
      <div className="max-w-[1180px] mx-auto px-7 border-t border-white/10 text-[12.5px] text-paper/45 py-[18px] leading-relaxed">
        Prototype. Award availability shown is illustrative sample data, not live inventory. Point values are estimates for demonstration. ClearPoints surfaces deals and does not provide financial advice. We do not sell user data.
      </div>
    </footer>
  );
}
