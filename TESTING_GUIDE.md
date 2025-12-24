# 🧪 Complete Testing Guide - CARATÉ Jewelry E-Commerce

## ✅ Current Status
- **Backend**: Running on http://localhost:5000 ✅
- **Frontend**: Running on http://localhost:5173 ✅
- **MongoDB Atlas**: Connected ✅
- **Integration**: 100% Complete ✅

---

## 🎯 Test Scenarios

### 1. Customer Flow - Browse & Shop

#### Test 1.1: Homepage
1. Open http://localhost:5173/
2. ✅ Check: Featured products load from MongoDB
3. ✅ Check: Hero section displays with image on right
4. ✅ Check: All prices show in PKR with comma formatting

#### Test 1.2: Products Page
1. Click "Shop" in navigation
2. ✅ Check: All products load from MongoDB
3. ✅ Check: Filter by category works
4. ✅ Check: Filter by price range works
5. ✅ Check: Search by name works
6. ✅ Check: Sort by price works

#### Test 1.3: Product Details
1. Click any product card
2. ✅ Check: Product details load from MongoDB
3. ✅ Check: Related products show at bottom
4. ✅ Check: "Add to Cart" button works
5. ✅ Check: "Add to Wishlist" button works

#### Test 1.4: Shopping Cart
1. Add 2-3 products to cart
2. Click cart icon in header
3. ✅ Check: Cart items display correctly
4. ✅ Check: Quantity can be increased/decreased
5. ✅ Check: Items can be removed
6. ✅ Check: Subtotal calculates correctly
7. ✅ Check: Free shipping message shows for orders > Rs. 140,000

#### Test 1.5: Checkout & Order Submission (NEW!)
1. Click "Proceed to Checkout" from cart
2. Fill out shipping information:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Phone: +92 300 1234567
   - Address: 123 Main Street
   - City: Karachi
   - State: Sindh
   - Zip: 75500
3. Fill out payment information (dummy data):
   - Card Number: 4111 1111 1111 1111
   - Name: John Doe
   - Expiry: 12/25
   - CVV: 123
4. Click "Place Order"
5. ✅ Check: Loading state shows "Processing Order..."
6. ✅ Check: Success alert appears
7. ✅ Check: Cart is cleared
8. ✅ Check: Redirected to homepage
9. **VERIFY IN ADMIN PANEL**: Order appears in admin orders list

#### Test 1.6: Contact Form (NEW!)
1. Click "Contact" in navigation
2. Fill out the form:
   - Name: Jane Smith
   - Email: jane@example.com
   - Subject: Product Inquiry
   - Message: I'd like to know more about your diamond rings.
3. Click "Send Message"
4. ✅ Check: Loading state shows "Sending..."
5. ✅ Check: Success message appears
6. ✅ Check: Form clears after 3 seconds
7. **VERIFY IN ADMIN PANEL**: Inquiry appears in admin inquiries list

---

### 2. Admin Panel Flow

#### Test 2.1: Admin Login
1. Go to http://localhost:5173/admin/login
2. Enter credentials:
   - Email: admin@carate.com
   - Password: admin123
3. Click "Login"
4. ✅ Check: JWT token stored in localStorage
5. ✅ Check: Redirected to admin dashboard

#### Test 2.2: Admin Dashboard
1. ✅ Check: Total products count displays
2. ✅ Check: Total orders count displays
3. ✅ Check: Pending inquiries count displays
4. ✅ Check: Revenue displays in PKR
5. ✅ Check: Recent orders list shows latest orders

#### Test 2.3: Admin Products - View
1. Click "Products" in sidebar
2. ✅ Check: All products load from MongoDB
3. ✅ Check: Product cards show image, name, price, stock
4. ✅ Check: Edit and Delete buttons visible

#### Test 2.4: Admin Products - Add New
1. Click "Add New Product" button
2. Fill out the form:
   - Name: Test Ring
   - Description: Beautiful test ring
   - Price: 50000
   - Category: Rings
   - Stock: 10
   - Image URL: https://images.unsplash.com/photo-1605100804763-247f67b3557e
   - Featured: Check the box
3. Click "Add Product"
4. ✅ Check: Success message appears
5. ✅ Check: New product appears in list
6. ✅ Check: Product visible on customer Products page

#### Test 2.5: Admin Products - Edit
1. Click "Edit" on any product
2. Change the price to a new value
3. Click "Update Product"
4. ✅ Check: Success message appears
5. ✅ Check: Price updated in list
6. ✅ Check: Price updated on customer site

#### Test 2.6: Admin Products - Delete
1. Click "Delete" on the test product
2. Confirm deletion
3. ✅ Check: Product removed from list
4. ✅ Check: Product removed from customer site

