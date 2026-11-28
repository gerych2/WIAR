import { shows } from '../data.js';

export default function Shows() {
  return (
    <section className="section" id="shows">
      <div className="wrap">
        <h2 className="label reveal">Выступления</h2>
        <ul className="shows">
          {shows.map((s, i) => (
            <li className="reveal" key={i}>
              <time>{s.date}</time>
              <b>{s.title}</b>
              <span>{s.place}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
