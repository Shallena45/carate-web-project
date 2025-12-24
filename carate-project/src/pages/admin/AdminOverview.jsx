import { useAdmin } from '../../context/AdminContext';
import { useEffect, useState } from 'react';
import { productsAPI } from '../../services/api';
import './AdminOverview.css';

const AdminOverview = () => {
  const { orders, inquiries, loading } = useAdmin();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll();
        setProducts(response.products || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  const totalRevenue = orders
    .filter(o => o.status === 'delivered')
    .reduce((sum, order) => sum + order.total, 0);

  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'delivered').length;
  const unreadInquiries = inquiries.filter(i => i.status === 'unread').length;

  const recentOrders = orders.slice(0, 5);

  if (loading) {
    return (
      <div className="admin-overview">
        <div className="loading-state">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="admin-overview">
      <div className="admin-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your store.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #FFE5EC 0%, #FFC2D4 100%)' }}>
            💰
          </div>
          <div className="stat-info">
            <h3>Total Revenue</h3>
            <p className="stat-value">Rs. {totalRevenue.toLocaleString()}</p>
            <span className="stat-label">From delivered orders</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #F4E4C1 0%, #D4AF37 100%)' }}>
            📦
          </div>
          <div className="stat-info">
            <h3>Total Orders</h3>
            <p className="stat-value">{orders.length}</p>
            <span className="stat-label">{pendingOrders} pending</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #E8D5E8 0%, #D4A5D4 100%)' }}>
            💎
          </div>
          <div className="stat-info">
            <h3>Total Products</h3>
            <p className="stat-value">{products.length}</p>
            <span className="stat-label">Active listings</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #C4E4FF 0%, #A5C9FF 100%)' }}>
            💬
          </div>
          <div className="stat-info">
            <h3>Inquiries</h3>
            <p className="stat-value">{inquiries.length}</p>
            <span className="stat-label">{unreadInquiries} unread</span>
          </div>
        </div>
      </div>

      <div className="admin-content-grid">
        <div className="admin-section">
          <div className="section-header">
            <h2>Recent Orders</h2>
          </div>
          <div className="orders-table">
            {recentOrders.length === 0 ? (
              <p className="empty-state">No orders yet</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Order Number</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order._id}>
                      <td>{order.orderNumber}</td>
                      <td>{order.customerInfo?.name || 'N/A'}</td>
                      <td>Rs. {order.total.toLocaleString()}</td>
                      <td>
                        <span className={`status-badge ${order.status}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="admin-section">
          <div className="section-header">
            <h2>Quick Stats</h2>
          </div>
          <div className="quick-stats">
            <div className="quick-stat-item">
              <span className="quick-stat-label">Delivered Orders</span>
              <span className="quick-stat-value">{completedOrders}</span>
            </div>
            <div className="quick-stat-item">
              <span className="quick-stat-label">Pending Orders</span>
              <span className="quick-stat-value">{pendingOrders}</span>
            </div>
            <div className="quick-stat-item">
              <span className="quick-stat-label">Unread Messages</span>
              <span className="quick-stat-value">{unreadInquiries}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
