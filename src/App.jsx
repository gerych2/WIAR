import { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Styles from './components/Styles.jsx';
import Shows from './components/Shows.jsx';
import Gallery from './components/Gallery.jsx';
import Videos from './components/Videos.jsx';
import Join from './components/Join.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Плавное появление блоков при прокрутке
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Styles />
        <Shows />
        <Videos />
        <Gallery />
        <Join />
      </main>
      <Footer />
    </>
  );
}
