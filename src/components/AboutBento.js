'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LuxuryReveal from './LuxuryReveal';
import styles from './AboutBento.module.css';

const cardVariants = {
  hidden:  { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }
  }),
};

export default function AboutBento() {
  return (
    <section id="about" className={`section-padding ${styles.bentoSection}`}>
      <div className="container">

        {/* Header */}
        <LuxuryReveal className={styles.bentoHeader}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            Our Legacy
            <span className={styles.eyebrowLine} />
          </div>
          <h2>
            Since 1994, transforming natural stones<br />
            <em>into art</em>
          </h2>
          <p>Bringing luxury and sophistication to the world through nature's masterpieces, each with a unique formation that took millions of years to create.</p>
          <a href="#" className={styles.link}>Learn more →</a>
        </LuxuryReveal>

        {/* Bento Grid */}
        <div className={styles.bentoGrid}>

          {/* Column 1 */}
          <div className={styles.col1}>
            <motion.div
              className={`${styles.card} ${styles.cardLight}`}
              custom={0} variants={cardVariants} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            >
              <div className={styles.cardTextContent}>
                <div>
                  <p className={styles.cardTextBody}>
                    Our pieces span generations, adding sophistication to any space. Silent witnesses to history, always current, always imposing.
                  </p>
                </div>
                <div>
                  <p className={styles.statLabel}>Unique stones</p>
                  <div className={styles.goldAccentLine} />
                </div>
              </div>
            </motion.div>

            <motion.div
              className={`${styles.card} ${styles.cardImage}`}
              custom={1} variants={cardVariants} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            >
              <Image src="/images/zucchi/image_14_Chantilly-1-scaled.png" alt="Chantilly Stone" fill sizes="400px" placeholder="empty" quality={90} style={{ objectFit: 'cover' }} />
              <div className={styles.imageOverlay} />
            </motion.div>
          </div>

          {/* Column 2 */}
          <div className={styles.col2}>
            <motion.div
              className={`${styles.card} ${styles.cardDark}`}
              custom={2} variants={cardVariants} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            >
              <div className={styles.cardTextContent}>
                <div>
                  <h3 className={styles.statValue}>+100</h3>
                  <p className={styles.statLabel}>colour options</p>
                </div>
                <div>
                  <p className={styles.cardTextBody}>
                    A curated selection of quartzite, marble, crystal and granite in over 100 unique colours — each block carefully chosen for sophistication and beauty.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={`${styles.card} ${styles.cardImage}`}
              custom={3} variants={cardVariants} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            >
              <Image src="/images/zucchi/image_8_Pedra-natural-Agatha-Blue.png" alt="Agatha Blue Natural Stone" fill sizes="400px" placeholder="empty" quality={90} style={{ objectFit: 'cover' }} />
              <div className={styles.imageOverlay} />
            </motion.div>
          </div>

          {/* Column 3 */}
          <div className={styles.col3}>
            <motion.div
              className={`${styles.card} ${styles.cardImage}`}
              custom={4} variants={cardVariants} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            >
              <Image src="/images/zucchi/image_5_Sede-Zucchi.png" alt="Lumiere Luxury Stones Headquarters" fill sizes="400px" placeholder="empty" quality={90} style={{ objectFit: 'cover' }} />
              <div className={styles.imageOverlay} />
            </motion.div>

            <motion.div
              className={`${styles.card} ${styles.cardGold}`}
              custom={5} variants={cardVariants} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            >
              <div className={styles.cardTextContent} style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <div>
                  <p className={styles.goldLabel}>Lumiere</p>
                  <h3 className={styles.statValue} style={{ fontSize: '1.6rem' }}>Luxury Stones</h3>
                  <div className={styles.goldAccentLine} style={{ margin: '1rem auto' }} />
                  <p className={styles.cardTextBody} style={{ margin: 0 }}>Est. 1994</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
