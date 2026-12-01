"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;
const phases = ["Starting up", "Loading system components", "Initializing portfolio", "Go Huskies"];

// Boot screen shown on a fresh visit to the home page. Always dark, whatever the site theme.
export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const phase = progress > 90 ? 3 : progress > 60 ? 2 : progress > 25 ? 1 : 0;

  useEffect(() => {
    const buttonTimer = setTimeout(() => setShowButton(true), 4000);
    const tick = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 6 + 3;
        if (next >= 100) {
          clearInterval(tick);
          return 100;
        }
        return next;
      });
    }, 200);
    return () => {
      clearTimeout(buttonTimer);
      clearInterval(tick);
    };
  }, []);

  const enter = () => {
    setIsComplete(true);
    setTimeout(onComplete, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#111015] text-[#edecf1]"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative w-[132px] h-[89px] mb-12"
      >
        {/* UW "W": gold block W over a purple shadow layer */}
        <img
          src="/UWlogo.png"
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-contain translate-x-[5px] translate-y-[5px] opacity-90"
          style={{ filter: "brightness(1.6) saturate(1.2)" }}
          draggable={false}
        />
        <img
          src="/UWgolden.png"
          alt="University of Washington W"
          className="absolute inset-0 w-full h-full object-contain"
          draggable={false}
        />
      </motion.div>

      <div className="w-full max-w-xs px-8">
        <div
          className="h-1 rounded-full bg-white/10 overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <motion.div
            className="h-full rounded-full bg-[#b9a5e0] origin-left"
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />
        </div>
        <div className="mt-4 flex justify-between text-sm">
          <AnimatePresence mode="wait">
            <motion.span
              key={phase}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-[#a9a5b4]"
            >
              {phases[phase]}
            </motion.span>
          </AnimatePresence>
          <span className="font-mono text-[#8a8696] tabular-nums">{Math.round(progress)}%</span>
        </div>
      </div>

      <div className="h-24 mt-10 flex items-start">
        <AnimatePresence>
          {showButton && progress >= 100 && (
            <motion.button
              onClick={enter}
              autoFocus
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="h-12 px-6 rounded-[10px] bg-[#edecf1] text-[#111015] font-medium transition-[opacity,transform] hover:opacity-90 active:scale-[0.98] focus-visible:outline-[#b9a5e0]"
            >
              Enter portfolio
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: showButton ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-8 text-sm text-[#8a8696]"
      >
        Bow down to Washington
      </motion.p>

      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-page"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
