import { getProvider } from "@/lib/award-data";
import SearchClient from "@/components/SearchClient";

export default async function SearchPage() {
  const deals = await getProvider().searchBulk({});
  return (
    <div className="wrap py-[74px]">
      <span className="kicker">Free for everyone</span>
      <h2 className="sec-h mt-3">Search award flights.</h2>
      <p className="sec-lead">
        Any route, any cabin, up to a year out. Every result shows the points, the taxes,
        your transfer path, and step-by-step booking instructions.
      </p>
      <SearchClient deals={deals} />
    </div>
  );
}
