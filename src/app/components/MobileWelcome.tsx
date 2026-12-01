"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface MobileWelcomeProps {
  onComplete: () => void;
}

const welcomeText = "Welcome to my portfolio";
const typingSpeed = 90; // ms per character
const pauseAfterComplete = 1000;

// Typing welcome shown once, on a phone's first visit.
export default function MobileWelcome({ onComplete }: MobileWelcomeProps) {
  const [text, setText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const typing = text.length > 0 && text.length < welcomeText.length;

  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    if (text.length < welcomeText.length) {
      id = setTimeout(() => setText(welcomeText.slice(0, text.length + 1)), typingSpeed);
    } else if (!isComplete) {
      id = setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 400);
      }, pauseAfterComplete);
    }
    return () => clearTimeout(id);
  }, [text, isComplete, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isComplete ? 0 : 1 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-page md:hidden px-8"
    >
      {/* Orb that "speaks" while the text types */}
      <div className="relative w-20 h-20 mb-10 grid place-items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-accent/25"
            style={{ inset: -(i + 1) * 8 }}
            animate={typing ? { scale: [1, 1.08, 1], opacity: [0.4, 0.8, 0.4] } : { scale: 1, opacity: 0.4 }}
            transition={{ duration: 1 + i * 0.2, repeat: typing ? Infinity : 0, delay: i * 0.1 }}
          />
        ))}
        <motion.span
          className="w-20 h-20 rounded-full bg-accent grid place-items-center"
          animate={typing ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={{ duration: 0.8, repeat: typing ? Infinity : 0 }}
        >
          <motion.span
            className="w-7 h-7 rounded-full bg-on-accent"
            animate={typing ? { scale: [0.8, 1, 0.8] } : { scale: 0.8 }}
            transition={{ duration: 0.6, repeat: typing ? Infinity : 0 }}
          />
        </motion.span>
      </div>

      <p className="text-2xl font-medium text-ink text-center" aria-live="polite">
        {text}
        <span className="inline-block w-0.5 h-6 ml-1 align-[-4px] bg-accent animate-[blink_1s_steps(1)_infinite]" />
      </p>
      <AnimatePresence>
        {text.length === welcomeText.length && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-2 text-muted"
          >
            Viet Hoang
          </motion.p>
        )}
      </AnimatePresence>

      <style>{`@keyframes blink { 50% { opacity: 0 } }`}</style>
    </motion.div>
  );
}
