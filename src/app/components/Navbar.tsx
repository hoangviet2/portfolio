"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import DarkModeToggle from "./DarkModeToggle";
import MobileWelcome from "./MobileWelcome";

// Absolute paths so the links also work from /chess/ and /projects/
const navLinks = [
  { name: "Projects", href: "/projects/" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Chess", href: "/chess/" },
  { name: "About", href: "/#about" },
  { name: "Education", href: "/#education" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showMobileWelcome, setShowMobileWelcome] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const siriAudioRef = useRef<HTMLAudioElement>(null);
  const [siriActive, setSiriActive] = useState(false);
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    setIsMounted(true);
    setPathname(window.location.pathname);

    // The typing welcome plays once, on the first visit from a phone
    const isMobile = window.innerWidth < 768;
    const hasSeenWelcome = localStorage.getItem("hasSeenMobileWelcome");
    if (isMobile && !hasSeenWelcome) {
      setShowMobileWelcome(true);
      localStorage.setItem("hasSeenMobileWelcome", "true");
    } else {
      setShowNavbar(true);
    }
  }, []);

  const handleWelcomeComplete = () => {
    setShowMobileWelcome(false);
    setTimeout(() => setShowNavbar(true), 200);
  };

  const toggleMenu = async () => {
    if (menuOpen) return setMenuOpen(false);
    setSiriActive(true);
    try {
      await siriAudioRef.current?.play();
    } catch {
      // autoplay blocked, open the menu without sound
    }
    setTimeout(() => {
      setMenuOpen(true);
      setSiriActive(false);
    }, 1500);
  };

  if (!isMounted || (showMobileWelcome && !showNavbar)) {
    return <>{showMobileWelcome && <MobileWelcome onComplete={handleWelcomeComplete} />}</>;
  }

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      {showMobileWelcome && <MobileWelcome onComplete={handleWelcomeComplete} />}

      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: showNavbar ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page/85 backdrop-blur-md"
      >
        <nav className="max-w-6xl mx-auto h-16 px-6 md:px-8 flex items-center justify-between gap-6" aria-label="Main">
          <Link href="/" className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
            Viet Hoang
          </Link>

          <ul className="hidden md:flex items-center gap-1 ml-auto">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`h-9 px-3 inline-flex items-center rounded-lg text-[15px] transition-colors hover:bg-raised hover:text-ink ${
                    isActive(link.href) ? "text-ink font-medium" : "text-muted"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <DarkModeToggle />

            {/* Siri-style orb opens the menu on phones */}
            <button
              className="md:hidden w-11 h-11 grid place-items-center"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <motion.span
                animate={siriActive ? { scale: [1, 1.25, 1.1, 1.18, 1], rotate: [0, 180, 360] } : { scale: 1, rotate: 0 }}
                transition={{ duration: siriActive ? 1.5 : 0.2, ease: "easeInOut" }}
                className="relative w-9 h-9 rounded-full grid place-items-center overflow-hidden"
                style={{
                  background: siriActive
                    ? "conic-gradient(from 0deg, #4b2e83, #c5b4e3, #6a4fa3, #c5b4e3, #4b2e83)"
                    : "var(--accent)",
                }}
              >
                {siriActive &&
                  Array.from({ length: 8 }, (_, i) => (
                    <motion.span
                      key={i}
                      className="absolute left-1/2 top-1/2 w-1 h-1 rounded-full bg-white"
                      animate={{
                        x: [0, Math.cos((i * Math.PI) / 4) * 16],
                        y: [0, Math.sin((i * Math.PI) / 4) * 16],
                        opacity: [0, 1, 0],
                      }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1, ease: "easeOut" }}
                    />
                  ))}
                {[0, 1].map((i) => (
                  <motion.span
                    key={i}
                    className="absolute rounded-full border border-white/40"
                    style={{ width: 14 + i * 10, height: 14 + i * 10 }}
                    animate={siriActive ? { scale: [1, 1.4, 1.1], opacity: [0.7, 0.2, 0.5] } : { scale: 1, opacity: 0.35 }}
                    transition={{ duration: 1.5, repeat: siriActive ? Infinity : 0, delay: i * 0.2 }}
                  />
                ))}
                <motion.span
                  className="w-2.5 h-2.5 rounded-full bg-white"
                  animate={siriActive ? { scale: [1, 1.8, 1.2, 1.5, 1] } : { scale: menuOpen ? 0.6 : 1 }}
                  transition={{ duration: siriActive ? 1.5 : 0.2 }}
                />
              </motion.span>
              <audio ref={siriAudioRef} src="/siri-activate.mp3" preload="auto" />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease }}
              className="md:hidden border-t border-line bg-surface"
            >
              <ul className="px-4 py-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`h-11 px-2 flex items-center rounded-lg text-[17px] transition-colors hover:bg-raised ${
                        isActive(link.href) ? "text-accent font-medium" : "text-ink"
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
