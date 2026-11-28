import { styles } from '../data.js';

export default function Styles() {
  return (
    <section className="section" id="styles">
      <div className="wrap">
        <h2 className="label reveal">Направления</h2>
        <ul className="list">
          {styles.map((s, i) => (
            <li className="reveal" key={i}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
