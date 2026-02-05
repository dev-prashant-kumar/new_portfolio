"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const popHover = {
  scale: 1.08,
  y: -10,
  transition: { type: "spring" as const, stiffness: 400, damping: 10 },
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  as?: "button" | "a";
  type?: "button" | "submit";
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  as = "button",
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { type: "spring" as const, stiffness: 300, damping: 20 };
  const xSpring = useSpring(x, spring);
  const ySpring = useSpring(y, spring);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const maxDist = 40;
    const strength = 0.3;
    const moveX = Math.max(-maxDist, Math.min(maxDist, distanceX * strength));
    const moveY = Math.max(-maxDist, Math.min(maxDist, distanceY * strength));
    x.set(moveX);
    y.set(moveY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const motionProps = {
    ref,
    style: { x: xSpring, y: ySpring },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileHover: popHover,
    className,
  };

  const inner = as === "a" && href ? (
    <a href={href} className="block w-full h-full">
      {children}
    </a>
  ) : (
    <button type={type} onClick={onClick} className="block w-full h-full">
      {children}
    </button>
  );

  return <motion.div {...motionProps}>{inner}</motion.div>;
}
