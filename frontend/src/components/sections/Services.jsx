import Card from '../composite/Card';
import SectionTitle from '../composite/SectionTitle';
import '../../styles/sections/services.css';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      title: "Sewa Kamera",
      description: "Sewa kamera DSLR, mirrorless, hingga kamera video profesional dengan harga terjangkau. Tersedia harian, mingguan, dan bulanan sesuai kebutuhanmu.",
      icon: "📷"
    },
    {
      id: 2,
      title: "Booking Studio",
      description: "Studio foto dan video profesional dengan berbagai latar dan pencahayaan. Dilengkapi peralatan lengkap, cocok untuk pemotretan produk hingga konten kreator.",
      icon: "🎬"
    },
    {
      id: 3,
      title: "Beli Kamera",
      description: "emukan kamera dan aksesori fotografi berkualitas dengan harga kompetitif. Produk original bergaransi resmi, dikirim langsung ke pintumu.",
      icon: "🛒"
    }
  ];

  return (
    <section id="services" className="services">
      <div className="services__container">
        <SectionTitle 
          title="layanan Kami" 
          subtitle="Semua yang kamu butuhkan untuk menghasilkan konten visual terbaik" 
        />
        <div className="services__grid">
          {servicesData.map(service => (
            <Card 
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;