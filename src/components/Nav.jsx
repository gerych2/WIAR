import { useEffect, useState } from 'react';
import { site } from '../data.js';

const links = [
  ['#about', 'О нас'],
  ['#styles', 'Направления'],
  ['#shows', 'Выступления'],
  ['#video', 'Видео'],
  ['#gallery', 'Фото'],
  ['#join', 'Набор'],
  ['#contacts', 'Контакты'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  // Чёрный фон шапки, когда первый экран прокручен
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`nav${solid ? ' solid' : ''}`}>
      <a className="logo" href="#top">{site.name}</a>
      <nav className={`menu${open ? ' open' : ''}`}>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Закрыть' : 'Меню'}
      </button>
    </header>
  );
}
