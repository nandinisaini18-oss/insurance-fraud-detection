import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ClaimForm, { type ClaimData } from "@/components/ClaimForm";
import PredictionResult, { type PredictionResultData } from "@/components/PredictionResult";
import LoadingAnimation from "@/components/LoadingAnimation";

const PredictPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResultData | null>(null);

  const generateMockResult = (data: ClaimData): PredictionResultData => {
    let score = 20;
    const indicators: string[] = [];

    const totalClaim = data.injury_claim + data.property_claim + data.vehicle_claim;
    if (totalClaim > 40000) { score += 25; indicators.push(`Extremely high total claim amount ($${totalClaim.toLocaleString()})`); }
    if (data.number_of_vehicles_involved > 2) { score += 15; indicators.push(`Multiple vehicles involved (${data.number_of_vehicles_involved})`); }
    if (data.incident_severity === "Total Loss" || data.incident_severity === "Major Damage") { score += 10; indicators.push("Severe incident damage reported"); }
    if (data.police_report_available !== "YES") { score += 15; indicators.push("Missing or unavailable police report"); }
    if (data.witnesses === 0) { score += 10; indicators.push("No witnesses present at scene"); }
    if (data.months_as_customer < 6) { score += 10; indicators.push("New customer (less than 6 months)"); }
    if (data.authorities_contacted === "None") { score += 5; indicators.push("No authorities were contacted"); }
    if (data.property_damage === "YES" && data.property_claim > 20000) { score += 5; indicators.push("High property claim with damage reported"); }

    score = Math.min(score, 98);
    if (indicators.length === 0) indicators.push("No significant fraud indicators detected");

    return {
      prediction: score >= 50 ? "Fraud" : "Legitimate",
      probability: score,
      indicators,
    };
  };

  const handleSubmit = async (data: ClaimData) => {
    // setIsLoading(true);
    // setResult(null);

    // try {
    //   const response = await fetch("/predict", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(data),
    //     signal: AbortSignal.timeout(5000),
    //   });
    //   if (response.ok) {
    //     const apiResult = await response.json();
    //     setResult({
    //       prediction: apiResult.prediction === 1 ? "Fraud" : "Legitimate",
    //       probability: Math.round((apiResult.probability || 0.5) * 100),
    //       indicators: apiResult.indicators || ["Prediction from ML model"],
    //     });
    //     setIsLoading(false);
    //     return;
    //   }
    // } catch {
    //   // API unavailable, use mock
    // }

    // await new Promise((r) => setTimeout(r, 3500));
    // setResult(generateMockResult(data));
    // setIsLoading(false);

    const token = localStorage.getItem("token"); // ✅ ADD

    const response = await fetch("http://localhost:3000/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // ✅ ADD
      },
      body: JSON.stringify(data),
    });
  };

  return (
    <div className="relative py-12 sm:py-20">
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div className="glow-orb w-[400px] h-[400px] -top-32 -right-32 bg-[hsl(var(--glow-primary))] opacity-[0.05]" />
      <div className="glow-orb w-[300px] h-[300px] bottom-0 -left-32 bg-[hsl(var(--glow-purple))] opacity-[0.04]" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="section-label">Prediction Engine</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">Fraud Detection Analysis</h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Submit claim details below for AI-powered fraud analysis with real-time risk scoring.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ClaimForm onSubmit={handleSubmit} isLoading={isLoading} />
          <div className="lg:sticky lg:top-24 lg:self-start">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <div className="glass-card min-h-[500px] flex items-center justify-center">
                  <LoadingAnimation />
                </div>
              ) : (
                <PredictionResult result={result} />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictPage;
