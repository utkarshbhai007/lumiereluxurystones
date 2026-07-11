'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * LuxuryReveal — wraps any children in a scroll-triggered reveal.
 *
 * Props:
 *  delay     — stagger delay in seconds (default 0)
 *  y         — initial translateY offset (default 40)
 *  duration  — animation duration (default 0.9)
 *  once      — only animate once (default true)
 *  className — forwarded class name
 */
export default function LuxuryReveal({
  children,
  delay = 0,
  y = 40,
  duration = 0.9,
  once = true,
  className = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '0px 0px -80px 0px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
