import { about } from '../data.js';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap row">
        <h2 className="label reveal">О нас</h2>
        <div className="text">
          <p className="big reveal">{about.lead}</p>
          <p className="reveal">{about.text}</p>
        </div>
      </div>
    </section>
  );
}
