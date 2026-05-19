import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { hero } from '../data/content';
import { HiChevronDown } from 'react-icons/hi';

export default function Hero() {
  const glowRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.setProperty('--x', `${e.clientX}px`);
      glowRef.current.style.setProperty('--y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero" ref={glowRef}>
      <div className="hero__bg" />
      <div className="hero__overlay" />

      <div className="hero__content">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="hero__tagline"
        >
          {hero.subtitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="hero__title"
        >
          {hero.modelName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="hero__actions"
        >
          <button className="btn btn-primary" onClick={() => scrollTo(hero.ctaPrimary.href)}>
            {hero.ctaPrimary.label}
          </button>
          <button className="btn btn-secondary" onClick={() => scrollTo(hero.ctaSecondary.href)}>
            {hero.ctaSecondary.label}
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="hero__scroll"
      >
        <HiChevronDown size={24} />
      </motion.div>
    </section>
  );
}
