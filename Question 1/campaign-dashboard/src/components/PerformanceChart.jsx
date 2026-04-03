import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function PerformanceChart({ campaigns }) {
  const [range, setRange] = useState(30);
  const [custom, setCustom] = useState("");

  const getRange = () => {
    if (range === "custom") return Number(custom) || 10;
    return range;
  };

  const selected = getRange();

  // Slice data based on range
  const filtered = campaigns.slice(-selected);

  // Transform into chart data
  const chartData = filtered.map((c, i) => ({
    day: `Day ${i + 1}`,
    budget: c.budget,
    spend: c.spend,
    impressions: c.impressions,
    clicks: c.clicks,
    conversions: c.conversions
  }));

  // Reusable Chart Component
  const ChartCard = ({ title, dataKey }) => (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow border">
      <h3 className="text-sm font-medium mb-3 text-gray-500">
        {title}
      </h3>

      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <XAxis dataKey="day" hide />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">

      {/* RANGE CONTROLS */}
      <div className="flex gap-3 flex-wrap">
        {[7, 30, 90].map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-3 py-1 rounded ${
              range === r ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {r} Days
          </button>
        ))}

        <button
          onClick={() => setRange("custom")}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          Custom
        </button>

        {range === "custom" && (
          <input
            type="number"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            className="border px-2 py-1 w-20"
          />
        )}
      </div>

      {/* CHART GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <ChartCard title="Budget" dataKey="budget" />
        <ChartCard title="Spend" dataKey="spend" />
        <ChartCard title="Impressions" dataKey="impressions" />
        <ChartCard title="Clicks" dataKey="clicks" />
        <ChartCard title="Conversions" dataKey="conversions" />

      </div>
    </div>
  );
}