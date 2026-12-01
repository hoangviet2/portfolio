"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import HeroBoard from "./HeroBoard";

const greetings = ["Hello", "Xin chào", "Hola", "Bonjour", "Hallo", "Ciao", "こんにちは", "안녕하세요", "你好", "Olá", "नमस्ते"];

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

export default function HeroSection() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % greetings.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 md:min-h-[100svh] grid md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] gap-14 md:gap-16 items-center">
      <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
        <motion.p variants={rise} className="h-7 text-lg text-muted" aria-hidden>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {greetings[i]}
            </motion.span>
          </AnimatePresence>
        </motion.p>

        <motion.h1
          variants={rise}
          className="mt-3 text-[56px] md:text-[88px] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
        >
          Viet Hoang
        </motion.h1>

        <motion.p variants={rise} className="mt-6 max-w-xl text-lg md:text-xl leading-8 text-muted">
          I study Computer Science and Systems at the University of Washington and build AI products, from
          multi-agent advising tools to agent systems on AWS. I also compete in ICPC, and I play a lot of chess.
        </motion.p>

        <motion.div variants={rise} className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="h-12 px-5 inline-flex items-center rounded-[10px] bg-accent text-on-accent font-medium transition-[opacity,transform] hover:opacity-90 active:scale-[0.98]"
          >
            See my projects
          </a>
          <a
            href="/resume.pdf"
            className="h-12 px-5 inline-flex items-center rounded-[10px] border border-line bg-surface text-ink font-medium transition-colors hover:bg-raised"
          >
            Download résumé
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease }}
      >
        <HeroBoard />
      </motion.div>
    </section>
  );
}
