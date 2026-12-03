import { motion } from "framer-motion";
import type { ReactNode } from "react";

import styles from "../how-it-works.module.css";

interface StepCardProps {
  number: string;
  label: string;
  title: string;
  description: string;
  children: ReactNode;
  index: number;
}

export default function StepCard({
  number,
  label,
  title,
  description,
  children,
  index,
}: StepCardProps) {
  return (
    <motion.article
      className={styles.stepCard}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.15,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.25 },
      }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.stepNumber}>{number}</span>
        <span className={styles.stepLabel}>{label}</span>
      </div>

      <div className={styles.cardContent}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className={styles.previewWrapper}>{children}</div>
    </motion.article>
  );
}
