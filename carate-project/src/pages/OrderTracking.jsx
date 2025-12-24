import { useState } from 'react';
import { ordersAPI } from '../services/api';
import './OrderTracking.css';

const OrderTracking = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setOrder(null);
    setLoading(true);

    try {
      const response = await ordersAPI.trackOrder(trackingNumber);
      setOrder(response.order);
    } catch (err) {
      console.error('Tracking error:', err);
      setError(err.message || 'Order not found. Please check your tracking number.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'processing':
        return '📦';
      case 'shipped':
        return '🚚';
      case 'delivered':
        return '✅';
      case 'cancelled':
        return '❌';
      default:
        return '📋';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#FFC107';
      case 'processing':
        return '#2196F3';
      case 'shipped':
        return '#9C27B0';
      case 'delivered':
        return '#4CAF50';
      case 'cancelled':
        return '#F44336';
      default:
        return '#757575';
    }
  };

  return (
    <div className="order-tracking-page">
      <div className="container">
        <div className="tracking-header">
          <h1>Track Your Order</h1>
          <p>Enter your tracking number to see the status of your order</p>
        </div>

        <div className="tracking-search">
          <form onSubmit={handleSubmit}>
            <div className="search-input-group">
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter tracking number (e.g., TRK-123456)"
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? 'Searching...' : 'Track Order'}
              </button>
            </div>
          </form>

          {error && (
            <div className="error-message">
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          )}
        </div>

        {order && (
          <div className="tracking-results">
            <div className="order-info-card">
              <div className="order-header">
                <div>
                  <h2>Order #{order.orderNumber}</h2>
                  <p className="order-date">
                    Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div className="order-status-badge" style={{ backgroundColor: getStatusColor(order.status) }}>
                  <span>{getStatusIcon(order.status)}</span>
                  <span>{order.status.toUpperCase()}</span>
                </div>
              </div>

              {order.tracking?.estimatedDelivery && (
                <div className="estimated-delivery">
                  <span className="delivery-icon">📅</span>
                  <div>
                    <strong>Estimated Delivery</strong>
                    <p>{new Date(order.tracking.estimatedDelivery).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</p>
                  </div>
                </div>
              )}

              {order.tracking?.carrier && (
                <div className="carrier-info">
                  <span className="carrier-icon">🚚</span>
                  <div>
                    <strong>Carrier</strong>
                    <p>{order.tracking.carrier}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="tracking-timeline">
              <h3>Order Timeline</h3>
              <div className="timeline">
                {order.tracking?.statusHistory?.map((history, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-marker" style={{ backgroundColor: getStatusColor(history.status) }}>
                      {getStatusIcon(history.status)}
                    </div>
                    <div className="timeline-content">
                      <h4>{history.status.charAt(0).toUpperCase() + history.status.slice(1)}</h4>
                      <p className="timeline-note">{history.note}</p>
                      <p className="timeline-date">
                        {new Date(history.date).toLocaleString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-items-card">
              <h3>Order Items</h3>
              <div className="items-list">
                {order.items?.map((item, index) => (
                  <div key={index} className="item-row">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <strong>Total:</strong>
                <strong>Rs. {order.total.toLocaleString()}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
