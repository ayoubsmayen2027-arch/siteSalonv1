// ---- Everything on the site is edited in this file (no API). ----
export const SHOP = {
  name: "Salon Art & Deco",
  phone: "25396879",
  phoneDisplay: "25 396 879",
  whatsapp: "21625396879", // +216 + number, digits only
  city: "Menzel Temime",
  address: "Menzel Temime, Nabeul, Tunisie",
  hours: "Lun – Sam : 8h – 18h",
  // Change these to the exact shop position (right-click on Google Maps > copy coordinates)
  lat: 36.7797,
  lng: 10.9900,
};

// Brand / homepage images
export const BRAND = {
  logo: "img/logo-salon-art-deco.png",
  logoGold: "img/logo-salon-art-deco-gold.png",
  hero: "img/collection-salons.png",
};

export const wa = (message) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;

export const SERVICES = [
  {
    title: "Rénovation de salons",
    text: "Nouveau tissu, mousse refaite, structure renforcée : votre salon retrouve son allure d'origine.",
  },
  {
    title: "Tapissage sur mesure",
    text: "Chaises, banquettes, têtes de lit et canapés habillés selon vos dimensions et votre tissu.",
  },
  {
    title: "Fauteuils et poufs",
    text: "Fauteuils, poufs et coussins assortis à votre salon, en velours, lin ou cuir.",
  },
];

export const CATEGORIES = [
  { id: "all", label: "Tous" },
  { id: "angle", label: "Salons d'angle" },
  { id: "fauteuil", label: "Fauteuils" },
];

export const PRODUCTS = [
  {
    id: 1,
    category: "angle",
    title: "Salon d'angle beige et laiton",
    img: "img/salon-angle-beige.png",
    text: "Salon d'angle beige, finitions dorées et assise arrondie.",
  },
  {
    id: 2,
    category: "angle",
    title: "Collection de salons modernes",
    img: "img/collection-salons.png",
    text: "Découvrez plusieurs styles et couleurs : beige, orange et turquoise.",
  },
  {
    id: 3,
    category: "fauteuil",
    title: "Fauteuil élégant sur mesure",
    img: "img/publicite-fauteuil.png",
    text: "Fauteuil confortable avec finition soignée et coussin décoratif.",
  },

  { id: 4, category: "angle", title: "Salon d'angle beige et laiton", img: "img/beige-corner.jpg", text: "Dossier capitonné vertical, liserés laiton, assise arrondie." },
  { id: 5, category: "angle", title: "Salon d'angle turquoise", img: "img/teal-corner.jpg", text: "Velours turquoise, accoudoirs à panneaux, coussins fleuris." },
  { id: 6, category: "traditionnel", title: "Salon arabe tissu rayé", img: "img/majlis.jpg", text: "Banquettes basses en tissu traditionnel, coussins assortis." },
  { id: 7, category: "cuir", title: "Canapé d'angle cuir vieilli", img: "img/leather-corner.jpg", text: "Appuie-têtes réglables, pieds métal, méridienne." },

  { id: 8, category: "biege", title: "Salon d'angle beige et laiton", img: "img/salon_art_deco_canape_beige.png", text: "Dossier capitonné vertical, liserés laiton, assise arrondie." },
  { id: 9, category: "nape", title: "Salon d'angle turquoise", img: "img/salon_art_deco_canape_turquoise.png", text: "Velours turquoise, accoudoirs à panneaux, coussins fleuris." },
  { id: 10, category: "orangee", title: "Salon arabe tissu rayé", img: "img/salon_art_deco_canape_orange.png", text: "Banquettes basses en tissu traditionnel, coussins assortis." },
  { id: 11, category: "cuir", title: "Canapé d'angle cuir vieilli", img: "img/leather-corner.jpg", text: "Appuie-têtes réglables, pieds métal, méridienne." },

];
