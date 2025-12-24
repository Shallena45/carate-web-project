import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AdminProvider } from './context/AdminContext';
import { UserProvider } from './context/UserContext';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Login from './pages/Login';
import About from './pages/About';
import Blog from './pages/Blog';
import OrderTracking from './pages/OrderTracking';
import CustomJewelry from './pages/CustomJewelry';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOverview from './pages/admin/AdminOverview';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminInquiries from './pages/admin/AdminInquiries';
import AdminCustomRequests from './pages/admin/AdminCustomRequests';
import './App.css';

function App() {
  return (
    <Router>
      <UserProvider>
        <AdminProvider>
          <CartProvider>
            <WishlistProvider>
              <Routes>
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminDashboard />}>
                  <Route index element={<AdminOverview />} />
                  <Route path="dashboard" element={<AdminOverview />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="inquiries" element={<AdminInquiries />} />
                  <Route path="custom-requests" element={<AdminCustomRequests />} />
                </Route>

                {/* Customer Routes */}
                <Route
                  path="/*"
                  element={
                    <div className="app">
                      <Header />
                      <main className="main-content">
                        <Routes>
                          <Route path="/" element={<Home />} />
                          <Route path="/products" element={<Products />} />
                          <Route path="/product/:id" element={<ProductDetails />} />
                          <Route path="/about" element={<About />} />
                          <Route path="/blog" element={<Blog />} />
                          <Route path="/contact" element={<Contact />} />
                          <Route path="/login" element={<Login />} />
                          <Route path="/track-order" element={<OrderTracking />} />
                          <Route path="/custom-jewelry" element={<CustomJewelry />} />
                          
                          {/* Protected Routes - Require Login */}
                          <Route path="/cart" element={
                            <ProtectedRoute>
                              <Cart />
                            </ProtectedRoute>
                          } />
                          <Route path="/wishlist" element={
                            <ProtectedRoute>
                              <Wishlist />
                            </ProtectedRoute>
                          } />
                          <Route path="/checkout" element={
                            <ProtectedRoute>
                              <Checkout />
                            </ProtectedRoute>
                          } />
                        </Routes>
                      </main>
                      <Footer />
                    </div>
                  }
                />
              </Routes>
            </WishlistProvider>
          </CartProvider>
        </AdminProvider>
      </UserProvider>
    </Router>
  );
}

export default App;
