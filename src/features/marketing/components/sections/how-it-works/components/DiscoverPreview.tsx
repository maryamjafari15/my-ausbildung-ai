import {
    Search,
    MapPin,
    Building2,
    ArrowUpRight,
    Sparkles,
  } from "lucide-react";
  
  import { motion } from "framer-motion";
  import styles from "../how-it-works.module.css";
  
  export default function DiscoverPreview() {
    return (
      <motion.div
        className={styles.discoverPreview}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className={styles.previewHeader}>
          <div className={styles.previewHeading}>
            <div className={styles.previewIcon}>
              <Search size={17} />
            </div>
  
            <div>
              <strong>Smart Search</strong>
              <span>Find your next opportunity</span>
            </div>
          </div>
  
          <Sparkles size={17} className={styles.previewSparkle} />
        </div>
  
        <div className={styles.searchField}>
          <Search size={15} />
          <span>Software Developer</span>
        </div>
  
        <div className={styles.searchFilters}>
          <span>
            <MapPin size={13} />
            Germany
          </span>
  
          <span>2027</span>
        </div>
  
        <div className={styles.resultCard}>
          <div className={styles.companyLogo}>
            <Building2 size={20} />
          </div>
  
          <div className={styles.companyDetails}>
            <strong>Tech Solutions GmbH</strong>
            <span>Fachinformatiker · 2027</span>
          </div>
  
          <ArrowUpRight size={17} />
        </div>
  
        <div className={styles.matchRow}>
          <div>
            <Sparkles size={13} />
            <span>AI Match Score</span>
          </div>
  
          <strong>94%</strong>
        </div>
  
        <div className={styles.progressTrack}>
          <motion.div
            className={styles.progressFill}
            initial={{ width: 0 }}
            whileInView={{ width: "94%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>
      </motion.div>
    );
  }