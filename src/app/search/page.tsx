import { SearchExplorer } from "@/components/search-explorer";
import { getTours } from "@/lib/tours";

export default async function SearchPage() {
  const result = await getTours()
    .then((destinations) => ({ destinations, loadError: false }))
    .catch(() => ({ destinations: [], loadError: true }));

  return (
    <SearchExplorer
      destinations={result.destinations}
      loadError={result.loadError}
    />
  );
}
