import { useState } from "react";
import { SHOP, wa } from "../data.js";

const LINKS = [
  ["#services", "Services"],
  ["#salons", "Nos salons"],
  ["#atelier", "L'atelier"],
  ["#reservation", "Réservation"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <a className="brand" href="#top" aria-label={SHOP.name}>
        <img src="logo-icon.svg" alt="" />
        <span>{SHOP.name}</span>
      </a>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={open ? "nav open" : "nav"} onClick={() => setOpen(false)}>
        {LINKS.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
        <a className="btn btn-gold nav-cta" href={wa("Bonjour, je voudrais un renseignement.")} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
         <a className="brand" href="https://sitesalondecoart-two.vercel.app/" aria-label={SHOP.name}>
        <img src="logo-icon.svg" alt="" />
        <span>{SHOP.name}</span>
      </a>
      </nav>
    </header>
  );
}
