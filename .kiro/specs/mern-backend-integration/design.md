# Design Document: MERN Stack Backend Integration for CARATÉ

## Overview

This design document outlines the architecture and implementation details for transforming the CARATÉ jewelry e-commerce application from a frontend-only React application into a complete MERN stack solution. The design focuses on creating a robust Express.js backend with MongoDB database integration while maintaining the existing React frontend functionality.

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer (React)                     │
│  - Pages (Home, Products, Cart, Checkout, Admin, etc.)     │
│  - Components (Header, Footer, ProductCard)                 │
│  - Context (Cart, Wishlist, Admin)                          │
│  - API Service Layer (fetch/axios)                          │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/HTTPS (REST API)
                       │ JSON Data Exchange
┌──────────────────────▼──────────────────────────────────────┐
│                   Server Layer (Express.js)                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Middleware Layer                                       │ │
│  │  - CORS, Body Parser, Error Handler, JWT Auth         │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Routes Layer                                           │ │
│  │  - /api/products  - /api/orders  - /api/inquiries     │ │
│  │  - /api/auth      - /api/health                        │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Controllers Layer                                      │ │
│  │  - Business Logic - Validation - Error Handling        │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Models Layer (Mongoose)                                │ │
│  │  - Product Schema - Order Schema - Inquiry Schema      │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────┘
                       │ Mongoose ODM
                       │ MongoDB Protocol
┌──────────────────────▼──────────────────────────────────────┐
│              Database Layer (MongoDB Atlas)                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Products    │  │   Orders     │  │  Inquiries   │     │
│  │  Collection  │  │  Collection  │  │  Collection  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

**Frontend:**
- React 19.2.0
- React Router DOM 7.10.0
- Vite (Build tool)
- CSS3 (Custom styling)

**Backend:**
- Node.js (Runtime)
- Express.js 4.x (Web framework)
- Mongoose 8.x (MongoDB ODM)
- JWT (jsonwebtoken) for authentication
- bcryptjs for password hashing
- cors for cross-origin requests
- dotenv for environment variables

**Database:**
- MongoDB Atlas (Cloud database)

**Deployment:**
- Frontend: Netlify or Vercel
- Backend: Render or Railway
- Database: MongoDB Atlas

## Components and Interfaces

### Backend Folder Structure

```
backend/
├── server.js                 # Entry point
├── .env                      # Environment variables
├── .gitignore               # Git ignore file
├── package.json             # Dependencies
├── config/
│   └── db.js                # MongoDB connection
├── models/
│   ├── Product.js           # Product schema
│   ├── Order.js             # Order schema
│   ├── Inquiry.js           # Inquiry schema
│   └── Admin.js             # Admin user schema
├── routes/
│   ├── products.js          # Product routes
│   ├── orders.js            # Order routes
│   ├── inquiries.js         # Inquiry routes
│   └── auth.js              # Authentication routes
├── controllers/
│   ├── productController.js # Product logic
│   ├── orderController.js   # Order logic
│   ├── inquiryController.js # Inquiry logic
│   └── authController.js    # Auth logic
└── middleware/
    ├── auth.js              # JWT verification
    └── errorHandler.js      # Error handling
```

### API Endpoints Specification

#### Products API

```
GET    /api/products              # Get all products
GET    /api/products/search       # Search/filter products
GET    /api/products/:id          # Get single product
POST   /api/products              # Create product (Admin only)
PUT    /api/products/:id          # Update product (Admin only)
DELETE /api/products/:id          # Delete product (Admin only)
```

#### Orders API

```
GET    /api/orders                # Get all orders (Admin only)
GET    /api/orders/:id            # Get single order
POST   /api/orders                # Create new order
PUT    /api/orders/:id            # Update order status (Admin only)
```

#### Inquiries API

```
GET    /api/inquiries             # Get all inquiries (Admin only)
GET    /api/inquiries/:id         # Get single inquiry (Admin only)
POST   /api/inquiries             # Create new inquiry
DELETE /api/inquiries/:id         # Delete inquiry (Admin only)
```

#### Authentication API

```
POST   /api/auth/login            # Admin login
GET    /api/auth/verify           # Verify JWT token
```

#### Health Check

```
GET    /api/health                # Server health check
```

## Data Models

### Product Schema

