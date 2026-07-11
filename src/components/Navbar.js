"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <Link href="/">
            <Image 
              src="/images/zucchi/lumiere logo.png" 
              alt="Lumiere Luxury Stone Logo" 
              width={180} 
              height={60} 
              className={styles.logo}
            />
          </Link>
        </div>
        
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="#about">About</Link></li>
            <li><Link href="#materials">Our Materials</Link></li>
            <li><Link href="#textures">Textures</Link></li>
            <li><Link href="#ambiances">Ambiances</Link></li>
            <li><Link href="#blog">Blog</Link></li>
            <li><Link href="#contact">Contact Us</Link></li>
          </ul>
        </nav>
        
        <div className={styles.actions}>
          <Link href="#client-area" className={styles.clientArea}>Client Area</Link>
          <div className={styles.languages}>
            <span>EN</span>
            {/* Flags would go here */}
          </div>
        </div>
      </div>
    </header>
  );
}
