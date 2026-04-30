import SectionTitle from '../composite/SectionTitle';
import '../../styles/sections/howItWorks.css';

const HowItWorks = () => {
  const steps = [
    { 
      id: 1, 
      title: "Login / Daftar Akun", 
      desc: "Buat akun gratis dalam hitungan menit. Cukup isi nama, email, dan password — kamu langsung bisa menikmati semua layanan Smart Studio." 
    },
    { 
      id: 2, 
      title: "Pilih Layanan", 
      desc: "Tentukan kebutuhanmu: sewa kamera untuk proyek, booking studio untuk sesi foto, atau beli peralatan fotografi impianmu." 
    },
    { 
      id: 3, 
      title: "Tentukan Jadwal & Detail", 
      desc: "Atur tanggal dan durasi sewa, pilih slot waktu studio yang tersedia, atau tentukan spesifikasi kamera yang ingin dibeli." 
    },
    { 
      id: 4, 
      title: "Lakukan Transaksi", 
      desc: "Selesaikan pembayaran dengan aman melalui berbagai metode yang tersedia. Konfirmasi pesanan langsung kamu terima via email." 
    }
  ];

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="how-it-works__container">
        <SectionTitle 
          title="Cara Kerja" 
          subtitle="Mulai gunakan Smart Studio dalam 4 langkah mudah"
        />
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