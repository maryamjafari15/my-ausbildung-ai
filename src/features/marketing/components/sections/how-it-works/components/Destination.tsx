import { ArrowRight, Flag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import styles from "../how-it-works.module.css";

export default function Destination() {
  return (
    <motion.div
      className={styles.destination}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className={styles.destinationIcon}>
        <Flag size={23} />
      </div>

      <div className={styles.destinationContent}>
        <span>THE DESTINATION</span>
        <h3>Your Future Starts Here.</h3>
        <p>One journey, endless possibilities.</p>
      </div>

      <div className={styles.destinationDecoration}>
        <Sparkles size={25} />
      </div>
    </motion.div>
  );
}
