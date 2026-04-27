import '../../styles/layout/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <h2>SmartStudio</h2>
          <p>Solusi lengkap kebutuhan visual Anda. Sewa, booking, dan kreasi tanpa batas.</p>
        </div>
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Smart Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;