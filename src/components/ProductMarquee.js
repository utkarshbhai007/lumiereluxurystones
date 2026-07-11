'use client';
import Image from 'next/image';
import LuxuryReveal from './LuxuryReveal';
import styles from './ProductMarquee.module.css';

export default function ProductMarquee() {
  const images = [
    { src: '/images/zucchi/image_7_Pedra-natural-Amazon-scaled.png',  title: 'Amazon Quartzite',  subtitle: 'Exquisite natural stone for luxury interiors.' },
    { src: '/images/zucchi/image_8_Pedra-natural-Agatha-Blue.png',   title: 'Agatha Blue',        subtitle: 'From full-home makeovers to single-room transformations.' },
    { src: '/images/zucchi/image_11_Matarazzo-scaled.png',           title: 'Matarazzo',          subtitle: 'A silent witness to history, always imposing.' },
    { src: '/images/zucchi/image_13_Taj-Mahal-2.png',                title: 'Taj Mahal Original', subtitle: 'Adding sophistication to any space.' },
    { src: '/images/zucchi/image_14_Chantilly-1-scaled.png',         title: 'Chantilly',          subtitle: 'Top-purity stones meeting your luxurious standards.' },
    { src: '/images/zucchi/image_16_Iris-White.png',                 title: 'Iris White',         subtitle: 'Transforming natural stones into art.' },
  ];

  const duplicatedImages = [...images, ...images];

  return (
    <section id="products" className={styles.marqueeSection}>

      {/* Header */}
      <LuxuryReveal className={styles.header}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          Our Surfaces
          <span className={styles.eyebrowLine} />
        </div>
        <h2>
          Each ornamental stone reflects ancient<br />
          <em>natural processes</em>
        </h2>
        <p>Revealing unique surfaces that balance strength and refinement — curated for the world's most discerning projects.</p>
        <a href="#" className={styles.link}>Explore all surfaces →</a>
      </LuxuryReveal>

      {/* Marquee */}
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeTrack}>
          {duplicatedImages.map((img, i) => (
            <div key={i} className={styles.marqueeCard}>
              <Image src={img.src} alt={img.title} fill sizes="450px" placeholder="empty" quality={90} style={{ objectFit: 'cover' }} />
              <div className={styles.cardOverlay}>
                <span className={styles.cardIndex}>{String(((i % images.length) + 1)).padStart(2, '0')}</span>
                <div>
                  <h3 className={styles.cardTitle}>{img.title}</h3>
                  <p className={styles.cardSubtitle}>{img.subtitle}</p>
                </div>
                <a href="#" className={styles.cardLink}>View →</a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
