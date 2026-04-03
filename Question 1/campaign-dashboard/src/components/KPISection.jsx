export default function KPISection({ campaigns }) {
  const totals = campaigns.reduce(
    (acc, c) => {
      acc.impressions += c.impressions;
      acc.clicks += c.clicks;
      acc.conversions += c.conversions;
      acc.spend += c.spend;
      return acc;
    },
    { impressions: 0, clicks: 0, conversions: 0, spend: 0 }
  );

  const ctr = ((totals.clicks / totals.impressions) * 100).toFixed(2);

  const cards = [
    { label: "Impressions", value: totals.impressions.toLocaleString() },
    { label: "Clicks", value: totals.clicks.toLocaleString() },
    { label: "CTR", value: `${ctr}%` },
    { label: "Conversions", value: totals.conversions },
    { label: "Spend", value: `$${totals.spend}` }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow border"
        >
          <p className="text-gray-500 text-sm">{c.label}</p>
          <h2 className="text-2xl font-semibold mt-2">{c.value}</h2>
        </div>
      ))}
    </div>
  );
}