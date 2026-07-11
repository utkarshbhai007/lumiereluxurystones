'use client';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductMarquee from '../components/ProductMarquee';
import TrendingStones from '../components/TrendingStones';
import TajMahalSection from '../components/TajMahalSection';
import AboutBento from '../components/AboutBento';
import ScatterSection from '../components/ScatterSection';
import LuxuryReveal from '../components/LuxuryReveal';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />

      {/* Product Slider */}
      <ProductMarquee />

      {/* Trending Stones */}
      <TrendingStones />

      {/* Scatter / Parallax Section */}
      <ScatterSection />

      {/* About Bento */}
      <AboutBento />

      {/* Heritage Section */}
      <section className={`section-padding ${styles.heritageSection}`}>
        <div className={`container ${styles.heritageContainer}`}>
          <LuxuryReveal delay={0}>
            <div className={styles.heritageLogo}>
              <Image
                src="/images/zucchi/lumiere logo.png"
                alt="Lumiere Luxury Stones"
                width={220}
                height={74}
              />
            </div>
          </LuxuryReveal>
          <LuxuryReveal delay={0.15}>
            <div className={styles.goldDivider} />
          </LuxuryReveal>
          <LuxuryReveal delay={0.25}>
            <h3>Our Heritage</h3>
          </LuxuryReveal>
          <LuxuryReveal delay={0.35}>
            <p>
              Our roots are in craftsmanship and a deep passion for natural stone.
              We maintain the tradition, cultivating stones with care and reverence.
              And just like a fine wine, nature takes its time — we are here to respect its process.
            </p>
          </LuxuryReveal>
          <LuxuryReveal delay={0.45}>
            <a href="#" className={styles.link}>Discover our story →</a>
          </LuxuryReveal>
        </div>
      </section>

      {/* Taj Mahal Glassmorphism */}
      <TajMahalSection />

      {/* Newsletter */}
      <section className={`section-padding ${styles.newsletterSection}`}>
        <div className={`container ${styles.newsletterContainer}`}>
          <LuxuryReveal>
            <div className={styles.newsletterEyebrow}>
              <span className={styles.eyebrowLine} />
              Stay in touch
              <span className={styles.eyebrowLine} />
            </div>
          </LuxuryReveal>
          <LuxuryReveal delay={0.1}>
            <h3>Follow our <em>journey</em></h3>
          </LuxuryReveal>
          <LuxuryReveal delay={0.2}>
            <p>Receive curated updates on new collections, exclusive projects, and the world of luxury stone.</p>
          </LuxuryReveal>
          <LuxuryReveal delay={0.3}>
            <form className={styles.newsletterForm}>
              <div className={styles.inputGroup}>
                <input type="text" id="newsletter-name" placeholder="Your name" required />
              </div>
              <div className={styles.inputGroup}>
                <input type="email" id="newsletter-email" placeholder="Your e-mail" required />
              </div>
              <button type="submit" className={styles.submitBtn}>Subscribe</button>
            </form>
          </LuxuryReveal>
        </div>
      </section>
    </main>
  );
}