```javascript
{
  name: String (required, trim),
  description: String (required),
  price: Number (required, min: 0),
  category: String (required, enum: ['Rings', 'Necklaces', 'Earrings', 'Bracelets']),
  material: String (required),
  image: String (required, URL),
  stock: Number (default: 0, min: 0),
  featured: Boolean (default: false),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Order Schema

```javascript
{
  orderNumber: String (auto-generated, unique),
  customerInfo: {
    name: String (required, trim),
    email: String (required, lowercase, email format),
    phone: String (required),
    address: String (required),
    city: String (required),
    postalCode: String (required)
  },
  items: [{
    product: ObjectId (ref: 'Product', required),
    name: String (required),
    price: Number (required),
    quantity: Number (required, min: 1),
    image: String
  }],
  subtotal: Number (required, min: 0),
  shipping: Number (required, min: 0),
  total: Number (required, min: 0),
  status: String (enum: ['pending', 'processing', 'shipped', 'completed', 'cancelled'], default: 'pending'),
  paymentMethod: String (default: 'Cash on Delivery'),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Inquiry Schema

```javascript
{
  name: String (required, trim),
  email: String (required, lowercase, email format),
  subject: String (required, trim),
  message: String (required),
  status: String (enum: ['new', 'read', 'responded'], default: 'new'),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Admin Schema

```javascript
{
  email: String (required, unique, lowercase),
  password: String (required, hashed with bcrypt),
  name: String (required),
  role: String (default: 'admin'),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: API Response Consistency
*For any* API endpoint, when a request is successful, the response SHALL include a consistent structure with status code, data, and optional message fields.
**Validates: Requirements 1.9, 3.9, 4.9**

### Property 2: Database Connection Idempotence
*For any* server restart, connecting to MongoDB Atlas multiple times SHALL result in a single active connection without errors.
**Validates: Requirements 2.1, 2.3**

### Property 3: Product CRUD Completeness
*For any* product created via POST /api/products, that product SHALL be retrievable via GET /api/products/:id, updatable via PUT /api/products/:id, and deletable via DELETE /api/products/:id.
**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

### Property 4: Order Data Integrity
*For any* order created, the total amount SHALL equal the sum of (subtotal + shipping), and subtotal SHALL equal the sum of all item prices multiplied by their quantities.
**Validates: Requirements 4.7**

### Property 5: Validation Error Responses
*For any* API request with invalid data, the server SHALL return a 400 status code with a descriptive error message in JSON format.
**Validates: Requirements 6.1, 6.2, 6.5**

### Property 6: Authentication Token Verification
*For any* protected route request, if the JWT token is invalid or missing, the server SHALL return a 401 unauthorized status code.
**Validates: Requirements 9.4, 9.6**

### Property 7: Search Filter Accuracy
*For any* search query with filters, all returned products SHALL match ALL specified filter criteria (category, price range, search term).
**Validates: Requirements 8.2, 8.3, 8.4, 8.5**

### Property 8: Email Format Validation
*For any* request containing an email field (orders, inquiries), the email SHALL match the standard email format pattern before being stored in the database.
**Validates: Requirements 5.6, 6.9**

### Property 9: Resource Not Found Handling
*For any* GET, PUT, or DELETE request with a non-existent ID, the API SHALL return a 404 status code with an appropriate error message.
**Validates: Requirements 6.3**

### Property 10: CORS Configuration
*For any* request from the frontend origin, the backend SHALL include appropriate CORS headers allowing the request to proceed.
**Validates: Requirements 1.3, 10.6**

### Property 11: Environment Variable Security
*For any* sensitive configuration (database URL, JWT secret), the value SHALL be loaded from environment variables and never hardcoded in source files.
**Validates: Requirements 2.2, 10.3**

### Property 12: Order Number Uniqueness
*For any* two orders created, their order numbers SHALL be unique and follow a consistent format (e.g., ORD-timestamp-random).
**Validates: Requirements 4.3**

## Error Handling

### Error Response Format

All errors will follow a consistent JSON structure:

```javascript
{
  success: false,
  error: {
    message: "Human-readable error message",
    code: "ERROR_CODE",
    details: {} // Optional additional details
  }
}
```

### HTTP Status Codes

- **200 OK**: Successful GET, PUT, DELETE
- **201 Created**: Successful POST
- **400 Bad Request**: Validation errors, invalid input
- **401 Unauthorized**: Missing or invalid authentication
- **403 Forbidden**: Valid auth but insufficient permissions
- **404 Not Found**: Resource doesn't exist
- **500 Internal Server Error**: Server-side errors

### Error Handling Strategy

1. **Validation Errors**: Caught at controller level, return 400 with field-specific messages
2. **Database Errors**: Caught in try-catch blocks, logged, return 500 with generic message
3. **Authentication Errors**: Caught in middleware, return 401 or 403
4. **Not Found Errors**: Checked explicitly, return 404
5. **Unhandled Errors**: Caught by global error handler middleware

## Testing Strategy

### Unit Testing

**Focus Areas:**
- Model validation (Mongoose schema validation)
- Controller functions (business logic)
- Utility functions (order number generation, email validation)
- Middleware (JWT verification, error handling)

**Example Unit Tests:**
- Test Product model rejects invalid price (negative numbers)
- Test Order model calculates total correctly
- Test email validation regex matches valid/invalid emails
- Test JWT middleware rejects expired tokens

### Integration Testing

**Focus Areas:**
- API endpoint responses
- Database operations
- Authentication flow
- Error handling across layers

**Example Integration Tests:**
- POST /api/products creates product in database
- GET /api/products returns all products
- PUT /api/orders/:id updates order status
- DELETE /api/inquiries/:id removes inquiry from database

### Property-Based Testing

**Configuration:**
- Minimum 100 iterations per property test
- Use appropriate PBT library (fast-check for JavaScript)
- Tag each test with feature name and property number

**Property Test Examples:**

```javascript
// Property 4: Order Data Integrity
test('Feature: mern-backend-integration, Property 4: Order total equals subtotal + shipping', () => {
  fc.assert(
    fc.property(
      fc.array(orderItemArbitrary, { minLength: 1 }),
      fc.nat(10000),
      (items, shipping) => {
        const subtotal = items.reduce((sum, item) => 
          sum + (item.price * item.quantity), 0);
        const order = createOrder(items, shipping);
        return order.total === subtotal + shipping;
      }
    ),
    { numRuns: 100 }
  );
});

// Property 7: Search Filter Accuracy
test('Feature: mern-backend-integration, Property 7: Filtered products match all criteria', () => {
  fc.assert(
    fc.property(
      fc.array(productArbitrary),
      fc.record({
        category: fc.constantFrom('Rings', 'Necklaces', 'Earrings', 'Bracelets'),
        minPrice: fc.nat(100000),
        maxPrice: fc.nat(1000000)
      }),
      (products, filters) => {
        const filtered = filterProducts(products, filters);
        return filtered.every(p => 
          p.category === filters.category &&
          p.price >= filters.minPrice &&
          p.price <= filters.maxPrice
        );
      }
    ),
    { numRuns: 100 }
  );
});
```

### Manual Testing with Postman

**Test Collections:**
1. **Products Collection**: Test all CRUD operations
2. **Orders Collection**: Test order creation and status updates
3. **Inquiries Collection**: Test inquiry submission and retrieval
4. **Authentication Collection**: Test login and protected routes
5. **Search Collection**: Test various filter combinations

**Documentation Requirements:**
- Export Postman collection JSON
- Include screenshots of successful requests
- Include screenshots of error scenarios
- Document expected vs actual responses

### Testing Tools

- **Jest**: Unit and integration testing
- **Supertest**: HTTP assertion library for API testing
- **fast-check**: Property-based testing library
- **Postman**: Manual API testing and documentation
- **MongoDB Memory Server**: In-memory database for testing

## Frontend Integration

### API Service Layer

Create a centralized API service to handle all backend communication:

```javascript
// src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
  // Products
  getProducts: async () => {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
  },
  
  searchProducts: async (filters) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/products/search?${params}`);
    return response.json();
  },
  
  // Orders
  createOrder: async (orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    return response.json();
  },
  
  // Inquiries
  createInquiry: async (inquiryData) => {
    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiryData)
    });
    return response.json();
  },
  
  // Admin Auth
  adminLogin: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  }
};
```

### State Management Updates

**Replace localStorage with API calls:**

1. **Products**: Fetch from API instead of local data file
2. **Orders**: POST to API instead of localStorage
3. **Inquiries**: POST to API instead of localStorage
4. **Admin Auth**: Use JWT tokens instead of hardcoded credentials

### Loading and Error States

Add loading and error handling to all components making API calls:

```javascript
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

