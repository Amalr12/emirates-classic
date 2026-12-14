import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import About from "../components/about";
import Contactform from "../components/contactform";
import Footer from "../components/footer";
import HomeHero from "../components/home-hero";
import Navbar from "../components/navbar";
import Services from "../components/services";
import Statistics from "../components/statistics";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location.state]);

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <div id="home">
        <HomeHero />
      </div>
      <Statistics />
      <div id="about">
        <About />
      </div>
      <div id="contact">
        <Contactform />
      </div>
      <div id="services">
        <Services />
      </div>
      <Footer />
    </div>
  );
}
