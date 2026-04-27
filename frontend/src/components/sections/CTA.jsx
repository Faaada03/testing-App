import Button from '../composite/Button';
import '../../styles/sections/cta.css';

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta__container">
        <h2 className="cta__headline">Ready to Upgrade Your Photography Experience?</h2>
        <p className="cta__subheadline">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Booking sekarang dan nikmati fasilitas terbaik.</p>
        <div className="cta__action">
          <Button variant="primary">Mulai Sekarang</Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;