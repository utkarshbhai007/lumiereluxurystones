'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import styles from './TrendingStones.module.css';

export default function TrendingStones() {
  const stones = [
    { src: '/images/zucchi/image_7_Pedra-natural-Amazon-scaled.png',  title: 'Cipollino' },
    { src: '/images/zucchi/image_8_Pedra-natural-Agatha-Blue.png',   title: 'Rosso Levanto' },
    { src: '/images/zucchi/image_16_Iris-White.png',                 title: 'Statuario' },
    { src: '/images/zucchi/image_11_Matarazzo-scaled.png',           title: 'Sahara Noir' },
    { src: '/images/zucchi/image_13_Taj-Mahal-2.png',               title: 'Fior di Bosco' },
  ];

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -100px 0px' });

  return (
    <section className={styles.trendingSection}>
      <div className="container">

        {/* Header */}
        <motion.div
          className={styles.titleContainer}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            Curated Selection 2026
            <span className={styles.eyebrowLine} />
          </span>
          <h2>Trending<em> Marbles</em></h2>
          <h3>of 2026</h3>
        </motion.div>

        {/* Pill grid — staggered */}
        <div ref={ref} className={styles.pillGrid}>
          {stones.map((stone, index) => (
            <motion.div
              key={index}
              className={styles.pillWrapper}
              initial={{ opacity: 0, y: 80 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
              transition={{
                duration: 1.0,
                delay: index * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.pillImage}>
                <Image
                  src={stone.src}
                  alt={stone.title}
                  fill
                  sizes="200px"
                  placeholder="empty"
                  quality={90}
                  style={{ objectFit: 'cover', objectPosition: 'center' }}
                />
                <div className={styles.pillSheen} />
              </div>
              <div className={styles.pillLabel}>{stone.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
