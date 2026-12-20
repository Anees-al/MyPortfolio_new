"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, Code2, Layers3, Smartphone } from "lucide-react";
import styles from "./whatido.module.css";

const focusAreas = [
  {
    number: "01",
    icon: Code2,
    title: "Web development",
    description:
      "Responsive React interfaces built with clarity, performance, and accessibility in mind.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    icon: Layers3,
    title: "Full-stack applications",
    description:
      "End-to-end products connecting thoughtful interfaces with APIs and backend logic.",
    technologies: ["JavaScript", "Node.js", "REST APIs", "Databases"],
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Mobile experiences",
    description:
      "Digital experiences designed to feel natural across phones, tablets, and desktop screens.",
    technologies: ["React Native", "Expo", "TypeScript", "Responsive UI"],
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut", delay: index * 0.12 },
  }),
};

export default function WhatIDoCards() {
  const prefersReducedMotion = useReducedMotion();
  const animateCards = !prefersReducedMotion;

  return (
    <div className={styles.grid}>
      {focusAreas.map((area, index) => {
        const Icon = area.icon;

        return (
          <motion.article
            className={styles.card}
            key={area.number}
            custom={index}
            initial={animateCards ? "hidden" : false}
            whileInView={animateCards ? "visible" : undefined}
            viewport={{ once: false, amount: 0.15 }}
            variants={cardVariants}
            whileHover={animateCards ? { y: -4 } : undefined}
          >
            <div className={styles.cardTop}>
              <span className={styles.number}>{area.number}</span>
              <span className={styles.cardIcon}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <ArrowUpRight
                className={styles.cardArrow}
                size={18}
                aria-hidden="true"
              />
            </div>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
            <div className={styles.techStack}>
              <p className={styles.techLabel}>Technologies</p>
              <ul className={styles.techList}>
                {area.technologies.map((technology) => (
                  <li className={styles.techTag} key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
