import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUser } from '../context/UserContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useUser();
  const navigate = useNavigate();
  
  // Use _id from MongoDB or fallback to id
  const productId = product._id || product.id;

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      alert('Please login or sign up to add items to your wishlist!');
      navigate('/login');
      return;
    }
    
    if (isInWishlist(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist({ ...product, id: productId });
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      alert('Please login or sign up to add items to your cart!');
      navigate('/login');
      return;
    }
    
    addToCart({ ...product, id: productId });
  };

  return (
    <div className="product-card">
      <Link to={`/product/${productId}`} className="product-link">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          <button 
            className={`wishlist-btn ${isInWishlist(productId) ? 'active' : ''}`}
            onClick={handleWishlistToggle}
          >
            ♥
          </button>
        </div>
        <div className="product-info">
          <span className="product-category">{product.material}</span>
          <h3 className="product-name">{product.name}</h3>
          {product.rating > 0 && (
            <div className="product-rating">
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={star <= Math.round(product.rating) ? 'star filled' : 'star'}>
                    ★
                  </span>
                ))}
              </div>
              <span className="rating-value">{product.rating.toFixed(1)}</span>
              {product.reviewCount > 0 && (
                <span className="review-count">({product.reviewCount})</span>
              )}
            </div>
          )}
          <div className="product-footer">
            <span className="product-price">Rs. {product.price.toLocaleString()}</span>
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
