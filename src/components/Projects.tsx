"use client";

import { motion } from "framer-motion";
import { ImageWithFallback } from "./ImageWithFallback";
import { ExternalLink } from "lucide-react";

const popHover = {
  scale: 1.08,
  y: -10,
  transition: {
    type: "spring" as const,
    stiffness: 400,
    damping: 10,
  },
};

const projects = [
  {
    title: "Open Healthcare Environment",

    description:
      "An AI environment for simulating doctor-patient scheduling and healthcare resource allocation. Implements typed models, state management, actions, rewards, task evaluation, and environment interactions using the OpenEnv framework.",

    tech: ["Python", "FastAPI", "Pydantic", "OpenEnv", "Docker"],

    size: "large" as const,

    image: "/images/project-1.png",

    glow: "rgba(34, 197, 94, 0.35)",

    link: "YOUR_GITHUB_LINK",
  },

  {
    title: "Lost & Found Management System",

    description:
      "A web-based platform for reporting, searching, and managing lost and found items within a college. Includes item posting, search and filtering, user authentication, and claim management.",

    tech: ["React", "Node.js", "Express", "MongoDB"],

    size: "medium" as const,

    image: "/images/project-2.png",

    // This is the ONLY portrait project
    portrait: true,

    glow: "rgba(59, 130, 246, 0.35)",

    link: "YOUR_GITHUB_LINK",
  },

  {
    title: "Job Intelligence Agent",

    description:
      "An AI-powered job intelligence platform that discovers, analyzes, and matches job opportunities based on user requirements. Uses semantic search and vector-based memory to improve job retrieval and eliminate duplicate listings.",

    tech: ["Next.js", "React", "Qdrant", "Adzuna API", "LLMs"],

    size: "large" as const,

    image: "/images/project-3.png",

    glow: "rgba(168, 85, 247, 0.35)",

    link: "YOUR_GITHUB_LINK",
  },

  {
    title: "E-Commerce Website",

    description:
      "A full-stack MERN e-commerce platform that allows users to browse products, add to cart, and make secure purchases. Includes user authentication, admin panel for managing products, and responsive design for seamless browsing across devices.",

    tech: ["MERN", "MongoDB", "React", "Node.js"],

    size: "large" as const,

    image: "/images/project-4.png",

    glow: "rgba(59, 130, 246, 0.35)",

    link: "https://github.com/dev-prashant-kumar/Ecommerce_web",
  },
];

const container = {
  hidden: {
    opacity: 0,
  },

  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const card = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },

  show: {
    opacity: 1,
    scale: 1,
  },
};

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ================= HEADING ================= */}

        <motion.h2
          className="text-4xl sm:text-5xl font-bold gradient-text mb-16 text-center"
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 0.5,
          }}
        >
          Projects
        </motion.h2>

        {/* ================= PROJECT GRID ================= */}

        <motion.div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-4
            items-start
          "
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            margin: "-80px",
          }}
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={card}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className={`
                glass-card
                rounded-2xl
                overflow-hidden
                flex
                flex-col
                group
                cursor-default
                h-fit
                self-start

                ${
                  project.size === "large"
                    ? "md:col-span-2"
                    : ""
                }

                ${
                  project.size === "medium"
                    ? "md:col-span-1 lg:col-span-1"
                    : ""
                }

                ${
                  project.size === "small"
                    ? "md:col-span-1"
                    : ""
                }
              `}
              style={{
                boxShadow: `
                  0 0 40px -10px ${project.glow},
                  0 0 0 1px rgba(255,255,255,0.5)
                `,
              }}
              whileHover={{
                ...popHover,

                boxShadow: `
                  0 0 60px -10px ${project.glow},
                  0 0 90px -15px rgba(99, 102, 241, 0.25),
                  0 0 0 1px rgba(255,255,255,0.6)
                `,
              }}
            >

              {/* ================= IMAGE ================= */}

              <div className="relative w-full overflow-hidden bg-blue-100/50">

                {/* LARGE PROJECT */}

                {project.size === "large" ? (
                  <div className="aspect-video relative overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">

                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />

                    </div>
                  </div>

                ) : project.portrait ? (

                  /* ================= PORTRAIT PROJECT ================= */

                  <div className="relative w-full overflow-hidden">

                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      width={800}
                      height={1200}
                      className="
                        block
                        w-full
                        h-auto
                        object-contain
                        transition-transform
                        duration-300
                        group-hover:scale-105
                      "
                      sizes="
                        (max-width: 768px) 100vw,
                        (max-width: 1024px) 50vw,
                        25vw
                      "
                    />

                  </div>

                ) : (

                  /* ================= NORMAL MEDIUM PROJECT ================= */

                  <div className="aspect-[4/3] relative overflow-hidden">

                    <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">

                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="
                          (max-width: 768px) 100vw,
                          (max-width: 1024px) 50vw,
                          25vw
                        "
                      />

                    </div>

                  </div>
                )}
              </div>

              {/* ================= CONTENT ================= */}

              <div className="p-6 flex flex-col">

                {/* TITLE */}

                <h3
                  className="
                    text-xl
                    font-bold
                    text-blue-900
                    mb-2
                    group-hover:gradient-text
                    transition-all
                  "
                >
                  {project.title}
                </h3>

                {/* DESCRIPTION */}

                <p
                  className="
                    text-blue-800/70
                    text-sm
                    leading-relaxed
                    mb-4
                  "
                >
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}

                <div className="flex flex-wrap gap-2 mb-4">

                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="
                        text-xs
                        font-medium
                        px-2.5
                        py-1
                        rounded-full
                        bg-white/60
                        text-blue-800
                        border
                        border-blue-200/50
                      "
                    >
                      {t}
                    </span>
                  ))}

                </div>

                {/* PROJECT LINK */}

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-1
                    text-sm
                    font-semibold
                    text-blue-700
                    group-hover:gradient-text
                    transition-all
                  "
                >
                  View project

                  <ExternalLink
                    size={14}
                    className="opacity-70"
                  />
                </a>

              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}