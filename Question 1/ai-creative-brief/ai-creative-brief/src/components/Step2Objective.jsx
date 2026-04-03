


export default function Step2Objective({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      objective: { ...formData.objective, [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="space-y-4">
      <select
        name="type"
        value={formData.objective.type}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      >
        <option value="">Select Objective</option>
        <option value="Awareness">Awareness</option>
        <option value="Consideration">Consideration</option>
        <option value="Conversion">Conversion</option>
      </select>

      <input
        name="audience"
        placeholder="Target Audience"
        value={formData.objective.audience}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="budget"
        placeholder="Budget (USD)"
        type="number"
        value={formData.objective.budget}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
    </div>
  );
}