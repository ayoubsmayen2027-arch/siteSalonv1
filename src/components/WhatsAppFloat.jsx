import { wa } from "../data.js";
export default function WhatsAppFloat() {
  return (
    <a className="wa-float" target="_blank" rel="noreferrer" aria-label="Écrire sur WhatsApp"
       href={wa("Bonjour, je vous contacte depuis votre site.")}
       style={{ color: "#fff", fontWeight: 700, textDecoration: "none" }}>
      WA
    </a>
  );
}
