
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function AIOutput({ aiOutput }) {
  const exportPDF = () => {
    const doc = new jsPDF();
    const input = document.getElementById("ai-output");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      doc.addImage(imgData, "PNG", 10, 10, 190, 0);
      doc.save("creative_brief.pdf");
    });
  };

  return (
    <div id="ai-output" className="space-y-6 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold">AI Creative Brief</h2>

      <div>
        <h3 className="font-semibold">Campaign Title</h3>
        <p>{aiOutput.title}</p>
      </div>

      <div>
        <h3 className="font-semibold">Headline Options</h3>
        <ul className="list-disc pl-6">
          {aiOutput.headlines.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold">Tone of Voice</h3>
        <p>{aiOutput.tone}</p>
      </div>

      <div>
        <h3 className="font-semibold">Recommended Channels</h3>
        <ul className="list-disc pl-6">
          {aiOutput.channels.map((c, i) => (
            <li key={i}>
              {c.channel}: {c.budget}%
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold">Key Visual Direction</h3>
        <p>{aiOutput.visual}</p>
      </div>

      <button
        onClick={exportPDF}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Export as PDF
      </button>
    </div>
  );
}