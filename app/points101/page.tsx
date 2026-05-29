import { FreeButton, PremiumButton } from "@/components/PlanButtons";

const steps = [
  { n: "01", h: "We find the deal", p: "We scan award space across 150+ airlines and surface the ones that match your points and your home airports." },
  { n: "02", h: "You transfer points", p: "We tell you exactly which airline and how many points. Log in to your card, click transfer, done. Points land instantly to a few hours." },
  { n: "03", h: "You book and pay taxes", p: "Book directly with the airline using our instructions. Usually under $100 out of pocket in taxes and fees." },
];

export default function Points101() {
  return (
    <div className="wrap py-[74px]">
      <span className="kicker">Points 101</span>
      <h2 className="sec-h mt-3">Your points can buy a $3,000 flight for almost nothing.</h2>
      <p className="sec-lead">
        You probably have thousands of points sitting in a credit card account. Here&rsquo;s the better way to spend them.
      </p>

      <div className="relative overflow-hidden bg-forest-deep text-paper rounded-[26px] p-[46px] mt-[34px] dot-texture">
        <div className="relative z-[2]">
          <h3 className="font-serif text-[26px] font-semibold">Three steps. About five minutes.</h3>
          <div className="grid grid-cols-3 max-[880px]:grid-cols-1 gap-[22px] mt-[34px]">
            {steps.map((s) => (
              <div key={s.n} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="font-serif text-[34px] text-brass-light font-semibold">{s.n}</div>
                <h4 className="text-lg font-semibold mt-2 mb-2">{s.h}</h4>
                <p className="text-paper/70 text-[14.5px]">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14">
        <span className="kicker">Never pay full price again</span>
        <h2 className="sec-h mt-3" style={{ fontSize: "clamp(26px,3.4vw,38px)" }}>
          One booking pays for a year.
        </h2>

        <div className="grid grid-cols-2 max-[880px]:grid-cols-1 gap-[22px] mt-[34px]">
          <div className="panel">
            <div className="text-[13px] font-bold tracking-[0.06em] uppercase text-muted">Basic</div>
            <div className="font-serif text-[46px] font-semibold tracking-[-0.02em] mt-2.5 mb-0.5">Free</div>
            <p className="text-muted mt-2">Search any route yourself, plus economy deal emails matched to your cards.</p>
            <ul className="list-none my-[22px] grid gap-3">
              {["Free search, all cabins, 365 days out", "Economy deal emails", "Step-by-step booking instructions", "1 home airport, 90-day alert window"].map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] items-start">
                  <span className="text-emerald font-bold shrink-0">&#10003;</span> {t}
                </li>
              ))}
            </ul>
            <FreeButton />
          </div>

          <div className="panel border-brass" style={{ boxShadow: "0 0 0 1px #A8792E, 0 30px 70px rgba(12,39,29,.16)" }}>
            <div className="text-[13px] font-bold tracking-[0.06em] uppercase text-brass">Premium</div>
            <div className="font-serif text-[46px] font-semibold tracking-[-0.02em] mt-2.5 mb-0.5">
              $79<small className="text-[17px] text-muted font-medium font-sans"> /year</small>
            </div>
            <p className="text-muted mt-2">Business and first class deals your card portal will never show you.</p>
            <ul className="list-none my-[22px] grid gap-3">
              {["Business & first class lie-flat deals", "Full 365-day booking window", "3 home airports & advanced filters", "Flight Alerts by email and SMS"].map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] items-start">
                  <span className="text-emerald font-bold shrink-0">&#10003;</span> {t}
                </li>
              ))}
            </ul>
            <PremiumButton />
          </div>
        </div>
      </div>
    </div>
  );
}
