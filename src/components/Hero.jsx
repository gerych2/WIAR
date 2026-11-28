import { useEffect, useState } from 'react';
import { site, video } from '../data.js';

export default function Hero() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className={`hero${ready ? ' ready' : ''}`}>
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster={video.poster}>
        <source src={video.src} type="video/mp4" />
      </video>
      <div className="hero-bottom">
        <div className="hero-line up">
          <span>{site.tagline}</span>
          <span>{site.place}</span>
        </div>
        <h1 className="wordmark"><span className="up">{site.name}</span></h1>
      </div>
    </section>
  );
}
