import { SHOP } from "../data.js";

export default function About() {
  return (
    <section className="section about" id="atelier">
      <img src="img/storefront.jpg" alt={`Boutique ${SHOP.name} à ${SHOP.city}`} loading="lazy" />
      <div>
        <h2>Un atelier, une adresse</h2>
        <p>
          {SHOP.name} fabrique et rénove vos salons à {SHOP.city}. Vous choisissez le modèle, le tissu et les
          dimensions ; nous livrons un salon qui s'adapte à votre pièce.
        </p>
        <ul className="ticks">
          <li>Mesures prises chez vous</li>
          <li>Tissus et velours au choix</li>
          <li>Rénovation de votre ancien salon</li>
        </ul>
      </div>
    </section>
  );
}
