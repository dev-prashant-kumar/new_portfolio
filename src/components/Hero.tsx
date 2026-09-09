"use client";

import { motion } from "framer-motion";
import { ImageWithFallback } from "./ImageWithFallback";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { AnimatedTypedText } from "./AnimatedTypedText";

const popHover = {
  scale: 1.08,
  y: -10,
  transition: { type: "spring" as const, stiffness: 400, damping: 10 },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 relative"
    >
      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Profile picture */}
        <motion.div
          className="relative shrink-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          whileHover={popHover}
        >
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shadow-[0_0_60px_-10px_rgba(59,130,246,0.5),0_0_40px_-15px_rgba(99,102,241,0.4)] border border-blue-200/50 bg-white/30 backdrop-blur-sm">
            <ImageWithFallback
              src="/images/mypic.jpeg"
              alt="Prashant Kumar"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 192px, 224px"
              priority
            />
          </div>
        </motion.div>

        <div className="text-center md:text-left">
          <motion.p
            className="text-blue-700/90 text-lg sm:text-xl mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hello,
          </motion.p>
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            I&apos;m{" "}
            <span className="gradient-text">Prashant</span>
          </motion.h1>
          <div className="relative min-h-[2.5em] mb-10">
            <AnimatedTypedText
              text="Building responsive, high-performance web & mobile experiences."
              className="text-blue-800/80 text-lg sm:text-xl max-w-xl absolute left-0 top-0 w-full"
              delay={0.5}
              loop
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="glass-card rounded-full px-6 py-3 font-semibold text-blue-900 cursor-pointer"
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="rounded-full px-6 py-3 font-semibold bg-gradient-to-r from-blue-500 via-blue-600 to-cyan-500 text-white cursor-pointer"
            >
              Let&apos;s Talk
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        whileHover={popHover}
      >
        <Link
          href="#about"
          className="text-blue-600/80 hover:text-blue-700 transition-colors"
          aria-label="Scroll to about"
        >
          <ChevronDown size={32} />
        </Link>
      </motion.div>
    </section>
  );
}
