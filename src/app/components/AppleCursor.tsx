"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "text";

// Custom cursor: a dot that inverts what's under it, grows over links and flattens over text fields.
// Only for mouse and trackpad users; touch screens and reduced-motion users keep the system cursor.
export default function AppleCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 30, stiffness: 800 });
  const sy = useSpring(y, { damping: 30, stiffness: 800 });

  useEffect(() => {
    setEnabled(
      matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setState(t.closest('a, button, [role="button"], [role="tab"]') ? "hover" : t.closest("input, textarea") ? "text" : "default");
    };
    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    document.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseover", over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      <motion.div
        aria-hidden
        className="fixed left-0 top-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <motion.div
          className="w-4 h-4 bg-white"
          animate={{
            scale: state === "hover" ? 2.5 : 1,
            scaleX: state === "text" ? 0.15 : 1,
            scaleY: state === "text" ? 1.5 : 1,
            borderRadius: state === "text" ? "2px" : "50%",
          }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </>
  );
}
