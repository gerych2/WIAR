import { join, site } from '../data.js';

export default function Join() {
  return (
    <section className="section black" id="join">
      <div className="wrap">
        <h2 className="label reveal">Набор</h2>
        <p className="huge reveal">{join.title}</p>
        <div className="row join-row">
          <p className="reveal">{join.text}</p>
          <a className="btn reveal" href={site.instagram} target="_blank" rel="noopener">Написать в Instagram</a>
        </div>
      </div>
    </section>
  );
}
