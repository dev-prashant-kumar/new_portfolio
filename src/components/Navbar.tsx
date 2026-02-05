"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const popHover = {
  scale: 1.08,
  y: -10,
  transition: { type: "spring" as const, stiffness: 400, damping: 10 },
};

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-6 left-2/3 -translate-x-1/2 z-50 w-12/13 max-w-2xl px-4"
    >
      <div className="glass-card rounded-full py-2.5 px-6 flex items-center justify-between">
        {/* <motion.div whileHover={popHover} className="hidden sm:block">
          <Link href="#hero" className="font-bold text-lg gradient-text">
            PK
          </Link>
        </motion.div> */}
        <ul className="hidden sm:flex items-center gap-12">
          {navLinks.map((link) => (
            <li key={link.href}>
              <motion.div whileHover={popHover}>
                <Link
                  href={link.href}
                  className="text-blue-900/80 hover:text-blue-900 font-medium text-sm transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            </li>
          ))}
        </ul>
        <motion.button
          type="button"
          aria-label="Toggle menu"
          className="sm:hidden p-2 text-blue-900/80"
          onClick={() => setOpen(!open)}
          whileHover={popHover}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </div>
      {open && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="sm:hidden mt-2 glass-card rounded-2xl py-4 px-4 flex flex-col gap-2"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <motion.div whileHover={popHover}>
                <Link
                  href={link.href}
                  className="block py-2 text-blue-900/80 font-medium"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.nav>
  );
}
