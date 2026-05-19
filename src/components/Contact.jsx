import { useRef } from 'react';
import { motion } from 'framer-motion';
import { contact } from '../data/content';
import { FiSend, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaInstagram, FaPinterest, FaYoutube } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

const iconMap = {
  instagram: FaInstagram,
  tiktok: SiTiktok,
  pinterest: FaPinterest,
  youtube: FaYoutube,
};

export default function Contact() {
  const ref = useRef(null);

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="contact__header"
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="contact__form-wrap"
          >
            <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" placeholder="Your name" required />
                </div>
                <div className="contact__field">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="your@email.com" required />
                </div>
              </div>
              <div className="contact__field">
                <label htmlFor="project">Project Type</label>
                <select id="project" required>
                  <option value="">Select a project type</option>
                  <option value="editorial">Editorial Shoot</option>
                  <option value="campaign">Brand Campaign</option>
                  <option value="runway">Runway Show</option>
                  <option value="commercial">Commercial Shoot</option>
                  <option value="event">Event Appearance</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>
              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Tell us about your project..." required />
              </div>
              <motion.button
                type="submit"
                className="btn btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FiSend size={16} />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="contact__info"
          >
            <div className="contact__info-card">
              <div className="contact__info-item">
                <FiMail size={18} />
                <div>
                  <p className="contact__info-label">Management Email</p>
                  <a href={`mailto:${contact.email}`} className="contact__info-value">{contact.email}</a>
                </div>
              </div>
              <div className="contact__info-item">
                <FiPhone size={18} />
                <div>
                  <p className="contact__info-label">Phone</p>
                  <span className="contact__info-value">{contact.phone}</span>
                </div>
              </div>
              <div className="contact__info-item">
                <FiMapPin size={18} />
                <div>
                  <p className="contact__info-label">Location</p>
                  <span className="contact__info-value">{contact.location}</span>
                </div>
              </div>
              <div className="contact__socials">
                <p className="contact__info-label">Follow</p>
                <div className="contact__social-links">
                  {contact.socialLinks.map((s) => {
                    const Icon = iconMap[s.icon];
                    return (
                      <motion.a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact__social-link"
                        whileHover={{ scale: 1.15, color: 'var(--accent)' }}
                        aria-label={s.name}
                      >
                        {Icon && <Icon size={20} />}
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="contact__map"
        >
          <iframe
            src={contact.mapEmbed}
            width="100%"
            height="350"
            style={{ border: 0, borderRadius: 12 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Location"
          />
        </motion.div>
      </div>
    </section>
  );
}
