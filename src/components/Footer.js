'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const navLinks = [
  {
    heading: 'Lumiere',
    links: [
      { label: 'Our Heritage', href: '#about' },
      { label: 'Craftsmanship', href: '#production' },
      { label: 'Innovation', href: '#innovation' },
      { label: 'Sustainability', href: '#sustainability' },
    ],
  },
  {
    heading: 'Collection',
    links: [
      { label: 'Textures', href: '#textures' },
      { label: 'Ambiances', href: '#ambiances' },
      { label: 'Collections', href: '#products' },
      { label: 'Where to buy', href: '#where-to-buy' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Contact Us', href: '#contact' },
      { label: 'Terms of Use', href: '#terms' },
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Client Area', href: '#client-area' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>

      {/* ── Brand statement bar ── */}
      <div className={styles.statementBar}>
        <div className="container">
          <div className={styles.statementInner}>
            <span className={styles.statementLine} />
            <p className={styles.statement}>
              From the centre of the Earth to design — <em>since 1994</em>
            </p>
            <span className={styles.statementLine} />
          </div>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className={`container ${styles.mainGrid}`}>

        {/* Brand col */}
        <div className={styles.brandCol}>
          <div className={styles.logoWrap}>
            <Image
              src="/images/zucchi/lumiere logo.png"
              alt="Lumiere Luxury Stones"
              width={200}
              height={67}
              className={styles.footerLogo}
            />
          </div>

          <p className={styles.tagline}>
            Luxury natural stone, curated for the world's most discerning spaces.
          </p>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/lumiereluxurystones"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instaLink}
          >
            <span className={styles.instaIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4.5"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </span>
            <span>@lumiereluxurystones</span>
          </a>

          {/* Stats */}
          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <span className={styles.statNum}>30+</span>
              <span className={styles.statLbl}>Years</span>
            </div>
            <span className={styles.statSep} />
            <div className={styles.stat}>
              <span className={styles.statNum}>100+</span>
              <span className={styles.statLbl}>Colours</span>
            </div>
            <span className={styles.statSep} />
            <div className={styles.stat}>
              <span className={styles.statNum}>60+</span>
              <span className={styles.statLbl}>Countries</span>
            </div>
          </div>
        </div>

        {/* Nav columns */}
        {navLinks.map((col) => (
          <div key={col.heading} className={styles.linksCol}>
            <h4 className={styles.colHeading}>{col.heading}</h4>
            <ul className={styles.linkList}>
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={styles.navLink}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Bottom bar ── */}
      <div className={styles.bottomDivider} />
      <div className={`container ${styles.bottomBar}`}>
        <p className={styles.copyright}>
          2025 © Lumiere Luxury Stones. All rights reserved.
        </p>
        <div className={styles.bottomLinks}>
          <Link href="#privacy" className={styles.bottomLink}>Privacy</Link>
          <span className={styles.dot}>·</span>
          <Link href="#terms" className={styles.bottomLink}>Terms</Link>
          <span className={styles.dot}>·</span>
          <Link href="#contact" className={styles.bottomLink}>Contact</Link>
        </div>
      </div>

    </footer>
  );
}
