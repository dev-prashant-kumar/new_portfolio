"use client";

import { motion } from "framer-motion";
import { FileDown } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const popHover = {
  scale: 1.08,
  y: -10,
  transition: { type: "spring" as const, stiffness: 400, damping: 10 },
};

const bio =
  "I am Prashant Kumar, a final year engineering student at Gurukul Kangri Deemed to be University with a Diploma in Computer Science Engineering and a strong foundation in web development and software engineering. I have experience building responsive and scalable web applications using modern technologies and best practices. I enjoy solving real-world problems through clean, efficient code and continuously improving my skills by working on practical projects. I am actively seeking opportunities to learn, grow, and contribute to impactful development teams.";

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold gradient-text mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>
        <motion.div
          className="glass-card rounded-3xl p-8 sm:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={popHover}
          style={{
            boxShadow:
              "0 0 40px -10px rgba(59, 130, 246, 0.3), 0 0 80px -20px rgba(99, 102, 241, 0.2)",
          }}
        >
          <p className="text-blue-900/80 text-lg leading-relaxed mb-8">{bio}</p>
          <MagneticButton
            as="a"
            href="images/Prashant-Kumar-resume.pdf"
            className="inline-flex items-center gap-2 glass-card rounded-full px-6 py-3 font-semibold text-blue-900 cursor-pointer"
          >
            <FileDown size={18} />
            Download Resume
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
