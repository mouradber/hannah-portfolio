import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { about } from '../data/content';

function StatCard({ value, label, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className="about__stat"
    >
      <span className="about__stat-value">{value}</span>
      <span className="about__stat-label">{label}</span>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about__grid">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="about__image-wrap"
          >
            <div className="about__image-frame">
              <img src={about.image} alt={about.title} className="about__image" />
            </div>
            <div className="about__decor" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="about__content"
          >
            <p className="section-label">{about.title}</p>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="about__text">{p}</p>
            ))}
            <div className="about__stats">
              {about.stats.map((stat, i) => (
                <StatCard key={stat.label} {...stat} i={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
