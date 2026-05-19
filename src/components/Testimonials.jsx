import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data/content';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => clearInterval(intervalRef.current);
  }, [next]);

  const t = testimonials[current];

  return (
    <section className="testimonials section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="testimonials__header"
        >
          <p className="section-label">Testimonials</p>
          <h2 className="section-title">Kind Words</h2>
          <p className="section-subtitle">What industry leaders say about working with Isabella.</p>
        </motion.div>

        <div className="testimonials__carousel">
          <button className="testimonials__nav testimonials__nav--prev" onClick={prev} aria-label="Previous">
            <HiChevronLeft size={20} />
          </button>

          <div className="testimonials__track">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="testimonials__card"
              >
                <div className="testimonials__quote">"</div>
                <p className="testimonials__text">{t.text}</p>
                <div className="testimonials__author">
                  <img src={t.avatar} alt={t.name} className="testimonials__avatar" />
                  <div>
                    <p className="testimonials__name">{t.name}</p>
                    <p className="testimonials__profession">{t.profession}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="testimonials__nav testimonials__nav--next" onClick={next} aria-label="Next">
            <HiChevronRight size={20} />
          </button>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
