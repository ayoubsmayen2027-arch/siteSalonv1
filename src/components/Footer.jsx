import { SHOP } from "../data.js";
export default function Footer() {
  return (
    <footer className="footer">
      <img src="logo.svg" alt={SHOP.name} />
      <small>© {new Date().getFullYear()} {SHOP.name} – {SHOP.city}</small>
    </footer>
  );
}
