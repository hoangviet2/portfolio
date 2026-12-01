"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";

// Dynamically import client-side components with no SSR
const AppleCursor = dynamic(() => import("./AppleCursor"), {
  ssr: false
});

const ScrollIndicator = dynamic(() => import("./ScrollIndicator"), {
  ssr: false
});

const Navbar = dynamic(() => import("./Navbar"), {
  ssr: false
});

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // reducedMotion="user": framer-motion skips transform/layout animations when the OS asks for less motion
  return (
    <MotionConfig reducedMotion="user">
      {mounted && (
        <>
          <AppleCursor />
          <ScrollIndicator />
          <Navbar />
        </>
      )}
      {children}
    </MotionConfig>
  );
}