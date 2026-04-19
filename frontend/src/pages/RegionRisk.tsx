import {regionRiskMap} from "../utils/regionRisk"

export default function RegionRisk() {
  const regions = Object.keys(regionRiskMap);
  const total = regions.length;
  const high = regions.filter(r => regionRiskMap[r] === "High").length;
  const medium = regions.filter(r => regionRiskMap[r] === "Medium").length;
  const low = regions.filter(r => regionRiskMap[r] === "Low").length;

  return (
        <div className="min-h-screen px-6 py-10">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Region Risk Analysis
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-red-500/10 text-red-400 text-center">
            High Risk: {high}
          </div>
          <div className="p-4 rounded-xl bg-yellow-500/10 text-yellow-400 text-center">
            Medium Risk: {medium}
          </div>
          <div className="p-4 rounded-xl bg-green-500/10 text-green-400 text-center">
            Low Risk: {low}
          </div>
          <div className="p-4 rounded-xl bg-blue-500/10 text-blue-400 text-center">
            Total: {total}
          </div>
    </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {regions.map((region) => {
          const risk = regionRiskMap[region];

          return (
            <div
              key={region}
              className="p-5 rounded-2xl border transition-all duration-300
              bg-white dark:bg-[hsl(230,15%,12%)]
              border-gray-200 dark:border-white/10
              shadow-md hover:shadow-xl hover:scale-[1.02]
              hover:shadow-[0_0_20px_rgba(0,0,0,0.3)]
              dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                {region}
              </h2>

              <p className="mt-3 text-gray-600 dark:text-gray-300">
                Risk Level:
                <span
                  className={`ml-2 font-bold ${
                    risk === "High"
                      ? "text-red-500"
                      : risk === "Medium"
                      ? "text-yellow-400"
                      : "text-green-400"
                  }`}
                >
                  {risk}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}