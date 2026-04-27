import Card from '../composite/Card';
import SectionTitle from '../composite/SectionTitle';
import '../../styles/sections/services.css';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      title: "Sewa Kamera",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.",
      icon: "📷"
    },
    {
      id: 2,
      title: "Booking Studio",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
      icon: "🎬"
    },
    {
      id: 3,
      title: "Beli Kamera",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      icon: "🛒"
    }
  ];

  return (
    <section id="services" className="services">
      <div className="services__container">
        <SectionTitle 
          title="Our Premium Services" 
          subtitle="Everything you need to create stunning content" 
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