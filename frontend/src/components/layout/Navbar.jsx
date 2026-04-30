import { useNavigation } from '../../hook/useNavigation';
import Button from '../composite/Button';
import '../../styles/layout/navbar.css';
import { Link } from "react-router-dom";

const Navbar = () => {
  const { isOpen, toggleMenu } = useNavigation();

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <div className="navbar__logo">
          <h2>Smart <span> Studio</span></h2>
        </div>

        <button className="navbar__burger" onClick={toggleMenu} aria-label="Toggle Menu">
          <span className={`burger-line ${isOpen ? 'open' : ''}`}></span>
          <span className={`burger-line ${isOpen ? 'open' : ''}`}></span>
          <span className={`burger-line ${isOpen ? 'open' : ''}`}></span>
        </button>

        <div className={`navbar__menu ${isOpen ? 'navbar__menu--open' : ''}`}>
          <ul className="navbar__links">
            <li><a href="#hero" onClick={toggleMenu}>Home</a></li>
            <li><a href="#services" onClick={toggleMenu}>Services</a></li>
            <li><a href="#how-it-works" onClick={toggleMenu}>How It Works</a></li>
          </ul>
          <div className="navbar__actions">
            <Link to="/user/login">
              <Button variant="secondary">Login</Button>
            </Link>

            <Link to="/user/register">
              <Button variant="primary">Register</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;