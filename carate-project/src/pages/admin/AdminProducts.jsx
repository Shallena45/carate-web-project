import { useState, useEffect } from 'react';
import { productsAPI } from '../../services/api';
import './AdminProducts.css';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Rings',
    material: 'Gold',
    price: '',
    size: '',
    weight: '',
    image: '',
    description: '',
    stock: 10,
    featured: false,
  });

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productsAPI.getAll();
      console.log('Products fetched:', data.products); // Debug log
      setProducts(data.products);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const productData = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      };

      if (editingProduct) {
        await productsAPI.update(editingProduct._id, productData);
        alert('Product updated successfully!');
      } else {
        await productsAPI.create(productData);
        alert('Product added successfully!');
      }

      // Refresh products list
      await fetchProducts();
      handleCancel();
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Error saving product: ' + err.message);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      material: product.material,
      price: product.price,
      size: product.size || '',
      weight: product.weight || '',
      image: product.image,
      description: product.description,
      stock: product.stock,
      featured: product.featured,
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.delete(id);
        alert('Product deleted successfully!');
        await fetchProducts();
      } catch (err) {
        console.error('Error deleting product:', err);
        alert('Error deleting product: ' + err.message);
      }
    }
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'Rings',
      material: 'Gold',
      price: '',
      size: '',
      weight: '',
      image: '',
      description: '',
      stock: 10,
      featured: false,
    });
  };

  return (
    <div className="admin-products">
      <div className="admin-header">
        <div>
          <h1>Product Management</h1>
          <p>Manage your jewelry collection</p>
        </div>
        <button
          className="add-product-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? '✕ Cancel' : '+ Add New Product'}
        </button>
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

      {showAddForm && (
        <div className="product-form-card">
          <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit} className="product-form">
            <div className="form-row">
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Diamond Solitaire Ring"
                  required
                />
              </div>

              <div className="form-group">
                <label>Price (PKR) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g., 697500"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  <option value="Rings">Rings</option>
                  <option value="Necklaces">Necklaces</option>
                  <option value="Earrings">Earrings</option>
                  <option value="Bracelets">Bracelets</option>
                </select>
              </div>

              <div className="form-group">
                <label>Material *</label>
                <select name="material" value={formData.material} onChange={handleChange}>
                  <option value="Gold">Gold</option>
                  <option value="Silver">Silver</option>
                  <option value="Diamond">Diamond</option>
                  <option value="Gemstone">Gemstone</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Stock Quantity *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="e.g., 10"
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    style={{ width: 'auto', margin: 0 }}
                  />
                  <span>Featured Product</span>
                </label>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Size</label>
                <input
                  type="text"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  placeholder="e.g., US 6 (Resizable) or 18 inches"
                />
              </div>

              <div className="form-group">
                <label>Weight</label>
                <input
                  type="text"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="e.g., 3.2g"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Image URL *</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg or /images/products/ring.jpg"
                required
              />
              <small style={{ color: '#A89B9B', fontSize: '12px', marginTop: '5px', display: 'block' }}>
                Use online URL (e.g., Unsplash) or local path (e.g., /images/products/ring.jpg)
              </small>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Describe the product features, materials, and craftsmanship..."
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="button" onClick={handleCancel} className="cancel-btn">
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                {editingProduct ? '✓ Update Product' : '+ Add Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading-message" style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state-card">
          <span className="empty-icon">📦</span>
          <h3>No Products Yet</h3>
          <p>Start by adding your first jewelry product!</p>
        </div>
      ) : (
        <div className="products-list-admin">
          {products.map(product => (
            <div key={product._id} className="product-row-admin">
              <img src={product.image} alt={product.name} className="product-row-image" />
              
              <div className="product-row-info">
                <div className="product-row-main">
                  <h3>{product.name}</h3>
                  {product.featured && <span className="featured-badge-row">⭐ Featured</span>}
                </div>
                <div className="product-row-details">
                  <span className="detail-item">
                    <strong>Category:</strong> {product.category}
                  </span>
                  <span className="detail-item">
                    <strong>Material:</strong> {product.material}
                  </span>
                  <span className="detail-item">
                    <strong>Stock:</strong> {product.stock || 0}
                  </span>
                </div>
              </div>

              <div className="product-row-price">
                <span className="price-label">Price</span>
                <span className="price-value">Rs. {product.price.toLocaleString()}</span>
              </div>

              <div className="product-row-actions">
                <button onClick={() => handleEdit(product)} className="edit-btn-row" title="Edit Product">
                  ✏️ Edit
                </button>
                <button onClick={() => handleDelete(product._id)} className="delete-btn-row" title="Delete Product">
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
