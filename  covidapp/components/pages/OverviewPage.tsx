import { HeroPanel } from "../HeroPanel";
import { SummaryCards } from "../SummaryCards";
import { EntriesTable } from "../EntriesTable";

export function OverviewPage() {
  return (
    <div className="space-y-8">
      <HeroPanel />
      <SummaryCards />
      <EntriesTable />
    </div>
  );
}