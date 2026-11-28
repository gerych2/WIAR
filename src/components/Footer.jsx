import { contacts, site } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer black" id="contacts">
      <div className="wrap foot">
        {contacts.map(c => (
          <div key={c.title}>
            <h4>{c.title}</h4>
            {c.lines.map((l, i) => (
              <p key={i}>{l.href ? <a href={l.href} target="_blank" rel="noopener">{l.text}</a> : l.text}</p>
            ))}
          </div>
        ))}
      </div>
      <div className="wrap copy">
        <span>{site.name}</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
