"use client";

import {
  Search,
  MapPin,
  Building2,
  Send,
  FolderOpen,
  CalendarDays,
  Bot,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Flag,
} from "lucide-react";

import { motion } from "framer-motion";

import styles from "./workstyles.module.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Find the right Ausbildung opportunities in Germany with intelligent search and personalized recommendations.",
    className: "discover",
  },
  {
    number: "02",
    title: "Organize",
    description:
      "Keep your companies, applications, documents and important deadlines organized in one place.",
    className: "organize",
  },
  {
    number: "03",
    title: "Achieve",
    description:
      "Prepare stronger applications and move forward with your personal AI career assistant.",
    className: "achieve",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

function DiscoverPreview() {
  return (
    <div className={styles.searchPreview}>
      <div className={styles.previewTop}>
        <div className={styles.previewIcon}>
          <Search size={17} />
        </div>
        <div>
          <span className={styles.previewLabel}>Smart Search</span>
          <span className={styles.previewSubLabel}>Find your opportunity</span>
        </div>
        <span className={styles.previewDots}>•••</span>
      </div>

      <div className={styles.searchInput}>
        <Search size={15} />
        <span>Software Developer</span>
      </div>

      <div className={styles.searchMeta}>
        <span>
          <MapPin size={13} />
          Germany
        </span>
        <span className={styles.matchBadge}>94% Match</span>
      </div>

      <div className={styles.companyResult}>
        <div className={styles.companyLogo}>
          <Building2 size={18} />
        </div>
        <div className={styles.companyInfo}>
          <strong>Tech Solutions GmbH</strong>
          <span>Fachinformatiker · 2027</span>
        </div>
        <ArrowUpRight size={16} />
      </div>
    </div>
  );
}

function OrganizePreview() {
  return (
    <div className={styles.organizePreview}>
      <div className={styles.organizeHeader}>
        <span>Application Overview</span>
        <CalendarDays size={17} />
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statBox}>
          <Building2 size={17} />
          <strong>12</strong>
          <span>Companies</span>
        </div>

        <div className={styles.statBox}>
          <Send size={17} />
          <strong>05</strong>
          <span>Applications</span>
        </div>
      </div>

      <div className={styles.documentRow}>
        <div className={styles.documentIcon}>
          <FolderOpen size={17} />
        </div>

        <div className={styles.documentInfo}>
          <strong>My Documents</strong>
          <span>CV, Certificates, Letters</span>
        </div>

        <CheckCircle2 size={17} className={styles.documentCheck} />
      </div>
    </div>
  );
}

function AchievePreview() {
  return (
    <div className={styles.aiPreview}>
      <div className={styles.aiHeader}>
        <div className={styles.aiAvatar}>
          <Bot size={20} />
        </div>

        <div className={styles.aiInfo}>
          <strong>AI Career Assistant</strong>
          <span>
            <span className={styles.onlineDot} />
            Online · Ready to help
          </span>
        </div>

        <Sparkles size={18} />
      </div>

      <div className={styles.aiMessage}>
        Your application is looking good! Let&apos;s prepare for your next
        interview.
      </div>

      <div className={styles.aiSuggestion}>
        <Sparkles size={14} />
        <span>Prepare for interview</span>
        <ArrowUpRight size={14} />
      </div>
    </div>
  );
}

export default function HowItWorksSection() {
  return (
    <section className={styles.section} id='how-it-works'>
      <div className={styles.container}>
        {/* Section Heading */}
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.eyebrow}>
            <Sparkles size={14} />
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>
            From your first search
            <br />
            to your <span>new beginning.</span>
          </h2>

          <p>
            Everything you need to navigate your Ausbildung journey in Germany,
            all in one place.
          </p>
        </motion.div>

        {/* Journey */}
        <motion.div
          className={styles.journey}
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* SVG Journey Path */}
          <svg
            className={styles.journeyPath}
            viewBox='0 0 1100 850'
            fill='none'
            preserveAspectRatio='none'
            aria-hidden='true'
          >
            <path
              d='M 175 160 C 440 160, 540 245, 690 330 S 920 435, 820 530 C 740 620, 520 625, 340 735'
              stroke='#D9CBAA'
              strokeWidth='2.5'
              strokeDasharray='7 10'
              strokeLinecap='round'
            />

            <circle cx='175' cy='160' r='7' fill='#E6C46C' />
            <circle cx='690' cy='330' r='7' fill='#E6C46C' />
            <circle cx='340' cy='735' r='7' fill='#E6C46C' />
          </svg>

          {/* Step 01 */}
          <motion.article
            variants={cardVariants}
            className={`${styles.stepCard} ${styles.discoverCard}`}
          >
            <div className={styles.cardTop}>
              <span className={styles.stepNumber}>01</span>
              <span className={styles.stepTag}>START YOUR JOURNEY</span>
            </div>

            <div className={styles.cardContent}>
              <div className={styles.cardTitleRow}>
                <h3>Discover</h3>
                <div className={styles.mainIcon}>
                  <Search size={23} />
                </div>
              </div>

              <p>{steps[0].description}</p>

              <DiscoverPreview />
            </div>

            <span className={styles.cardWatermark}>D</span>
          </motion.article>

          {/* Step 02 */}
          <motion.article
            variants={cardVariants}
            className={`${styles.stepCard} ${styles.organizeCard}`}
          >
            <div className={styles.cardTop}>
              <span className={styles.stepNumber}>02</span>
              <span className={styles.stepTag}>STAY ORGANIZED</span>
            </div>

            <div className={styles.cardContent}>
              <div className={styles.cardTitleRow}>
                <h3>Organize</h3>
                <div className={styles.mainIcon}>
                  <FolderOpen size={23} />
                </div>
              </div>

              <p>{steps[1].description}</p>

              <OrganizePreview />
            </div>

            <span className={styles.cardWatermark}>O</span>
          </motion.article>

          {/* Step 03 */}
          <motion.article
            variants={cardVariants}
            className={`${styles.stepCard} ${styles.achieveCard}`}
          >
            <div className={styles.cardTop}>
              <span className={styles.stepNumber}>03</span>
              <span className={styles.stepTag}>YOUR NEXT CHAPTER</span>
            </div>

            <div className={styles.cardContent}>
              <div className={styles.cardTitleRow}>
                <h3>Achieve</h3>
                <div className={styles.mainIcon}>
                  <Sparkles size={23} />
                </div>
              </div>

              <p>{steps[2].description}</p>

              <AchievePreview />
            </div>

            <span className={styles.cardWatermark}>A</span>
          </motion.article>
        </motion.div>

        {/* Final Destination */}
        <motion.div
          className={styles.destination}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.destinationIcon}>
            <Flag size={22} />
          </div>

          <div>
            <span>THE DESTINATION</span>
            <h3>Your Future Starts Here.</h3>
          </div>

          <div className={styles.destinationDecoration}>
            <Sparkles size={20} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
