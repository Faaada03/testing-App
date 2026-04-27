import Button from '../composite/Button';
import '../../styles/sections/hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__headline">Sewa, Beli Kamera & Booking Studio dalam Satu Platform<p><span className="text-primary">Smart Studio</span></p> </h1>
          <p className="hero__subheadline">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div className="hero__actions">
            <Button variant="primary">Jelajahi Layanan </Button>
          </div>
        </div>
        <div className="hero__image-wrapper">
          <div className="hero__image-placeholder">
            {/* Dummy Image Box */} 
            <span>Creative Studio Mockup</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;