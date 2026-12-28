import { useState } from "react";
import { CATEGORIES, PRODUCTS, wa } from "../data.js";

export default function Catalogue() {
  const [cat, setCat] = useState("all");
  const items = cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  return (
    <section className="section alt" id="salons">
      <h2>Nos salons</h2>
      <div className="chips" role="tablist">
        {CATEGORIES.map((c) => (
          <button key={c.id} role="tab" aria-selected={cat === c.id}
                  className={cat === c.id ? "chip on" : "chip"} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid">
        {items.map((p) => (
          <article className="card" key={p.id}>
            <img src={p.img} alt={p.title} loading="lazy" />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <a className="btn btn-line" target="_blank" rel="noreferrer"
                 href={wa(`Bonjour, je suis intéressé par : ${p.title}. Pouvez-vous me donner le prix ?`)}>
                Demander le prix
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
