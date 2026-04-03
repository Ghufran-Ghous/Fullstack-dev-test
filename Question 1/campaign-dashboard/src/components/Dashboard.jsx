import KPISection from "./KPISection";
import PerformanceChart from "./PerformanceChart";

export default function Dashboard({ campaigns }) {
  return (
    <div className="space-y-10">
      <KPISection campaigns={campaigns} />
      <PerformanceChart campaigns={campaigns} />
    </div>
  );
}