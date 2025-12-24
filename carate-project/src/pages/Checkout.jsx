import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ordersAPI } from '../services/api';
import ReviewModal from '../components/ReviewModal';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const subtotal = getCartTotal();
      const shipping = subtotal > 140000 ? 0 : 7000;
      const tax = subtotal * 0.08;
      const total = subtotal + shipping + tax;

      const orderData = {
        customerInfo: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          postalCode: formData.zipCode
        },
        items: cartItems.map(item => ({
          product: item._id || item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        subtotal,
        shipping,
        tax,
        total,
        paymentMethod: 'Card',
        status: 'pending'
      };
      
      const response = await ordersAPI.create(orderData);
      const orderNumber = response.order.orderNumber;
      
      // Store order info for review modal
      setCompletedOrder({
        orderId: response.order._id,
        orderNumber: orderNumber,
        items: cartItems,
      });
      
      // Clear cart
      clearCart();
      
      // Show review modal
      setShowReviewModal(true);
    } catch (err) {
      console.error('Order submission error:', err);
      console.error('Error details:', err.response?.data);
      
      // Display detailed error message
      let errorMessage = 'Failed to place order. Please try again.';
      if (err.response?.data?.error) {
        const error = err.response.data.error;
        if (error.details && Array.isArray(error.details)) {
          errorMessage = error.details.join(', ');
        } else {
          errorMessage = error.message || errorMessage;
        }
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseReviewModal = () => {
    setShowReviewModal(false);
    alert(
      `Order placed successfully!\n\n` +
      `Order Number: ${completedOrder.orderNumber}\n\n` +
      `You can track your order at any time using the "Track Order" link in the navigation menu.`
    );
    navigate('/');
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            {error && (
              <div className="error-message" style={{
                backgroundColor: '#ffe5ec',
                color: '#d32f2f',
                padding: '12px 20px',
                borderRadius: '15px',
                marginBottom: '20px',
                border: '1px solid #ffb6c1'
              }}>
                {error}
              </div>
            )}
            
            <div className="form-section">
              <h2>Shipping Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                    title="Please enter a valid email address (e.g., example@domain.com)"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10,11}"
                    title="Please enter a valid phone number (10-11 digits)"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Zip Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Payment Information</h2>
              <div className="form-group">
                <label>Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </div>

              <div className="form-group">
                <label>Cardholder Name *</label>
                <input
                  type="text"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date *</label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV *</label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? 'Processing Order...' : 'Place Order'}
            </button>
          </form>

          <div className="order-summary">
            <h2>Order Summary</h2>
            
            <div className="summary-items">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p>Qty: {item.quantity}</p>
                  </div>
                  <span className="item-price">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>Rs. {getCartTotal().toLocaleString()}</span>
              </div>
              <div className="total-row">
                <span>Shipping:</span>
                <span>{getCartTotal() > 140000 ? 'FREE' : 'Rs. 7,000'}</span>
              </div>
              <div className="total-row">
                <span>Tax:</span>
                <span>Rs. {(getCartTotal() * 0.08).toLocaleString()}</span>
              </div>
              <div className="total-divider"></div>
              <div className="total-row total-final">
                <span>Total:</span>
                <span>Rs. {(getCartTotal() * 1.08 + (getCartTotal() > 140000 ? 0 : 7000)).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && completedOrder && (
        <ReviewModal
          isOpen={showReviewModal}
          onClose={handleCloseReviewModal}
          orderItems={completedOrder.items}
          orderId={completedOrder.orderId}
        />
      )}
    </div>
  );
};

export default Checkout;
