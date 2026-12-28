import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Catalogue from "./components/Catalogue.jsx";
import About from "./components/About.jsx";
import Reservation from "./components/Reservation.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Catalogue />
        <About />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
