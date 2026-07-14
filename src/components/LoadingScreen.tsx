import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const words = ["Design", "Create", "Inspire"];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const duration = 2700; // 2700ms as requested

  useEffect(() => {
    let animationFrameId: number;
    let timeoutId: number;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(1, elapsed / duration);
      const currentCount = Math.floor(progress * 100);
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        // When counter reaches 100, trigger onComplete after 400ms delay
        timeoutId = window.setTimeout(() => {
          onComplete();
        }, 400);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [onComplete]);

  // Cycle words every 900ms (900ms * 3 = 2700ms)
  // We can calculate the word index based on the count (0 to 100)
  const wordIndex = Math.min(words.length - 1, Math.floor(count / (100 / words.length)));

  return (
    <div className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden">
      {/* Top Left: "Portfolio" Label */}
      <div className="flex justify-between items-start w-full">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-xs text-muted uppercase tracking-[0.3em] font-body"
        >
          DevFolio
        </motion.div>
        <div className="text-[10px] text-muted/40 font-body uppercase tracking-[0.2em]">
          Edition 2026
        </div>
      </div>

      {/* Center: Rotating Words */}
      <div className="flex justify-center items-center h-40">
        <AnimatePresence mode="wait">
          <motion.div
            key={words[wordIndex]}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 0.8 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary text-center"
          >
            {words[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Row: Counter & Progress Bar */}
      <div className="w-full flex flex-col gap-6">
        <div className="flex justify-end items-end">
          <div className="text-7xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums leading-none tracking-tighter">
            {String(count).padStart(3, "0")}
          </div>
        </div>
        
        {/* Progress Bar Container */}
        <div className="relative w-full h-[3px] bg-stroke/50 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full accent-gradient transition-all duration-75 ease-out rounded-full"
            style={{
              width: `${count}%`,
              boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
            }}
          />
        </div>
      </div>
    </div>
  );
};
