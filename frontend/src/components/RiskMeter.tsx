import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface RiskMeterProps {
  score: number;
}

const RiskMeter = ({ score }: RiskMeterProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  const spring = useSpring(0, {
    stiffness: 45,
    damping: 20,
    mass: 1,
  });

  useEffect(() => {
    spring.set(score);
    return spring.onChange((latest) => {
      setAnimatedScore(Math.round(latest));
    });
  }, [score, spring]);

  const circumference = 2 * Math.PI * 54;
  const arcLength = circumference * 0.75;
  
  const strokeDashoffset = useTransform(spring, (latest) => {
    return arcLength - (latest / 100) * arcLength;
  });

  const getGradientId = () => {
    if (score < 40) return "gradient-success";
    if (score < 70) return "gradient-warning";
    return "gradient-danger";
  };

  return (
    <div className="relative w-48 h-48 mx-auto">
      {/* Glow effect */}
      <div
        className="absolute inset-4 rounded-full blur-2xl opacity-10"
        style={{
          background: score < 40
            ? "hsl(var(--success))"
            : score < 70
            ? "hsl(var(--warning))"
            : "hsl(var(--danger))",
        }}
      />
      <svg className="w-full h-full -rotate-[135deg]" viewBox="0 0 120 120">
        <defs>
          <linearGradient id="gradient-success" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(160, 84%, 39%)" />
            <stop offset="100%" stopColor="hsl(180, 80%, 45%)" />
          </linearGradient>
          <linearGradient id="gradient-warning" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(38, 92%, 50%)" />
            <stop offset="100%" stopColor="hsl(25, 90%, 55%)" />
          </linearGradient>
          <linearGradient id="gradient-danger" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(347, 77%, 50%)" />
            <stop offset="100%" stopColor="hsl(330, 80%, 55%)" />
          </linearGradient>
        </defs>
        {/* Background track */}
        <circle
          cx="60" cy="60" r="54"
          fill="none"
          stroke="hsl(var(--border) / 0.5)"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * 0.25}
          strokeLinecap="round"
        />
        {/* Score arc */}
        <motion.circle
          cx="60" cy="60" r="54"
          fill="none"
          stroke={`url(#${getGradientId()})`}
          strokeWidth="4"
          strokeDasharray={circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold text-foreground tabular-nums">{animatedScore}</span>
        <span className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-widest">Risk Score</span>
      </div>
    </div>
  );
};

export default RiskMeter;
