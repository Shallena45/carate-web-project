import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="empty-wishlist">
        <div className="container">
          <span className="empty-icon">♥</span>
          <h2>Your Wishlist is Empty</h2>
          <p>Save your favorite jewelry pieces here!</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1>My Wishlist</h1>
        <p className="wishlist-count">{wishlistItems.length} items</p>

        <div className="wishlist-grid">
          {wishlistItems.map(item => (
            <div key={item.id} className="wishlist-item">
              <Link to={`/product/${item.id}`} className="wishlist-item-link">
                <img src={item.image} alt={item.name} />
              </Link>
              
              <button
                className="remove-btn"
                onClick={() => removeFromWishlist(item.id)}
              >
                ✕
              </button>

              <div className="wishlist-item-info">
                <span className="item-category">{item.material}</span>
                <h3>{item.name}</h3>
                <div className="item-rating">
                  <span>⭐ {item.rating}</span>
                  <span>({item.reviews})</span>
                </div>
                <div className="item-footer">
                  <span className="item-price">Rs. {item.price.toLocaleString()}</span>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