#### Test 2.7: Admin Orders - View & Update
1. Click "Orders" in sidebar
2. ✅ Check: Order from Test 1.5 appears in list
3. ✅ Check: Customer details display correctly
4. ✅ Check: Order items show with images and prices
5. ✅ Check: Total amount matches checkout
6. Click "Update Status" dropdown
7. Change status to "processing"
8. ✅ Check: Status updates successfully
9. ✅ Check: Status badge color changes

#### Test 2.8: Admin Inquiries - View & Delete
1. Click "Inquiries" in sidebar
2. ✅ Check: Inquiry from Test 1.6 appears in list
3. ✅ Check: Customer name, email, subject display
4. ✅ Check: Message content shows
5. ✅ Check: Date displays correctly
6. Click "Delete" button
7. Confirm deletion
8. ✅ Check: Inquiry removed from list

---

## 🔍 API Testing (Optional - Using Browser Console)

### Test API Endpoints Directly

Open browser console (F12) and run these commands:

```javascript
// Test 1: Get all products
fetch('http://localhost:5000/api/products')
  .then(r => r.json())
  .then(console.log);

// Test 2: Search products
fetch('http://localhost:5000/api/products/search?q=ring')
  .then(r => r.json())
  .then(console.log);

// Test 3: Create order (replace with actual product ID)
fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerName: 'Test Customer',
    email: 'test@example.com',
    phone: '+92 300 1234567',
    shippingAddress: {
      address: '123 Test St',
      city: 'Karachi',
      state: 'Sindh',
      zipCode: '75500'
    },
    items: [{
      product: 'PRODUCT_ID_HERE',
      name: 'Test Product',
      price: 50000,
      quantity: 1,
      image: 'https://example.com/image.jpg'
    }],
    subtotal: 50000,
    shipping: 7000,
    tax: 4000,
    total: 61000
  })
})
  .then(r => r.json())
  .then(console.log);

// Test 4: Create inquiry
fetch('http://localhost:5000/api/inquiries', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    subject: 'Test Subject',
    message: 'Test message content'
  })
})
  .then(r => r.json())
  .then(console.log);
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "Failed to fetch" errors
**Cause**: Backend not running
**Solution**: 
```bash
cd backend
npm run dev
```

### Issue 2: Products not loading
**Cause**: MongoDB not connected or database empty
**Solution**: 
1. Check backend console for MongoDB connection message
2. If database is empty, run: `cd backend && npm run seed`

### Issue 3: "401 Unauthorized" in admin panel
**Cause**: Not logged in or token expired
**Solution**: 
1. Go to http://localhost:5173/admin/login
2. Login with admin@carate.com / admin123

### Issue 4: Orders/Inquiries not appearing
**Cause**: API call failed or data not saved
**Solution**: 
1. Check browser console for errors
2. Check backend console for errors
3. Verify MongoDB connection is active

### Issue 5: Images not loading
**Cause**: Invalid image URLs
**Solution**: 
1. Use valid Unsplash URLs
2. Or save images to `public/images/products/` folder
3. Use path: `/images/products/filename.jpg`

---

## ✅ Final Checklist

Before submitting your project, verify:

- [ ] Backend runs without errors
- [ ] Frontend runs without errors
- [ ] MongoDB Atlas is connected
- [ ] All 8 products are seeded
- [ ] Can browse products on customer site
- [ ] Can add products to cart
- [ ] Can place an order (saves to MongoDB)
- [ ] Can submit contact form (saves to MongoDB)
- [ ] Can login to admin panel
- [ ] Can add/edit/delete products in admin
- [ ] Can view and update orders in admin
- [ ] Can view and delete inquiries in admin
- [ ] All prices display in PKR with commas
- [ ] UI uses soft pink, gold, and white theme
- [ ] All containers have rounded corners
- [ ] No console errors in browser
- [ ] No errors in backend terminal

---

## 📸 Screenshots to Take

For your project documentation, take screenshots of:

1. Homepage with featured products
2. Products page with filters
3. Product details page
4. Shopping cart
5. Checkout page
6. Contact page
7. Admin login
8. Admin dashboard
9. Admin products page
10. Admin orders page
11. Admin inquiries page
12. MongoDB Atlas dashboard showing collections

---

## 🎉 Congratulations!

Your MERN stack e-commerce application is fully functional with:
- ✅ React frontend (10+ pages)
- ✅ Express.js backend (15 REST routes)
- ✅ MongoDB Atlas database (4 collections)
- ✅ JWT authentication
- ✅ Full CRUD operations
- ✅ Professional UI design
- ✅ Complete integration

Ready for deployment! 🚀
