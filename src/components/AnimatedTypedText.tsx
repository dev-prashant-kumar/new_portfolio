"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface AnimatedTypedTextProps {
  text: string;
  className?: string;
  delay?: number;
  loop?: boolean;
}

const PAUSE_BEFORE_LOOP_MS = 2000;

export function AnimatedTypedText({
  text,
  className = "",
  delay = 0,
  loop = false,
}: AnimatedTypedTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) {
      if (loop) {
        const restart = setTimeout(() => setDisplayed(""), PAUSE_BEFORE_LOOP_MS);
        return () => clearTimeout(restart);
      }
      return;
    }
    const t = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, 40);
    return () => clearTimeout(t);
  }, [started, displayed, text, loop]);

  return (
    <motion.p
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.3 }}
    >
      {displayed}
      {displayed.length < text.length && (
        <span className="animate-pulse">|</span>
      )}
    </motion.p>
  );
}
