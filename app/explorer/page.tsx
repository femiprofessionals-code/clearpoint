import { getProvider } from "@/lib/award-data";
import ExplorerClient from "@/components/ExplorerClient";

export default async function ExplorerPage() {
  const deals = await getProvider().searchBulk({});
  return (
    <div className="wrap py-[74px]">
      <span className="kicker">Top deals</span>
      <h2 className="sec-h mt-3">The best value, ranked.</h2>
      <p className="sec-lead">
        Sorted by cents-per-point. On the Free plan you&rsquo;ll see economy within 90 days.
        Premium unlocks business, first, and the full 365-day window.
      </p>
      <ExplorerClient deals={deals} />
    </div>
  );
}
