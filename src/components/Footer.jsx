import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Be The Bridal Studio</h3>
            <p className="footer-description">
              Crafting timeless jewelry pieces that celebrate life's most precious moments. 
              Each piece is designed with passion and precision.
            </p>
            <div className="social-links">
              <a href="https://www.facebook.com/share/1PvY33sFAc/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="https://www.instagram.com/bethebridalstudio" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="https://youtube.com/@bethebridalstudio" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={20} /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#shop">Shop</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><a href="#category-Necklaces">Necklaces</a></li>
              <li><a href="#category-Earrings">Earrings</a></li>
              <li><a href="#category-Rings">Rings</a></li>
              <li><a href="#category-Watches">Watches</a></li>
              <li><a href="#category-Bangles">Bangles</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={18} />
                <span>MC Road Near JIO petrol pump Perumbavoor 683542</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+91 8943332444</span>
              </li>
              <li>
                <Mail size={18} />
                <span>bethebridalstudio@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Be The Bridal Studio. All rights reserved.</p>
          <p className="footer-credit">
            Designed & Developed by <strong>Freshweb</strong>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
