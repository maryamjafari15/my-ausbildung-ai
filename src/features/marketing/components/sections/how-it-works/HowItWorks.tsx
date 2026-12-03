"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { steps } from "./how-it-works.data";

import StepCard from "./components/StepCard";
import DiscoverPreview from "./components/DiscoverPreview";
import OrganizePreview from "./components/OrganizePreview";
import AchievePreview from "./components/AchievePreview";
import Destination from "./components/Destination";

import styles from "./how-it-works.module.css";

const previews = [
  <DiscoverPreview key='discover' />,
  <OrganizePreview key='organize' />,
  <AchievePreview key='achieve' />,
];

export default function HowItWorks() {
  return (
    <section className={styles.section} id='how-it-works'>
      <div className={styles.container}>
        {/* Heading */}
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.eyebrow}>
            <Sparkles size={14} />
            HOW IT WORKS
          </span>

          <h2>
            Your journey,
            <br />
            <span>made simpler.</span>
          </h2>

          <p>
            Everything you need to turn your Ausbildung goals into reality. From
            discovering opportunities to preparing for your future.
          </p>
        </motion.div>

        {/* Steps */}
        <div className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <StepCard
              key={step.number}
              number={step.number}
              label={step.label}
              title={step.title}
              description={step.description}
              index={index}
            >
              {previews[index]}
            </StepCard>
          ))}
        </div>

        {/* Destination */}
        <Destination />
      </div>
    </section>
  );
}
