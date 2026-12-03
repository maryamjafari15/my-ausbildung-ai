import { Bot, Sparkles, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { motion } from "framer-motion";
import styles from "../how-it-works.module.css";

export default function AchievePreview() {
  return (
    <div className={styles.aiPreview}>
      <div className={styles.aiHeader}>
        <div className={styles.aiAvatar}>
          <Bot size={21} />
        </div>

        <div className={styles.aiInfo}>
          <strong>AI Career Assistant</strong>

          <span>
            <span className={styles.onlineDot} />
            Online · Ready to help
          </span>
        </div>

        <Sparkles size={18} className={styles.aiSparkle} />
      </div>

      <motion.div
        className={styles.aiMessage}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <span>AI ASSISTANT</span>

        <p>
          Your application is looking good! Let&apos;s prepare for your next
          interview.
        </p>
      </motion.div>

      <div className={styles.aiChecklist}>
        <div>
          <CheckCircle2 size={15} />
          <span>CV reviewed</span>
        </div>

        <div>
          <CheckCircle2 size={15} />
          <span>Interview preparation</span>
        </div>
      </div>

      <motion.div className={styles.aiSuggestion} whileHover={{ x: 5 }}>
        <Sparkles size={15} />
        <span>Prepare for interview</span>
        <ArrowUpRight size={15} />
      </motion.div>
    </div>
  );
}