const fetchProducts = async () => {
  setLoading(true);
  setError(null);
  try {
    const data = await api.getProducts();
    setProducts(data.products);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

## Deployment Strategy

### Backend Deployment (Render/Railway)

**Steps:**
1. Create account on Render or Railway
2. Connect GitHub repository
3. Configure environment variables:
   - `MONGODB_URI`: MongoDB Atlas connection string
   - `JWT_SECRET`: Secret key for JWT signing
   - `PORT`: Server port (default 5000)
   - `NODE_ENV`: Set to 'production'
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Deploy and note the backend URL

### Frontend Deployment (Netlify/Vercel)

**Steps:**
1. Create account on Netlify or Vercel
2. Connect GitHub repository
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variable:
   - `VITE_API_URL`: Backend URL from Render/Railway
5. Deploy and note the frontend URL

### MongoDB Atlas Configuration

**Steps:**
1. Create MongoDB Atlas account
2. Create a new cluster (free tier M0)
3. Create database user with password
4. Whitelist IP addresses (0.0.0.0/0 for development)
5. Get connection string
6. Add connection string to backend environment variables

### Post-Deployment Testing

1. Test frontend can reach backend API
2. Test all CRUD operations work in production
3. Test authentication flow
4. Test search and filter functionality
5. Verify CORS is properly configured
6. Check error handling in production

## Security Considerations

1. **Environment Variables**: Never commit .env files
2. **Password Hashing**: Use bcrypt with salt rounds >= 10
3. **JWT Secrets**: Use strong, random secrets
4. **Input Validation**: Validate all user inputs
5. **SQL Injection**: Mongoose protects against this
6. **XSS Protection**: Sanitize user inputs
7. **CORS**: Restrict to specific origins in production
8. **Rate Limiting**: Consider adding rate limiting middleware
9. **HTTPS**: Use HTTPS in production
10. **Database Access**: Restrict MongoDB Atlas IP whitelist in production

## Performance Considerations

1. **Database Indexing**: Add indexes on frequently queried fields
2. **Pagination**: Implement pagination for large datasets
3. **Caching**: Consider Redis for frequently accessed data
4. **Connection Pooling**: Mongoose handles this automatically
5. **Compression**: Use compression middleware for responses
6. **Static Assets**: Serve from CDN if needed
7. **Database Queries**: Optimize queries, avoid N+1 problems
8. **Error Logging**: Use logging service (e.g., Winston, Morgan)

## Documentation Requirements

### README.md Structure

```markdown
# CARATÉ - Jewelry E-Commerce Platform

## Project Description
[Brief overview of the project]

## Features
- Product browsing and search
- Shopping cart and wishlist
- Order placement
- Admin panel for product management
- Contact form

## Technology Stack
**Frontend:** React, React Router, Vite
**Backend:** Node.js, Express.js, MongoDB, Mongoose
**Deployment:** Netlify (Frontend), Render (Backend), MongoDB Atlas

## Team Members
- Member 1: [Role]
- Member 2: [Role]
- Member 3: [Role]
- Member 4: [Role]
- Member 5: [Role]

## API Routes

### Products
- GET /api/products - Get all products
- GET /api/products/search - Search products
- GET /api/products/:id - Get single product
- POST /api/products - Create product (Admin)
- PUT /api/products/:id - Update product (Admin)
- DELETE /api/products/:id - Delete product (Admin)

[Continue for all routes...]

## Installation

### Backend Setup
```bash
cd backend
npm install
# Create .env file with required variables
npm start
```

### Frontend Setup
```bash
cd carate-project
npm install
# Create .env file with VITE_API_URL
npm run dev
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Deployment Links
- Frontend: [Netlify URL]
- Backend: [Render URL]

## Screenshots
[Include screenshots of UI pages and Postman tests]

## License
MIT
```

This design provides a complete blueprint for implementing the MERN stack backend while maintaining the existing React frontend functionality. All components are designed to work together seamlessly and meet the academic project requirements.
