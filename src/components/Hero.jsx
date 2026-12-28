import { SHOP, wa } from "../data.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1>Votre salon, fait sur mesure à {SHOP.city}</h1>
        <p className="lead">
          Fabrication, rénovation et tapissage de salons, fauteuils et poufs.
          Confort, élégance, qualité.
        </p>
        <div className="actions">
          <a className="btn btn-gold" target="_blank" rel="noreferrer"
             href={wa("Bonjour, je voudrais un devis pour un salon sur mesure.")}>
            Demander un devis sur WhatsApp
          </a>
          <a className="btn btn-line" href="#salons">Voir nos salons</a>
        </div>
        <a className="phone" href={`tel:+216${SHOP.phone}`}>Appeler le {SHOP.phoneDisplay}</a>
      </div>
      <div className="arch">
        <img src="img/beige-corner.jpg" alt="Salon d'angle beige avec liseré laiton, fabriqué dans notre atelier" />
      </div>
    </section>
  );
}
