import { useRef } from 'react';
import { motion } from 'framer-motion';
import { campaigns } from '../data/content';

export default function Campaigns() {
  const ref = useRef(null);

  return (
    <section id="campaigns" className="campaigns section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="campaigns__header"
        >
          <p className="section-label">{campaigns.title}</p>
          <h2 className="section-title">{campaigns.title}</h2>
          <p className="section-subtitle">{campaigns.subtitle}</p>
        </motion.div>

        <div className="brands__track">
          <div className="brands__logos">
            {[...campaigns.brands, ...campaigns.brands].map((brand, i) => (
              <div key={i} className="brands__logo">
                <img src={brand.logo} alt={brand.name} />
              </div>
            ))}
          </div>
        </div>

        <div className="campaigns__grid">
          {campaigns.featured.map((camp, i) => (
            <motion.div
              key={camp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="campaigns__card"
            >
              <div className="campaigns__card-image">
                <img src={camp.image} alt={camp.title} loading="lazy" />
                <div className="campaigns__card-brand">{camp.brand}</div>
              </div>
              <div className="campaigns__card-body">
                <h3 className="campaigns__card-title">{camp.title}</h3>
                <p className="campaigns__card-desc">{camp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
