import { useState } from "react";
import { SHOP, SERVICES, PRODUCTS, wa } from "../data.js";

const today = new Date().toISOString().slice(0, 10);

export default function Reservation() {
  const [f, setF] = useState({ name: "", phone: "", subject: "", date: "", note: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const msg =
      `Réservation de rendez-vous\nNom : ${f.name}\nTéléphone : ${f.phone}\n` +
      `Sujet : ${f.subject}\nDate souhaitée : ${f.date}\nMessage : ${f.note || "-"}`;
    window.open(wa(msg), "_blank", "noopener");
    setSent(true);
  };

  return (
    <section className="section alt" id="reservation">
      <h2>Réserver un rendez-vous</h2>
      <p className="sub">Remplissez le formulaire : votre demande s'ouvre dans WhatsApp, prête à envoyer au {SHOP.phoneDisplay}.</p>
      <form className="form" onSubmit={submit}>
        <label>Nom<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
        <label>Téléphone<input required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
        <label>Sujet
          <select required value={f.subject} onChange={set("subject")}>
            <option value="">Choisir…</option>
            {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
            {PRODUCTS.map((p) => <option key={p.id}>{p.title}</option>)}
          </select>
        </label>
        <label>Date souhaitée<input required type="date" min={today} value={f.date} onChange={set("date")} /></label>
        <label className="full">Message<textarea rows="4" value={f.note} onChange={set("note")} /></label>
        <button className="btn btn-gold full" type="submit">Envoyer sur WhatsApp</button>
        {sent && <p className="ok full" role="status">WhatsApp est ouvert. Appuyez sur Envoyer pour confirmer.</p>}
      </form>
    </section>
  );
}
