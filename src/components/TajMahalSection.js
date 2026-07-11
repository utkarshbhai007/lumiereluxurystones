'use client';
import { motion } from 'framer-motion';
import styles from './TajMahalSection.module.css';

export default function TajMahalSection() {
  return (
    <section className={styles.tajSection}>
      <div className={styles.background} />
      <div className={styles.overlay} />

      {/* Floating stat badges */}
      <motion.div
        className={styles.badge}
        style={{ top: '22%', left: '8%' }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className={styles.badgeValue}>100%</span>
        <span className={styles.badgeLabel}>Natural</span>
      </motion.div>

      <motion.div
        className={styles.badge}
        style={{ bottom: '28%', left: '5%' }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className={styles.badgeValue}>∞</span>
        <span className={styles.badgeLabel}>Timeless</span>
      </motion.div>

      {/* Main glass card */}
      <motion.div
        className={styles.glassCard}
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          Taj Mahal Original
        </div>

        <h2>The world's most<br /><em>coveted</em> quartzite</h2>

        <p>
          A real quartzite unique in the world — Taj Mahal presents a warm white background
          that harmonises with any project, from intimate residences to iconic commercial spaces.
        </p>

        {/* Gold stats row */}
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>30+</span>
            <span className={styles.statLbl}>Years heritage</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>60+</span>
            <span className={styles.statLbl}>Countries</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>100%</span>
            <span className={styles.statLbl}>Natural</span>
          </div>
        </div>

        <a href="#" className={styles.link}>
          Discover the secret →
        </a>
      </motion.div>
    </section>
  );
}
