
import { generateCreativeBrief } from "../utils/api";

export default function Step4Review({ formData, prevStep, setAiOutput, loading, setLoading }) {
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const output = await generateCreativeBrief(formData);
      setAiOutput(output);
    } catch (err) {
      alert("Failed to generate creative brief.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
        <h2 className="font-semibold mb-2">Review Your Inputs</h2>
        <pre className="whitespace-pre-wrap text-sm">
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>
      <div className="flex gap-4">
        <button
          onClick={prevStep}
          className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          Previous
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition ml-auto"
          disabled={loading}
        >
          {loading ? "Generating..." : "Submit to AI"}
        </button>
      </div>
    </div>
  );
}