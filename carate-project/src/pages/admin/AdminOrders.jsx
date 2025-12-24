import { useState, useEffect } from 'react';
import { ordersAPI } from '../../services/api';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingTracking, setEditingTracking] = useState(null);
  const [trackingData, setTrackingData] = useState({
    trackingNumber: '',
    carrier: '',
    estimatedDelivery: '',
    trackingUrl: '',
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await ordersAPI.getAll();
      setOrders(data.orders);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = filterStatus === 'all'
    ? orders
    : orders.filter(o => o.status === filterStatus);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus);
      setOrders(prev =>
        prev.map(o => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
      alert('Order status updated successfully!');
      await fetchOrders(); // Refresh to get updated tracking history
    } catch (err) {
      console.error('Error updating order status:', err);
      alert('Error updating order status: ' + err.message);
    }
  };

  const handleEditTracking = (order) => {
    setEditingTracking(order._id);
    setTrackingData({
      trackingNumber: order.tracking?.trackingNumber || '',
      carrier: order.tracking?.carrier || '',
      estimatedDelivery: order.tracking?.estimatedDelivery 
        ? new Date(order.tracking.estimatedDelivery).toISOString().split('T')[0]
        : '',
      trackingUrl: order.tracking?.trackingUrl || '',
    });
  };

  const handleSaveTracking = async (orderId) => {
    try {
      await ordersAPI.updateStatus(orderId, null, trackingData);
      setEditingTracking(null);
      alert('Tracking information updated successfully!');
      await fetchOrders();
    } catch (err) {
      console.error('Error updating tracking:', err);
      alert('Error updating tracking: ' + err.message);
    }
  };

  return (
    <div className="admin-orders">
      <div className="admin-header">
        <div>
          <h1>Order Management</h1>
          <p>Track and manage customer orders</p>
        </div>
        <div className="filter-buttons">
          <button
            className={filterStatus === 'all' ? 'active' : ''}
            onClick={() => setFilterStatus('all')}
          >
            All ({orders.length})
          </button>
          <button
            className={filterStatus === 'pending' ? 'active' : ''}
            onClick={() => setFilterStatus('pending')}
          >
            Pending ({orders.filter(o => o.status === 'pending').length})
          </button>
          <button
            className={filterStatus === 'processing' ? 'active' : ''}
            onClick={() => setFilterStatus('processing')}
          >
            Processing ({orders.filter(o => o.status === 'processing').length})
          </button>
          <button
            className={filterStatus === 'shipped' ? 'active' : ''}
            onClick={() => setFilterStatus('shipped')}
          >
            Shipped ({orders.filter(o => o.status === 'shipped').length})
          </button>
          <button
            className={filterStatus === 'delivered' ? 'active' : ''}
            onClick={() => setFilterStatus('delivered')}
          >
            Delivered ({orders.filter(o => o.status === 'delivered').length})
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message" style={{ 
          background: '#ffe5e5', 
          color: '#d32f2f', 
          padding: '15px', 
          borderRadius: '15px', 
          marginBottom: '20px' 
        }}>
          Error: {error}
        </div>
      )}

      {loading ? (
        <div className="loading-message" style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading orders...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="empty-state-card">
          <span className="empty-icon">📦</span>
          <h3>No orders found</h3>
          <p>Orders will appear here when customers make purchases</p>
        </div>
      ) : (
        <div className="orders-list">
          {filteredOrders.map(order => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.orderNumber || order._id.slice(-8)}</h3>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="order-status-section">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className={`status-select ${order.status}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="order-body">
                <div className="customer-info">
                  <h4>Customer Information</h4>
                  <p><strong>Name:</strong> {order.customerInfo.name}</p>
                  <p><strong>Email:</strong> {order.customerInfo.email}</p>
                  <p><strong>Phone:</strong> {order.customerInfo.phone}</p>
                  <p><strong>Address:</strong> {order.customerInfo.address}, {order.customerInfo.city}, {order.customerInfo.state}</p>
                  <p><strong>Postal Code:</strong> {order.customerInfo.postalCode}</p>
                </div>

                <div className="tracking-info">
                  <h4>Tracking Information</h4>
                  {editingTracking === order._id ? (
                    <div className="tracking-form">
                      <input
                        type="text"
                        placeholder="Tracking Number"
                        value={trackingData.trackingNumber}
                        onChange={(e) => setTrackingData({...trackingData, trackingNumber: e.target.value})}
                      />
                      <input
                        type="text"
                        placeholder="Carrier (e.g., TCS, Leopards)"
                        value={trackingData.carrier}
                        onChange={(e) => setTrackingData({...trackingData, carrier: e.target.value})}
                      />
                      <input
                        type="date"
                        placeholder="Estimated Delivery"
                        value={trackingData.estimatedDelivery}
                        onChange={(e) => setTrackingData({...trackingData, estimatedDelivery: e.target.value})}
                      />
                      <input
                        type="url"
                        placeholder="Tracking URL"
                        value={trackingData.trackingUrl}
                        onChange={(e) => setTrackingData({...trackingData, trackingUrl: e.target.value})}
                      />
                      <div className="tracking-actions">
                        <button onClick={() => handleSaveTracking(order._id)} className="save-btn">Save</button>
                        <button onClick={() => setEditingTracking(null)} className="cancel-btn">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="tracking-display">
                      {order.tracking?.trackingNumber ? (
                        <>
                          <p><strong>Tracking #:</strong> {order.tracking.trackingNumber}</p>
                          <p><strong>Carrier:</strong> {order.tracking.carrier || 'N/A'}</p>
                          {order.tracking.estimatedDelivery && (
                            <p><strong>Est. Delivery:</strong> {new Date(order.tracking.estimatedDelivery).toLocaleDateString()}</p>
                          )}
                          {order.tracking.trackingUrl && (
                            <p><strong>Track:</strong> <a href={order.tracking.trackingUrl} target="_blank" rel="noopener noreferrer">View Tracking</a></p>
                          )}
                        </>
                      ) : (
                        <p style={{color: '#999'}}>No tracking information yet</p>
                      )}
                      <button onClick={() => handleEditTracking(order)} className="edit-tracking-btn">
                        {order.tracking?.trackingNumber ? 'Edit Tracking' : 'Add Tracking'}
                      </button>
                    </div>
                  )}
                </div>

                <div className="order-items">
                  <h4>Order Items</h4>
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <img src={item.image} alt={item.name} />
                      <div className="item-details">
                        <p className="item-name">{item.name}</p>
                        <p className="item-qty">Qty: {item.quantity}</p>
                      </div>
                      <p className="item-price">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                <div className="order-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>Rs. {order.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>Rs. {order.shipping.toLocaleString()}</span>
                  </div>
                  {order.tax > 0 && (
                    <div className="summary-row">
                      <span>Tax:</span>
                      <span>Rs. {order.tax.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>Rs. {order.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
