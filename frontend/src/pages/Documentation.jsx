export default function Documentation() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Insurance Fraud Detection System
      </h1>

      <p className="mb-3">
        This system uses AI (GPT-based analysis) to detect fraudulent insurance claims.
      </p>

      <h2 className="text-xl font-semibold mt-4">Features</h2>
      <ul className="list-disc ml-6">
        <li>Fraud score prediction</li>
        <li>Region-based risk analysis</li>
        <li>Prediction history tracking</li>
        <li>Document upload and analysis</li>
      </ul>

      <h2 className="text-xl font-semibold mt-4">Tech Stack</h2>
      <ul className="list-disc ml-6">
        <li>Frontend: React + Tailwind</li>
        <li>Backend: Node.js</li>
        <li>AI: GPT API</li>
      </ul>
    </div>
  );
}