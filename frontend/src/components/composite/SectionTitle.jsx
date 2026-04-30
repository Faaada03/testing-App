import '../../styles/composite/sectionTitle.css';

const SectionTitle = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`section-title section-title--${align}`}>
      <h2 className="section-title__main">{title}</h2>
      {subtitle && <p className="section-title__sub">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;