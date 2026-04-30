import { useEffect } from "react";
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import HowItWorks from '../components/sections/HowItWorks';
import CTA from '../components/sections/CTA';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
  useEffect(() => {
    fetch("http://localhost:8000/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page: "landing_page" }),
    }).catch(() => { });
  }, []);
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
    </>
  );
};

export default LandingPage;