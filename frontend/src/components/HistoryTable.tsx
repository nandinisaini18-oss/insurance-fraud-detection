import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface HistoryEntry {
  id: string;
  incidentType: string;
  claimAmount: string;
  prediction: "Fraud" | "Legitimate";
  riskScore: number;
  date: string;
}

const mockHistory: HistoryEntry[] = [
  { id: "CLM-2847", incidentType: "Multi-vehicle Collision", claimAmount: "$45,200", prediction: "Fraud", riskScore: 87, date: "Mar 7, 2026" },
  { id: "CLM-2846", incidentType: "Single Vehicle Collision", claimAmount: "$12,500", prediction: "Legitimate", riskScore: 15, date: "Mar 7, 2026" },
  { id: "CLM-2845", incidentType: "Vehicle Theft", claimAmount: "$68,900", prediction: "Fraud", riskScore: 92, date: "Mar 6, 2026" },
  { id: "CLM-2844", incidentType: "Parked Car", claimAmount: "$3,200", prediction: "Legitimate", riskScore: 8, date: "Mar 6, 2026" },
  { id: "CLM-2843", incidentType: "Multi-vehicle Collision", claimAmount: "$31,750", prediction: "Fraud", riskScore: 74, date: "Mar 5, 2026" },
  { id: "CLM-2842", incidentType: "Single Vehicle Collision", claimAmount: "$8,400", prediction: "Legitimate", riskScore: 22, date: "Mar 5, 2026" },
];

const HistoryTable = () => {
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              {["Claim ID", "Date", "Incident Type", "Amount", "Prediction", "Risk Score", ""].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-6 py-4">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockHistory.map((entry, i) => (
              <motion.tr
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 70, damping: 25, delay: i * 0.05 }}
                className="border-b border-border/30 last:border-0 hover:bg-muted/30 transition-colors duration-300 group"
              >
                <td className="px-6 py-4">
                  <span className="text-sm font-semibold text-foreground font-mono">{entry.id}</span>
                </td>
                <td className="px-6 py-4 text-xs text-muted-foreground">{entry.date}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{entry.incidentType}</td>
                <td className="px-6 py-4 text-sm font-semibold text-foreground">{entry.claimAmount}</td>
                <td className="px-6 py-4">
                  <span className={`badge-premium ${
                    entry.prediction === "Fraud"
                      ? "bg-danger/10 text-danger border border-danger/20"
                      : "bg-success/10 text-success border border-success/20"
                  }`}>
                    {entry.prediction}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-20 h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${entry.riskScore}%`,
                          background: entry.riskScore < 40
                            ? "hsl(var(--success))"
                            : entry.riskScore < 70
                            ? "hsl(var(--warning))"
                            : "hsl(var(--danger))",
                        }}
                      />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground w-8">{entry.riskScore}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryTable;
