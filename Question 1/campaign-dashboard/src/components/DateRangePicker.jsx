export default function DateRangePicker({ range, setRange }) {
  const options = [
    { label: "7D", value: 7 },
    { label: "30D", value: 30 },
    { label: "90D", value: 90 },
    { label: "Custom", value: "custom" }
  ];

  return (
    <div className="flex gap-3 mb-6">
      {options.map((opt) => (
        <button
          key={opt.label}
          onClick={() => setRange(opt.value)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            range === opt.value
              ? "bg-blue-600 text-white shadow"
              : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
