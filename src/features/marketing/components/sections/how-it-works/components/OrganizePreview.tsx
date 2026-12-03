import {
  Building2,
  Send,
  FolderOpen,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

import { motion } from "framer-motion";
import styles from "../how-it-works.module.css";

export default function OrganizePreview() {
  return (
    <div className={styles.organizePreview}>
      <div className={styles.organizeHeader}>
        <div>
          <strong>My Workspace</strong>
          <span>Your application overview</span>
        </div>

        <CalendarDays size={18} />
      </div>

      <div className={styles.statsGrid}>
        <motion.div className={styles.statBox} whileHover={{ scale: 1.04 }}>
          <Building2 size={17} />
          <strong>12</strong>
          <span>Companies</span>
        </motion.div>

        <motion.div className={styles.statBox} whileHover={{ scale: 1.04 }}>
          <Send size={17} />
          <strong>05</strong>
          <span>Applications</span>
        </motion.div>
      </div>

      <div className={styles.documentCard}>
        <div className={styles.documentIcon}>
          <FolderOpen size={19} />
        </div>

        <div className={styles.documentDetails}>
          <strong>My Documents</strong>
          <span>CV, Certificates, Letters</span>
        </div>

        <CheckCircle2 size={18} className={styles.documentCheck} />
      </div>

      <div className={styles.deadlineRow}>
        <span className={styles.deadlineDot} />
        <span>Next application deadline</span>
        <strong>Dec 15</strong>
      </div>
    </div>
  );
}
