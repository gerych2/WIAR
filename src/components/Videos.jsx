import { useEffect, useRef, useState } from 'react';
import { clips, film } from '../data.js';

// Ролик-превью: без звука, играет только пока виден на экране
function Preview({ clip, onOpen, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <button className={`clip reveal ${className}`} onClick={onOpen} aria-label={`Смотреть со звуком: ${clip.title}`}>
      <video ref={ref} src={clip.src} poster={clip.poster} muted loop playsInline preload="none" />
      <span className="clip-cap">{clip.title}</span>
    </button>
  );
}

export default function Videos() {
  const [open, setOpen] = useState(null); // открытое видео

  useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && setOpen(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <section className="section" id="video">
      <div className="wrap">
        <h2 className="label reveal">Видео</h2>

        <button className="film reveal" onClick={() => setOpen(film)}>
          <img src={film.poster} alt="" loading="lazy" />
          <span className="film-play">Смотреть фильм <small>{film.duration}</small></span>
          <span className="film-title">{film.title}</span>
        </button>

        <div className="clips">
          {clips.map((c, i) => (
            <Preview key={c.src} clip={c} onOpen={() => setOpen(c)} className={i === 0 ? 'main' : i === clips.length - 1 ? 'wide' : ''} />
          ))}
        </div>
      </div>

      {open && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <video className="lb-video" src={open.src} poster={open.poster} controls autoPlay playsInline onClick={e => e.stopPropagation()} />
          <button className="lb-btn lb-close" onClick={() => setOpen(null)}>Закрыть</button>
        </div>
      )}
    </section>
  );
}
