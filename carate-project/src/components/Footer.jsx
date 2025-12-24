import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>CARATÉ</h3>
            <p>Your trusted destination for exquisite jewelry. Quality, elegance, and timeless beauty.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/products">Shop</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><Link to="/track-order">Track Order</Link></li>
              <li><Link to="/shipping">Shipping Info</Link></li>
              <li><Link to="/returns">Returns</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul>
              <li>📧 info@carate.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Jewelry Lane, NY 10001</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 CARATÉ. All rights reserved.</p>
          <div className="payment-methods">
            <span>💳</span>
            <span>💰</span>
            <span>🏦</span>
          </div>
        </div>

        <div className="admin-footer-link">
          <Link to="/admin/login">Admin Access</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
