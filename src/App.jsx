import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Campaigns from './components/Campaigns';
import ServicesSection from './components/Services';
import Testimonials from './components/Testimonials';
import SocialFeed from './components/SocialFeed';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const handleAnchor = () => {
      const hash = window.location.hash;
      if (hash) {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    };
    handleAnchor();
    window.addEventListener('hashchange', handleAnchor);
    return () => window.removeEventListener('hashchange', handleAnchor);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Campaigns />
        <ServicesSection />
        <Testimonials />
        <SocialFeed />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
