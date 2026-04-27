import SectionTitle from '../composite/SectionTitle';
import '../../styles/sections/howItWorks.css';

const HowItWorks = () => {
  const steps = [
    { id: 1, title: "Login / Daftar Akun", desc: "Masuk atau buat akun untuk mulai menggunakan layanan kami." },
    { id: 2, title: "Pilih Layanan", desc: "Pilih kebutuhanmu: sewa kamera, beli kamera, atau booking studio." },
    { id: 3, title: "Tentukan Jadwal & Detail", desc: "Atur tanggal sewa, waktu studio, atau pilih produk yang ingin dibeli." },
    { id: 4, title: "Lakukan Transaksi", desc: "Selesaikan pembayaran dengan mudah dan pesananmu langsung diproses." }
  ];

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="how-it-works__container">
        <SectionTitle title="How It Works" />
        <div className="how-it-works__steps">
          {steps.map((step, index) => (
            <div className="step" key={step.id}>
              <div className="step__number">{step.id}</div>
              <h4 className="step__title">{step.title}</h4>
              <p className="step__desc">{step.desc}</p>
              {index !== steps.length - 1 && <div className="step__line"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;