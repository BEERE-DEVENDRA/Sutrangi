import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3 className="footer-brand">Sutrangi <span>Silks</span></h3>
          <p className="footer-desc">
            Preserving the heritage of Indian handlooms. 
            Discover the finest collection of pure silk, handloom, and handmade sarees.
          </p>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/shop">Shop All Sarees</Link></li>
            <li><Link to="/custom-order">Custom Orders</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Customer Care</h4>
          <ul>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Returns & Exchanges</a></li>
            <li><a href="#">Saree Care Guide</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul className="contact-info">
            <li>Email: hello@sutrangisilks.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Address: 123 Heritage Weavers District, Varanasi, India</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Sutrangi Silks. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
