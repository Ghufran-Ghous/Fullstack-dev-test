
export default function Step3Creative({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      creative: { ...formData.creative, [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="space-y-4">
      <input
        name="tone"
        placeholder="Tone of Voice"
        value={formData.creative.tone}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="imagery"
        placeholder="Imagery Style"
        value={formData.creative.imagery}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="colors"
        placeholder="Color Direction"
        value={formData.creative.colors}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="dos"
        placeholder="Do's"
        value={formData.creative.dos}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="donts"
        placeholder="Don'ts"
        value={formData.creative.donts}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
    </div>
  );
}