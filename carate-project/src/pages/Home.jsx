import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { productsAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const data = await productsAPI.search({ featured: true });
        setFeaturedProducts(data.products.slice(0, 4));
      } catch (err) {
        console.error('Error fetching featured products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1920&q=80" 
            alt="Elegant Jewelry Collection" 
            className="hero-bg-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <p className="hero-subtitle">Our Exclusive Collection</p>
          <h1 className="hero-title">
            THE NEW RIVARAA
            <br />
            <span className="hero-title-highlight">COLLECTION</span>
          </h1>
          <p className="hero-description">
            Your one-stop-shop for exquisite jewelry pieces that are perfect for
            any occasion. Explore our exclusive collection handcrafted with the
            finest materials to ensure both quality and beauty.
          </p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="feature-grid">
            <div className="feature-item">
              <span className="feature-icon">✨</span>
              <h3>Premium Quality</h3>
              <p>Handcrafted with finest materials</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🚚</span>
              <h3>Free Shipping</h3>
              <p>On orders over $500</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔒</span>
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">↩️</span>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <h2 className="section-title">Featured Collection</h2>
          
          {loading && (
            <div className="loading-message">Loading featured products...</div>
          )}
          
          {error && (
            <div className="error-message">
              Failed to load products. Please try again later.
            </div>
          )}
          
          {!loading && !error && featuredProducts.length > 0 && (
            <>
              <div className="products-grid">
                {featuredProducts.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              <div className="view-all">
                <Link to="/products" className="view-all-btn">View All Products</Link>
              </div>
            </>
          )}
          
          {!loading && !error && featuredProducts.length === 0 && (
            <div className="no-products-message">No featured products available.</div>
          )}
        </div>
      </section>

      <section className="categories">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            <Link to="/products?category=Rings" className="category-card">
              <div className="category-image">💍</div>
              <h3>Rings</h3>
            </Link>
            <Link to="/products?category=Necklaces" className="category-card">
              <div className="category-image">📿</div>
              <h3>Necklaces</h3>
            </Link>
            <Link to="/products?category=Earrings" className="category-card">
              <div className="category-image">👂</div>
              <h3>Earrings</h3>
            </Link>
            <Link to="/products?category=Bracelets" className="category-card">
              <div className="category-image">⌚</div>
              <h3>Bracelets</h3>
            </Link>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p>"Absolutely stunning jewelry! The quality exceeded my expectations."</p>
              <div className="testimonial-author">
                <strong>Sarah Johnson</strong>
                <span>⭐⭐⭐⭐⭐</span>
              </div>
            </div>
            <div className="testimonial-card">
              <p>"Fast shipping and beautiful packaging. Will definitely order again!"</p>
              <div className="testimonial-author">
                <strong>Michael Chen</strong>
                <span>⭐⭐⭐⭐⭐</span>
              </div>
            </div>
            <div className="testimonial-card">
              <p>"The custom jewelry service is amazing. They brought my vision to life!"</p>
              <div className="testimonial-author">
                <strong>Emma Davis</strong>
                <span>⭐⭐⭐⭐⭐</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
