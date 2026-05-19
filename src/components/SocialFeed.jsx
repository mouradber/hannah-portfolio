import { motion } from 'framer-motion';
import { social } from '../data/content';
import { FaInstagram, FaPinterest } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

const iconMap = {
  instagram: FaInstagram,
  tiktok: SiTiktok,
  pinterest: FaPinterest,
};

export default function SocialFeed() {
  return (
    <section className="social section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="social__header"
        >
          <p className="section-label">Social</p>
          <h2 className="section-title">{social.title}</h2>
          <p className="section-subtitle">{social.subtitle}</p>
        </motion.div>

        <div className="social__links">
          {social.platforms.map((p) => {
            const Icon = iconMap[p.icon];
            return (
              <motion.a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social__link"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {Icon && <Icon size={20} />}
                <span>{p.handle}</span>
              </motion.a>
            );
          })}
        </div>

        <div className="social__grid">
          {social.posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="social__post"
              whileHover={{ scale: 1.03 }}
            >
              <img src={post.src} alt={post.alt} loading="lazy" />
              <div className="social__post-overlay">
                <FaInstagram size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
