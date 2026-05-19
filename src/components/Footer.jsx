import { motion } from 'framer-motion';
import { siteConfig, navLinks } from '../data/content';
import { FaInstagram, FaPinterest, FaYoutube } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('#home'); }} className="footer__logo">
              {siteConfig.name}
            </a>
            <p className="footer__tagline">{siteConfig.tagline}</p>
          </div>

          <div className="footer__nav">
            <p className="footer__heading">Quick Links</p>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="footer__link"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer__social">
            <p className="footer__heading">Connect</p>
            <div className="footer__social-links">
              <motion.a href="https://instagram.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} aria-label="Instagram">
                <FaInstagram size={18} />
              </motion.a>
              <motion.a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} aria-label="TikTok">
                <SiTiktok size={18} />
              </motion.a>
              <motion.a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} aria-label="Pinterest">
                <FaPinterest size={18} />
              </motion.a>
              <motion.a href="https://youtube.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} aria-label="YouTube">
                <FaYoutube size={18} />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">© {new Date().getFullYear()} Isabella Moreau. All rights reserved.</p>
          <p className="footer__built">Built with elegance</p>
        </div>
      </div>
    </footer>
  );
}
