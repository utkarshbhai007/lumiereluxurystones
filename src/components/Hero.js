'use client';
import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Parallax: video moves up slower than scroll
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  // Fade out content as user scrolls
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], ['0%', '-12%']);

  const line1Words = 'Connecting people to'.split(' ');
  const line2 = 'nature.';

  return (
    <section ref={ref} className={styles.hero}>
      {/* Parallax video background */}
      <motion.div className={styles.background} style={{ y: videoY }}>
        <video autoPlay muted loop playsInline className={styles.video}>
          <source src="/images/zucchi/hero_video.mp4" type="video/mp4" />
        </video>
        <div className={styles.overlay} />
        {/* Vignette border */}
        <div className={styles.vignette} />
      </motion.div>

      {/* Content */}
      <motion.div
        className={`container ${styles.content}`}
        style={{ opacity: contentOpacity, y: contentY }}
      >
        {/* Eyebrow */}
        <motion.div
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrowLine} />
          From the centre of the Earth to design
          <span className={styles.eyebrowLine} />
        </motion.div>

        {/* Title line 1 — word by word */}
        <h1 className={styles.title}>
          <span className={styles.line1}>
            {line1Words.map((word, i) => (
              <motion.span
                key={i}
                className={styles.word}
                initial={{ opacity: 0, y: 60, rotateX: 30 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.5 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>

          {/* Gold divider line */}
          <motion.span
            className={styles.goldDivider}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Italic big word */}
          <motion.span
            className={styles.line2}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          >
            {line2}
          </motion.span>
        </h1>

        {/* CTA */}
        <motion.div
          className={styles.ctaRow}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <button className={styles.cta}>
            <span>Discover our collection</span>
            <span className={styles.ctaArrow}>→</span>
          </button>
          <a href="#about" className={styles.ctaSecondary}>Our story</a>
        </motion.div>
      </motion.div>

      {/* Bottom scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollLine} />
      </motion.div>
    </section>
  );
}
