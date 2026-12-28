import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { SHOP, wa } from "../data.js";

export default function Contact() {
  const el = useRef(null);
  useEffect(() => {
    const map = L.map(el.current, { scrollWheelZoom: false }).setView([SHOP.lat, SHOP.lng], 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);
    const pin = L.divIcon({ className: "pin", html: "<span></span>", iconSize: [28, 28], iconAnchor: [14, 28] });
    L.marker([SHOP.lat, SHOP.lng], { icon: pin }).addTo(map).bindPopup(`<b>${SHOP.name}</b><br>${SHOP.address}`).openPopup();
    return () => map.remove();
  }, []);

  return (
    <section className="section contact" id="contact">
      <div>
        <h2>Nous trouver</h2>
        <p>{SHOP.address}</p>
        <p>{SHOP.hours}</p>
        <p><a href={`tel:+216${SHOP.phone}`}>{SHOP.phoneDisplay}</a></p>
        <div className="actions">
          <a className="btn btn-gold" target="_blank" rel="noreferrer" href={wa("Bonjour !")}>WhatsApp</a>
          <a className="btn btn-line" target="_blank" rel="noreferrer"
             href={`https://www.openstreetmap.org/?mlat=${SHOP.lat}&mlon=${SHOP.lng}#map=16/${SHOP.lat}/${SHOP.lng}`}>
            Itinéraire
          </a>
        </div>
      </div>
      <div className="map" ref={el} aria-label="Carte de Menzel Temime" />
    </section>
  );
}
