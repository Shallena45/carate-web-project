import { useState } from 'react';
import { customRequestsAPI } from '../services/api';
import './CustomJewelry.css';

const CustomJewelry = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Ring',
    material: '',
    gemstone: '',
    size: '',
    budgetMin: '',
    budgetMax: '',
    description: '',
    inspiration: '',
    occasion: '',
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
      const requestData = {
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        designDetails: {
          type: formData.type,
          material: formData.material,
          gemstone: formData.gemstone || 'None',
          size: formData.size || 'To be determined',
          budget: {
            min: parseFloat(formData.budgetMin),
            max: parseFloat(formData.budgetMax),
          },
          description: formData.description,
          inspiration: formData.inspiration,
          occasion: formData.occasion || 'Personal',
        },
      };

      await customRequestsAPI.create(requestData);
      setSubmitted(true);
      
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          type: 'Ring',
          material: '',
          gemstone: '',
          size: '',
          budgetMin: '',
          budgetMax: '',
          description: '',
          inspiration: '',
          occasion: '',
        });
      }, 5000);
    } catch (err) {
      console.error('Custom request error:', err);
      setError(err.message || 'Failed to submit request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="custom-jewelry-page">
      <div className="custom-hero">
        <div className="container">
          <h1>Create Your Dream Jewelry</h1>
          <p>Let us bring your vision to life with our bespoke jewelry design service</p>
        </div>
      </div>

      <div className="container">
        <div className="custom-content">
          <div className="custom-info-section">
            <div className="info-card">
              <span className="info-icon">✨</span>
              <h3>Personalized Design</h3>
              <p>Work with our expert designers to create a unique piece that reflects your style and story</p>
            </div>

            <div className="info-card">
              <span className="info-icon">💎</span>
              <h3>Premium Materials</h3>
              <p>Choose from the finest gold, platinum, diamonds, and gemstones for your custom piece</p>
            </div>

            <div className="info-card">
              <span className="info-icon">🎨</span>
              <h3>Expert Craftsmanship</h3>
              <p>Our skilled artisans bring decades of experience to every custom creation</p>
            </div>

            <div className="info-card">
              <span className="info-icon">⏱️</span>
              <h3>Timely Delivery</h3>
              <p>Receive your custom piece within 4-6 weeks, with updates throughout the process</p>
            </div>
          </div>

          <div className="custom-form-section">
            <h2>Request a Custom Design</h2>
            <p className="form-subtitle">Fill out the form below and our team will contact you within 24 hours</p>

            {submitted && (
              <div className="success-message">
                ✓ Thank you! Your custom design request has been submitted successfully. We'll contact you soon!
              </div>
            )}

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <form className="custom-form" onSubmit={handleSubmit}>
              <div className="form-section">
                <h3>Your Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="03001234567"
                    required
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Design Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="type">Jewelry Type *</label>
                    <select
                      id="type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="Ring">Ring</option>
                      <option value="Necklace">Necklace</option>
                      <option value="Earrings">Earrings</option>
                      <option value="Bracelet">Bracelet</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="material">Preferred Material *</label>
                    <input
                      type="text"
                      id="material"
                      name="material"
                      value={formData.material}
                      onChange={handleChange}
                      placeholder="e.g., 18k Gold, Platinum, Silver"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="gemstone">Gemstone Preference</label>
                    <input
                      type="text"
                      id="gemstone"
                      name="gemstone"
                      value={formData.gemstone}
                      onChange={handleChange}
                      placeholder="e.g., Diamond, Sapphire, Emerald"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="size">Size (if applicable)</label>
                    <input
                      type="text"
                      id="size"
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      placeholder="e.g., Ring size 7, 18 inches"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="budgetMin">Budget Range (PKR) *</label>
                    <div className="budget-inputs">
                      <input
                        type="number"
                        id="budgetMin"
                        name="budgetMin"
                        value={formData.budgetMin}
                        onChange={handleChange}
                        placeholder="Min: 50,000"
                        min="0"
                        required
                      />
                      <span className="budget-separator">to</span>
                      <input
                        type="number"
                        id="budgetMax"
                        name="budgetMax"
                        value={formData.budgetMax}
                        onChange={handleChange}
                        placeholder="Max: 500,000"
                        min="0"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="occasion">Occasion</label>
                  <input
                    type="text"
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    placeholder="e.g., Engagement, Anniversary, Birthday"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">Design Description *</label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Describe your dream piece in detail. Include style preferences, specific features, and any must-have elements..."
                    maxLength="2000"
                    required
                  ></textarea>
                  <span className="char-count">{formData.description.length}/2000</span>
                </div>

                <div className="form-group">
                  <label htmlFor="inspiration">Inspiration & References</label>
                  <textarea
                    id="inspiration"
                    name="inspiration"
                    value={formData.inspiration}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Share any inspiration, reference images you've seen, or styles you admire..."
                    maxLength="1000"
                  ></textarea>
                  <span className="char-count">{formData.inspiration.length}/1000</span>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Submitting Request...' : 'Submit Custom Design Request'}
              </button>

              <p className="form-note">
                * Required fields. We'll review your request and contact you within 24 hours with a quote and timeline.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomJewelry;
