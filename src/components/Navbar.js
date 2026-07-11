"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '#about' },
    { label: 'Our Materials', href: '#materials' },
    { label: 'Textures', href: '#textures' },
    { label: 'Ambiances', href: '#ambiances' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${isOpen ? styles.menuOpen : ''}`}>
        <div className={styles.container}>
          <div className={styles.logoContainer}>
            <Link href="/" onClick={() => setIsOpen(false)}>
              <Image 
                src="/images/zucchi/lumiere logo.png" 
                alt="Lumiere Luxury Stone Logo" 
                width={150} 
                height={50} 
                className={styles.logo}
              />
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Actions */}
          <div className={styles.actions}>
            <Link href="#client-area" className={styles.clientArea}>Client Area</Link>
            <div className={styles.languages}>
              <span>EN</span>
            </div>
          </div>

          {/* Hamburger Menu Button */}
          <button 
            className={styles.hamburger} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.bar} ${isOpen ? styles.barOpen1 : ''}`} />
            <span className={`${styles.bar} ${isOpen ? styles.barOpen2 : ''}`} />
            <span className={`${styles.bar} ${isOpen ? styles.barOpen3 : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.mobileMenuInner}>
              <ul className={styles.mobileNavList}>
                {navLinks.map((link, idx) => (
                  <motion.li 
                    key={link.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.4 }}
                  >
                    <Link href={link.href} onClick={() => setIsOpen(false)}>
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              
              <div className={styles.mobileActions}>
                <Link href="#client-area" className={styles.mobileClientArea} onClick={() => setIsOpen(false)}>
                  Client Area
                </Link>
                <div className={styles.mobileLanguages}>
                  <span>EN</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
