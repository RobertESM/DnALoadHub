import { useState } from "react";
import { PeriodSelector } from "../period-selector";
import { Card } from "@/components/ui/card";

export default function PeriodSelectorExample() {
  const [monthly, setMonthly] = useState("2024-11");
  const [weekly, setWeekly] = useState("2024-W47");
  const [annual, setAnnual] = useState("2024");
  const [daily, setDaily] = useState("2024-11-18");

  return (
    <div className="p-8 space-y-8">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Monthly Period</h3>
        <PeriodSelector frequency="monthly" value={monthly} onChange={setMonthly} />
        <p className="text-sm text-muted-foreground mt-2">Selected: {monthly}</p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Weekly Period</h3>
        <PeriodSelector frequency="weekly" value={weekly} onChange={setWeekly} />
        <p className="text-sm text-muted-foreground mt-2">Selected: {weekly}</p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Annual Period</h3>
        <PeriodSelector frequency="annual" value={annual} onChange={setAnnual} />
        <p className="text-sm text-muted-foreground mt-2">Selected: {annual}</p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Daily Period</h3>
        <PeriodSelector frequency="daily" value={daily} onChange={setDaily} />
        <p className="text-sm text-muted-foreground mt-2">Selected: {daily}</p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">On Demand</h3>
        <PeriodSelector frequency="on_demand" value="" onChange={() => {}} />
      </Card>
    </div>
  );
}
