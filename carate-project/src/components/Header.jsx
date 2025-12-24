import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUser } from '../context/UserContext';
import './Header.css';

const Header = () => {
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, isAuthenticated, logout } = useUser();
  const [isAdmin, setIsAdmin] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAboutDropdown, setShowAboutDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if admin is logged in by checking for JWT token
    const token = localStorage.getItem('adminToken');
    setIsAdmin(!!token);

    // Listen for storage changes (login/logout events)
    const handleStorageChange = () => {
      const token = localStorage.getItem('adminToken');
      setIsAdmin(!!token);
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom event when login happens in same tab
    window.addEventListener('adminLoginChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('adminLoginChange', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
    alert('You have been logged out successfully');
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <ul className="nav-links nav-left">
            <li><Link to="/products?category=Necklaces">Necklace</Link></li>
            <li><Link to="/products?category=Bracelets">Bracelet</Link></li>
            <li><Link to="/products?category=Rings">Ring</Link></li>
            <li><Link to="/products?category=Earrings">Earring</Link></li>
          </ul>

          <Link to="/" className="logo">
            CARATÉ
            <span className="logo-subtitle">Fine Jewelry House</span>
          </Link>
          
          <div className="nav-right">
            <ul className="nav-links">
              <li 
                className="dropdown-parent"
                onMouseEnter={() => setShowAboutDropdown(true)}
                onMouseLeave={() => setShowAboutDropdown(false)}
              >
                <Link to="/about">About</Link>
                {showAboutDropdown && (
                  <ul className="dropdown-menu">
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/custom-jewelry">Custom Orders</Link></li>
                  </ul>
                )}
              </li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/track-order">Track Order</Link></li>
              {isAdmin && (
                <li>
                  <Link to="/admin/dashboard" className="admin-link">
                    Admin Panel
                  </Link>
                </li>
              )}
            </ul>

            <div className="nav-icons">
              <Link to="/products" className="icon-link" title="Search">
                <span className="icon">🔎</span>
              </Link>
              <Link to="/wishlist" className="icon-link" title="Wishlist">
                <span className="icon">♥</span>
                {wishlistItems.length > 0 && (
                  <span className="badge">{wishlistItems.length}</span>
                )}
              </Link>
              <Link to="/cart" className="icon-link" title="Cart">
                <span className="icon">🛒</span>
                {getCartCount() > 0 && (
                  <span className="badge">{getCartCount()}</span>
                )}
              </Link>
              
              {isAuthenticated ? (
                <div className="user-menu">
                  <button 
                    className="icon-link user-button" 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    title={user?.name}
                  >
                    <span className="icon">👤</span>
                  </button>
                  {showUserMenu && (
                    <div className="user-dropdown">
                      <div className="user-info">
                        <strong>{user?.name}</strong>
                        <span>{user?.email}</span>
                      </div>
                      <button onClick={handleLogout} className="logout-button">
                        🚪 Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="icon-link" title="Login">
                  <span className="icon">👤</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
