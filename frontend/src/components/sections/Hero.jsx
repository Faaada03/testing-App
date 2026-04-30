import Button from '../composite/Button';
import '../../styles/sections/hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__headline">
            Sewa, Beli Kamera & Booking Studio dalam Satu Platform
            <p><span className="text-primary">Smart Studio</span></p>
          </h1>
          <p className="hero__subheadline">
            Platform lengkap untuk kebutuhan fotografi dan videografi kamu. 
            Sewa kamera profesional, booking studio eksklusif, atau beli 
            peralatan terbaik — semua dalam satu tempat.
          </p>
          <div className="hero__actions">
            <Button variant="primary">Jelajahi Layanan</Button>
          </div>
        </div>
        <div className="hero__image-wrapper">
          <div className="hero__image-placeholder">
            <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" style={{width:'100%', maxWidth:320}}>
              {/* Body kamera */}
              <rect x="40" y="80" width="240" height="160" rx="20" fill="#185FA5" opacity="0.15"/>
              <rect x="40" y="80" width="240" height="160" rx="20" fill="none" stroke="#185FA5" strokeWidth="3"/>
              {/* Tombol atas */}
              <rect x="110" y="55" width="100" height="30" rx="8" fill="#185FA5" opacity="0.3"/>
              <rect x="110" y="55" width="100" height="30" rx="8" fill="none" stroke="#185FA5" strokeWidth="2"/>
              {/* Lensa */}
              <circle cx="160" cy="160" r="55" fill="#185FA5" opacity="0.1"/>
              <circle cx="160" cy="160" r="55" fill="none" stroke="#185FA5" strokeWidth="3"/>
              <circle cx="160" cy="160" r="38" fill="#185FA5" opacity="0.15"/>
              <circle cx="160" cy="160" r="38" fill="none" stroke="#185FA5" strokeWidth="2"/>
              <circle cx="160" cy="160" r="20" fill="#185FA5" opacity="0.3"/>
              {/* Flash */}
              <rect x="55" y="95" width="30" height="20" rx="5" fill="#185FA5" opacity="0.4"/>
              {/* Highlight lensa */}
              <circle cx="148" cy="148" r="6" fill="white" opacity="0.5"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;