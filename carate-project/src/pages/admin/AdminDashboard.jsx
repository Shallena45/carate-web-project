import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { useEffect } from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { isAdminLoggedIn, adminLogout, orders, inquiries } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAdminLoggedIn) {
      navigate('/admin/login');
    }
  }, [isAdminLoggedIn, navigate]);

  const handleLogout = () => {
    // Remove token from localStorage
    localStorage.removeItem('adminToken');
    
    // Dispatch event to update Header
    window.dispatchEvent(new Event('adminLoginChange'));
    
    adminLogout();
    navigate('/admin/login');
  };

  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const unreadInquiries = inquiries.filter(i => i.status === 'unread').length;

  return (
    <div className="admin-dashboard">
      <header className="admin-header-bar">
        <div className="admin-header-left">
          <Link to="/" className="back-to-store-btn">
            <span className="back-icon">←</span>
            <span>Back to Store</span>
          </Link>
          <div className="admin-brand">
            <h2>👑 CARATÉ Admin</h2>
            <p>Jewelry Management</p>
          </div>
        </div>

        <nav className="admin-nav-horizontal">
          <Link
            to="/admin/dashboard"
            className={location.pathname === '/admin/dashboard' ? 'active' : ''}
          >
            <span className="nav-icon">📊</span>
            <span>Dashboard</span>
          </Link>
          <Link
            to="/admin/products"
            className={location.pathname === '/admin/products' ? 'active' : ''}
          >
            <span className="nav-icon">💎</span>
            <span>Products</span>
          </Link>
          <Link
            to="/admin/orders"
            className={location.pathname === '/admin/orders' ? 'active' : ''}
          >
            <span className="nav-icon">📦</span>
            <span>Orders</span>
            {pendingOrders > 0 && <span className="badge">{pendingOrders}</span>}
          </Link>
          <Link
            to="/admin/inquiries"
            className={location.pathname === '/admin/inquiries' ? 'active' : ''}
          >
            <span className="nav-icon">💬</span>
            <span>Inquiries</span>
            {unreadInquiries > 0 && <span className="badge">{unreadInquiries}</span>}
          </Link>
          <Link
            to="/admin/custom-requests"
            className={location.pathname === '/admin/custom-requests' ? 'active' : ''}
          >
            <span className="nav-icon">✨</span>
            <span>Custom Designs</span>
          </Link>
        </nav>

        <div className="admin-header-right">
          <button onClick={handleLogout} className="logout-btn">
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="admin-main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboard;
