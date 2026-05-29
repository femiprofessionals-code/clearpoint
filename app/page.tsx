import Link from "next/link";
import { getProvider } from "@/lib/award-data";
import Comparison from "@/components/Comparison";
import Onboarding from "@/components/Onboarding";
import MatchedDeals from "@/components/MatchedDeals";

export default async function Home() {
  const deals = await getProvider().searchBulk({});

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden hero-bg text-paper rounded-b-[34px]">
        <div className="wrap relative z-[2] pt-[78px] pb-[90px]">
          <div className="[&>*]:fade-up">
            <span className="d1 inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-brass-light border border-brass-light/40 px-3.5 py-[7px] rounded-full">
              <span className="w-[7px] h-[7px] rounded-full bg-brass-light" /> Loved by 100k+ travelers
            </span>
            <h1 className="d2 font-serif text-[clamp(40px,6.5vw,76px)] leading-[1.02] tracking-[-0.025em] font-semibold mt-6 max-w-[14ch]">
              Book a <em className="italic text-brass-light">$4,000</em> flight for 50,000 points.
            </h1>
            <p className="d3 text-[clamp(17px,2vw,21px)] text-paper/80 max-w-[46ch] mt-[22px] mb-[34px]">
              Your credit card points are worth far more than your bank&rsquo;s portal admits. ClearPoints finds business and first class award space and shows you exactly how to book it.
            </p>
            <div className="d4 flex gap-3.5 flex-wrap items-center">
              <Link href="/search" className="btn !bg-brass !text-white hover:!bg-brass-light px-5 py-3" style={{ boxShadow: "0 12px 30px rgba(168,121,46,.35)" }}>
                Search award flights
              </Link>
              <Link href="/points101" className="text-paper/85 font-semibold py-3 border-b border-transparent hover:border-brass-light">
                See how it works &rarr;
              </Link>
            </div>
            <div className="d5 mt-10 text-[14px] text-paper/70">
              Free to search. No card required. We never sell your data.
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-[74px]">
        <div className="wrap">
          <span className="kicker">The same points, three outcomes</span>
          <h2 className="sec-h mt-3">How you use your points changes everything.</h2>
          <p className="sec-lead">
            Drag to see what a points balance is worth as cash back, through your card&rsquo;s travel portal, and transferred to an airline the way we do it.
          </p>
          <Comparison />
        </div>
      </section>

      {/* ONBOARDING + MATCHED DEALS */}
      <section className="py-[74px] bg-paper-2 border-y border-ink/[0.07]">
        <div className="wrap">
          <span className="kicker">Make it yours</span>
          <h2 className="sec-h mt-3">Tell us what you fly with.</h2>
          <p className="sec-lead">
            Pick your home airports and points programs. Every deal below is matched to what you can actually book.
          </p>

          <Onboarding />

          <div className="flex justify-between items-end gap-6 flex-wrap mt-12">
            <div>
              <span className="kicker">Matched to you</span>
              <h2 className="sec-h mt-3" style={{ fontSize: "clamp(24px,3vw,32px)" }}>
                Deals you can book right now
              </h2>
            </div>
            <Link href="/explorer" className="btn btn-ghost border border-ink/10">See all deals &rarr;</Link>
          </div>

          <MatchedDeals deals={deals} />
        </div>
      </section>
    </>
  );
}
