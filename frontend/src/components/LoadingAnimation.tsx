import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";

const messages = [
  "Analyzing claim patterns...",
  "Running fraud detection model...",
  "Evaluating risk factors...",
  "Generating risk score...",
];

const LoadingAnimation = () => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % messages.length);
    }, 1200);
    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 8, 95));
    }, 200);
    return () => {
      clearInterval(msgInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-24 gap-8"
    >
      {/* Minimalist processing indicator */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Outer ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-primary/20"
        />
        
        {/* Inner fast ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 rounded-full border border-dashed border-primary/40"
        />

        {/* Center core */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-[hsl(var(--glow-purple))]/20 flex items-center justify-center border border-primary/30 backdrop-blur-md shadow-[0_0_30px_rgba(var(--primary),0.2)]"
          >
            <Shield className="w-5 h-5 text-primary" />
          </motion.div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-48">
        <div className="h-1 rounded-full bg-secondary overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, hsl(var(--glow-primary)), hsl(var(--glow-purple)))",
              width: `${progress}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={msgIndex}
          initial={{ opacity: 0, filter: "blur(4px)", y: 5 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(4px)", y: -5 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-xs font-mono text-primary/70 uppercase tracking-widest">
            PROCESS_{msgIndex + 1}
          </span>
          <p className="text-sm text-foreground font-medium tracking-wide">
            {messages[msgIndex]}
          </p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default LoadingAnimation;
