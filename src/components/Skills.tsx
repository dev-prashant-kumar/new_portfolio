"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Server, Smartphone } from "lucide-react";

const popHover = {
  scale: 1.08,
  y: -10,
  transition: { type: "spring" as const, stiffness: 400, damping: 10 },
};

const skills = [
  {
    title: "Web Development",
    icon: Code2,
    description:
      "Expert in creating responsive and high-performance websites using HTML, CSS, and JavaScript. Skilled in modern frontend frameworks like React and Next.js to build dynamic and interactive user interfaces. Focused on writing clean, maintainable code and optimizing website performance across all devices.",
    color: "from-blue-500/20 to-cyan-500/20",
    glow: "rgba(59, 130, 246, 0.35)",
  },
  {
    title: "Web Design",
    icon: Palette,
    description:
      "Designing visually engaging and user-centric web interfaces with a strong focus on UX/UI principles. I create responsive, accessible layouts that adapt seamlessly across all devices. Skilled in transforming ideas into intuitive designs that enhance usability and deliver a consistent user experience.",
    color: "from-cyan-500/20 to-blue-500/20",
    glow: "rgba(103, 232, 249, 0.35)",
  },
  {
    title: "Backend",
    icon: Server,
    description:
      "Developing robust server-side applications and RESTful APIs using Node.js and Express.js. Proficient in database management with MongoDB for secure and efficient data handling. Ensures scalable and maintainable backend systems that integrate seamlessly with frontend applications.",
    color: "from-indigo-500/20 to-blue-500/20",
    glow: "rgba(99, 102, 241, 0.35)",
  },
  {
    title: "App Development",
    icon: Smartphone,
    description:
      "Building cross-platform mobile applications using Flutter for Android and iOS with a single codebase. Focused on delivering smooth, responsive, and visually appealing user experiences. Skilled at integrating APIs, managing state efficiently, and optimizing apps for performance and scalability.",
    color: "from-blue-500/20 to-cyan-500/20",
    glow: "rgba(59, 130, 246, 0.35)",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold gradient-text mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Skills
        </motion.h2>
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.title}
              variants={item}
              className="glass-card rounded-2xl p-6 h-full flex flex-col cursor-default"
              style={{
                boxShadow: `0 0 40px -10px ${skill.glow}, 0 0 0 1px rgba(255,255,255,0.5)`,
              }}
              whileHover={{
                ...popHover,
                boxShadow: `0 0 60px -10px ${skill.glow}, 0 0 80px -15px rgba(99, 102, 241, 0.3), 0 0 0 1px rgba(255,255,255,0.6)`,
              }}
            >
              <div
                className={`rounded-xl p-3 w-fit bg-gradient-to-br ${skill.color} mb-4 border border-blue-200/40`}
              >
                <skill.icon className="w-6 h-6 text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                {skill.title}
              </h3>
              <p className="text-blue-800/70 text-sm leading-relaxed flex-1">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
