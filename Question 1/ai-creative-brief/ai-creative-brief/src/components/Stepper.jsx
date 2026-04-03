export default function Stepper({ step }) {
  const steps = ["Client", "Objective", "Creative", "Review"];
  return (
    <div className="flex justify-between items-center mb-6">
      {steps.map((label, index) => (
        <div key={index} className="flex-1 text-center">
          <div
            className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center ${
              step === index + 1
                ? "bg-blue-600 text-white"
                : step > index + 1
                ? "bg-green-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
            }`}
          >
            {index + 1}
          </div>
          <p className="mt-2 text-sm">{label}</p>
        </div>
      ))}
    </div>
  );
}