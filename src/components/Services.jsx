import { SERVICES } from "../data.js";

export default function Services() {
  return (
    <section className="section" id="services">
      <h2>Ce que nous faisons</h2>
      <div className="services">
        {SERVICES.map((s) => (
          <article key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
