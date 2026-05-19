import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolio } from '../data/content';
import { HiX } from 'react-icons/hi';

function GalleryImage({ image, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="gallery__item"
      onClick={() => onClick(image)}
    >
      <img src={image.src} alt={image.title} className="gallery__image" loading="lazy" />
      <div className="gallery__overlay">
        <span className="gallery__cat">{image.category}</span>
        <span className="gallery__title">{image.title}</span>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [activeCat, setActiveCat] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const ref = useRef(null);

  const filtered = activeCat === 'All'
    ? portfolio.images
    : portfolio.images.filter((img) => img.category === activeCat);

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="portfolio__header"
        >
          <p className="section-label">{portfolio.title}</p>
          <h2 className="section-title">{portfolio.title}</h2>
          <p className="section-subtitle">{portfolio.subtitle}</p>
        </motion.div>

        <div className="gallery__filters">
          {portfolio.categories.map((cat) => (
            <button
              key={cat}
              className={`gallery__filter ${activeCat === cat ? 'gallery__filter--active' : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery__grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((image) => (
              <GalleryImage key={image.id} image={image} onClick={setLightbox} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={() => setLightbox(null)}
          >
            <button className="lightbox__close" onClick={() => setLightbox(null)}>
              <HiX size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              src={lightbox.src}
              alt={lightbox.title}
              className="lightbox__img"
            />
            <div className="lightbox__info">
              <span className="lightbox__cat">{lightbox.category}</span>
              <span className="lightbox__title">{lightbox.title}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
