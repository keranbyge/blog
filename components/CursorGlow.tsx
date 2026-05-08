"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const update = (event: PointerEvent) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", update);
    return () => window.removeEventListener("pointermove", update);
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-30 hidden h-72 w-72 rounded-full bg-blue-500/10 blur-3xl lg:block"
      animate={{ x: position.x - 144, y: position.y - 144 }}
      transition={{ type: "spring", damping: 30, stiffness: 180, mass: 0.2 }}
    />
  );
}
