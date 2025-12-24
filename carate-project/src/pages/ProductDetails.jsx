import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUser } from '../context/UserContext';
import { productsAPI, reviewsAPI } from '../services/api';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useUser();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productsAPI.getById(id);
        setProduct(data.product);
        
        // Fetch related products
        if (data.product) {
          const relatedData = await productsAPI.search({ category: data.product.category });
          setRelatedProducts(
            relatedData.products
              .filter(p => p._id !== data.product._id)
              .slice(0, 4)
          );
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!product) return;
      
      try {
        setReviewsLoading(true);
        const data = await reviewsAPI.getProductReviews(product._id || product.id);
        setReviews(data.reviews || []);
        setAverageRating(parseFloat(data.averageRating) || 0);
      } catch (err) {
        console.error('Error fetching reviews:', err);
      } finally {
        setReviewsLoading(false);
      }
    };

    fetchReviews();
  }, [product]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Loading product...</h2>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Back to Products
        </button>
      </div>
    );
  }

  const productId = product._id || product.id;

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert('Please login or sign up to add items to your cart!');
      navigate('/login');
      return;
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart({ ...product, id: productId });
    }
  };

  const handleAddToWishlist = () => {
    if (!isAuthenticated) {
      alert('Please login or sign up to add items to your wishlist!');
      navigate('/login');
      return;
    }
    
    addToWishlist({ ...product, id: productId });
  };

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setZoomPosition({ x, y });
  };

  return (
    <div className="product-details-page">
      <div className="container">
        <div className="product-details">
          <div className="product-images">
            <div 
              className={`image-container ${isZoomed ? 'zoomed' : ''}`}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="main-image"
                style={isZoomed ? {
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  transform: 'scale(2)'
                } : {}}
              />
            </div>
            <p className="zoom-hint">Hover to zoom</p>
          </div>

          <div className="product-info-section">
            <span className="product-category-badge">{product.material}</span>
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-rating-section">
              <div className="rating-stars-display">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={star <= Math.round(averageRating) ? 'star filled' : 'star'}>
                    ★
                  </span>
                ))}
              </div>
              <span className="rating-number">{averageRating > 0 ? averageRating.toFixed(1) : 'No ratings yet'}</span>
              {reviews.length > 0 && (
                <span className="rating-count">({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
              )}
            </div>

            <div className="product-price-section">
              <span className="price">Rs. {product.price.toLocaleString()}</span>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-actions">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <button className="btn-add-to-cart" onClick={handleAddToCart}>
                Add to Cart
              </button>

              <button
                className={`btn-wishlist ${isInWishlist(productId) ? 'active' : ''}`}
                onClick={handleAddToWishlist}
              >
                ♥
              </button>
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <strong>Category:</strong> {product.category}
              </div>
              <div className="meta-item">
                <strong>Material:</strong> {product.material}
              </div>
              <div className="meta-item">
                <strong>Size:</strong> {product.size || 'Adjustable / One Size'}
              </div>
              <div className="meta-item">
                <strong>Weight:</strong> {product.weight || 'N/A'}
              </div>
              <div className="meta-item">
                <strong>Stock:</strong> {product.stock > 0 ? `${product.stock} Available` : 'In Stock'}
              </div>
            </div>
          </div>
        </div>

        <div className="product-tabs">
          <div className="tabs-header">
            <button
              className={activeTab === 'description' ? 'active' : ''}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button
              className={activeTab === 'reviews' ? 'active' : ''}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews
            </button>
            <button
              className={activeTab === 'shipping' ? 'active' : ''}
              onClick={() => setActiveTab('shipping')}
            >
              Shipping Info
            </button>
          </div>

          <div className="tabs-content">
            {activeTab === 'description' && (
              <div className="tab-panel">
                <h3>Product Description</h3>
                <p>{product.description}</p>
                <p>This exquisite piece is crafted with the finest materials and attention to detail. Perfect for special occasions or everyday elegance.</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="tab-panel">
                <div className="reviews-summary">
                  <div className="rating-overview">
                    <div className="average-rating">
                      <span className="rating-number">{averageRating.toFixed(1)}</span>
                      <div className="stars-display">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className={star <= Math.round(averageRating) ? 'star filled' : 'star'}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="review-count">Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>

                <div className="reviews-list">
                  {reviewsLoading ? (
                    <p>Loading reviews...</p>
                  ) : reviews.length === 0 ? (
                    <div className="no-reviews">
                      <p>No reviews yet. Be the first to review this product!</p>
                    </div>
                  ) : (
                    reviews.map((review) => (
                      <div key={review._id} className="review-item">
                        <div className="review-header">
                          <div>
                            <strong>{review.userName}</strong>
                            {review.verified && <span className="verified-badge">✓ Verified Purchase</span>}
                          </div>
                          <div className="review-stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star} className={star <= review.rating ? 'star filled' : 'star'}>
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="review-comment">{review.comment}</p>
                        <small className="review-date">
                          {new Date(review.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </small>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="tab-panel">
                <h3>Shipping Information</h3>
                <p>Free shipping on orders over $500</p>
                <p>Standard delivery: 5-7 business days</p>
                <p>Express delivery: 2-3 business days</p>
              </div>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2>You May Also Like</h2>
            <div className="related-grid">
              {relatedProducts.map(p => (
                <div key={p._id} className="related-item" onClick={() => navigate(`/product/${p._id}`)}>
                  <img src={p.image} alt={p.name} />
                  <h4>{p.name}</h4>
                  <span>Rs. {p.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
