'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './ScatterSection.module.css';

// Spans must total exactly 9 cells for a clean 3×3 grid (3 cols × 3 rows):
// tall(2) + wide(2) + normal(1) + normal(1) + normal(1) + wide(2) = 9 ✓
const images = [
  { src: '/images/zucchi/image_5_Sede-Zucchi.png',                         span: 'tall',   label: 'Our Atelier' },
  { src: '/images/zucchi/image_13_Taj-Mahal-2.png',                        span: 'wide',   label: 'Taj Mahal Original' },
  { src: '/images/zucchi/image_10_Calacatta-Columbus_banheiro2-scaled.png', span: 'normal', label: 'Calacatta Columbus' },
  { src: '/images/zucchi/image_18_cristal-zucchi-e1749045950600.png',      span: 'normal', label: 'Cristal' },
  { src: '/images/zucchi/image_9_cozinha-azzurra-bay-4k-scaled.png',       span: 'normal', label: 'Azzurra Bay' },
  { src: '/images/zucchi/image_14_Chantilly-1-scaled.png',                 span: 'wide',   label: 'Chantilly' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.10 } },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 50, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function ScatterSection() {
  return (
    <section className={styles.section}>
      <div className="container">

        {/* Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -60px 0px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            World's Finest Stone
            <span className={styles.eyebrowLine} />
          </div>
          <h2>
            Curated for the<br />
            <em>world's most discerning</em>
          </h2>
          <p>
            We source exceptional stone from across the globe — helping architects
            execute luxury projects at scale, with consistency you can trust.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              className={`${styles.gridItem} ${styles[img.span]}`}
              variants={itemVariants}
            >
              <Image
                src={img.src}
                alt={img.label}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                placeholder="empty"
                quality={90}
                style={{ objectFit: 'cover' }}
              />
              <div className={styles.itemOverlay}>
                <span className={styles.itemLabel}>{img.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
