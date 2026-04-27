import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import HowItWorks from '../components/sections/HowItWorks';
import CTA from '../components/sections/CTA';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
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