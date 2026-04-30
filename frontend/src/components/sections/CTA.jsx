import Button from '../composite/Button';
import '../../styles/sections/cta.css';

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta__container">
        <h2 className="cta__headline">Siap Wujudkan Konten Impianmu?</h2>
        <p className="cta__subheadline">
          Bergabung bersama kreator, fotografer, dan videografer 
          yang sudah mempercayai Smart Studio. Daftar sekarang dan dapatkan 
          akses ke semua layanan kami.
        </p>
        <div className="cta__action">
          <Button variant="primary">Mulai Sekarang</Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;