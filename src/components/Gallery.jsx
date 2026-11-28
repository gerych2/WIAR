import { useCallback, useEffect, useState } from 'react';
import { photos, site } from '../data.js';

export default function Gallery() {
  const [current, setCurrent] = useState(null); // индекс открытого фото
  const close = useCallback(() => setCurrent(null), []);
  const step = useCallback(d => setCurrent(i => (i + d + photos.length) % photos.length), []);

  // Клавиши: Esc — закрыть, стрелки — листать
  useEffect(() => {
    if (current === null) return;
    const onKey = e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [current, close, step]);

  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <h2 className="label reveal">Фото</h2>
        <div className="gallery">
          {photos.map((p, i) => (
            <button key={p.src} className={`reveal ${p.size || ''}`} onClick={() => setCurrent(i)} aria-label={`Открыть: ${p.alt}`}>
              <img src={p.src} alt={p.alt} loading="lazy" />
            </button>
          ))}
        </div>
        <a className="link reveal" href={site.instagram} target="_blank" rel="noopener">Ещё фото и видео — в Instagram</a>
      </div>

      {current !== null && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <img src={photos[current].src} alt={photos[current].alt} onClick={e => e.stopPropagation()} />
          <button className="lb-btn lb-prev" onClick={e => { e.stopPropagation(); step(-1); }} aria-label="Предыдущее">←</button>
          <button className="lb-btn lb-next" onClick={e => { e.stopPropagation(); step(1); }} aria-label="Следующее">→</button>
          <button className="lb-btn lb-close" onClick={close} aria-label="Закрыть">Закрыть</button>
          <span className="lb-count">{current + 1} / {photos.length}</span>
        </div>
      )}
    </section>
  );
}
