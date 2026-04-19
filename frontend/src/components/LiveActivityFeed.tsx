import { motion } from "framer-motion";
import { Activity, ShieldCheck, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

const mockActivities = [
  { id: 1, action: "Claim #8492 analyzed", status: "legitimate", time: "Just now" },
  { id: 2, action: "High risk pattern detected", status: "fraud", time: "2m ago" },
  { id: 3, action: "Claim #8491 processed", status: "legitimate", time: "5m ago" },
  { id: 4, action: "Suspicious vehicle history", status: "fraud", time: "12m ago" },
  { id: 5, action: "Claim #8490 validated", status: "legitimate", time: "15m ago" },
];

const LiveActivityFeed = () => {
  const [activities, setActivities] = useState(mockActivities);

  // Simulate incoming live data
  useEffect(() => {
    const interval = setInterval(() => {
      setActivities((prev) => {
        const newActivity = {
          id: Date.now(),
          action: `Claim #${Math.floor(1000 + Math.random() * 9000)} analyzed`,
          status: Math.random() > 0.8 ? "fraud" : "legitimate",
          time: "Just now",
        };
        return [newActivity, ...prev].slice(0, 5);
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 mt-8 mb-24">
      <div className="flex items-center gap-2 mb-6">
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
        </div>
        <h3 className="text-sm font-semibold tracking-wide text-foreground uppercase">Live System Activity</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {activities.map((activity, i) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: i === 0 ? 0 : i * 0.1,
              type: "spring",
              bounce: 0.4
            }}
            layout
            className="glass-card p-4 relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-3">
              <div className={`p-2 rounded-lg bg-background/50 border ${activity.status === 'fraud' ? 'border-danger/30 text-danger' : 'border-success/30 text-success'}`}>
                {activity.status === 'fraud' ? <AlertTriangle className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              </div>
              <span className="text-[10px] text-muted-foreground font-medium">{activity.time}</span>
            </div>
            <p className="text-xs font-medium text-foreground leading-tight">{activity.action}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LiveActivityFeed;
