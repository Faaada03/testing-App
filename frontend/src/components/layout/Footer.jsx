import '../../styles/layout/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">

        {/* Brand */}
        <div className="footer__brand">
          <h2>Smart<span style={{color:'#93c5fd'}}>Studio</span></h2>
          <p>Solusi lengkap kebutuhan fotografi dan videografi kamu. Sewa, booking, dan kreasi tanpa batas.</p>
        </div>

        {/* Navigasi */}
        <div className="footer__nav">
          <h4>Layanan</h4>
          <ul>
            <li><a href="#services">Sewa Kamera</a></li>
            <li><a href="#services">Booking Studio</a></li>
            <li><a href="#services">Beli Kamera</a></li>
          </ul>
        </div>

        {/* Navigasi */}
        <div className="footer__nav">
          <h4>Perusahaan</h4>
          <ul>
            <li><a href="#how-it-works">Cara Kerja</a></li>
            <li><a href="#hero">Beranda</a></li>
            <li><a href="/user/register">Daftar Akun</a></li>
          </ul>
        </div>

        {/* Kontak */}
        <div className="footer__contact">
          <h4>Kontak</h4>
          <ul>
            <li>📧 smartstudio@email.com</li>
            <li>📞 +62 812-3456-7890</li>
            <li>📍 Surabaya, Jawa Timur</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} Smart Studio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;