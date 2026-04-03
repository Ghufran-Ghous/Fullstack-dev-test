
export default function Step1Client({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      client: { ...formData.client, [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="space-y-4">
      <input
        name="name"
        placeholder="Client Name"
        value={formData.client.name}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="industry"
        placeholder="Industry"
        value={formData.client.industry}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="website"
        placeholder="Website"
        value={formData.client.website}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
      <input
        name="competitors"
        placeholder="Key Competitors"
        value={formData.client.competitors}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800"
      />
    </div>
  );
}