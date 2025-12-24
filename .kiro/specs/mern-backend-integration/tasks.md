# Implementation Plan: MERN Stack Backend Integration

## Overview

This implementation plan transforms the CARATÉ jewelry e-commerce application from a frontend-only React app into a complete MERN stack solution. We'll build an Express.js backend with MongoDB database integration, then connect the existing React frontend to the new API.

## Tasks

- [ ] 1. Backend Project Setup and Configuration
  - Create backend directory structure
  - Initialize Node.js project with package.json
  - Install required dependencies (express, mongoose, cors, dotenv, bcryptjs, jsonwebtoken)
  - Create .env file with environment variables
  - Create .gitignore for backend
  - _Requirements: 1.1, 1.5_

- [ ] 2. Database Connection and Configuration
  - [ ] 2.1 Create MongoDB connection module
    - Write config/db.js with Mongoose connection logic
    - Implement connection error handling
    - Add connection success/failure logging
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 3. Create Mongoose Schemas and Models
  - [ ] 3.1 Create Product model
    - Define Product schema with all fields (name, description, price, category, material, image, stock, featured)
    - Add validation rules (required fields, min values, enums)
    - Add timestamps
    - _Requirements: 2.6, 3.6_
  
  - [ ] 3.2 Create Order model
    - Define Order schema with customer info and items array
    - Add order number generation logic
    - Add validation for customer fields and order items
    - Add status enum (pending, processing, shipped, completed, cancelled)
    - _Requirements: 2.6, 4.5, 4.6, 4.7, 4.8_
  
  - [ ] 3.3 Create Inquiry model
    - Define Inquiry schema with name, email, subject, message
    - Add email format validation
    - Add status enum (new, read, responded)
    - _Requirements: 2.6, 5.5, 5.6, 5.7_
  
  - [ ] 3.4 Create Admin model
    - Define Admin schema with email, password, name, role
    - Add unique constraint on email
    - Add password hashing pre-save hook using bcrypt
    - _Requirements: 9.2_

- [ ] 4. Implement Middleware
  - [ ] 4.1 Create authentication middleware
    - Write middleware/auth.js for JWT verification
    - Extract and verify token from request headers
    - Attach user data to request object
    - Handle invalid/expired tokens
    - _Requirements: 9.5, 9.6_
  
  - [ ] 4.2 Create error handling middleware
    - Write middleware/errorHandler.js for global error handling
    - Format error responses consistently
    - Log errors appropriately
    - Handle different error types (validation, database, auth)
    - _Requirements: 1.7, 1.8, 6.2, 6.3, 6.4, 6.5_

- [ ] 5. Implement Product Routes and Controllers
  - [ ] 5.1 Create product controller functions
    - Write getAllProducts controller
    - Write getProductById controller
    - Write createProduct controller with validation
    - Write updateProduct controller with existence check
    - Write deleteProduct controller
    - Write searchProducts controller with filters
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 8.1, 8.2, 8.3, 8.4, 8.5_
  
  - [ ] 5.2 Create product routes
    - Define GET /api/products route
    - Define GET /api/products/search route
    - Define GET /api/products/:id route
    - Define POST /api/products route (protected)
    - Define PUT /api/products/:id route (protected)
    - Define DELETE /api/products/:id route (protected)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 6. Implement Order Routes and Controllers
  - [ ] 6.1 Create order controller functions
    - Write getAllOrders controller (admin only)
    - Write getOrderById controller
    - Write createOrder controller with validation and total calculation
    - Write updateOrderStatus controller (admin only)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9_
  
  - [ ] 6.2 Create order routes
    - Define GET /api/orders route (protected)
    - Define GET /api/orders/:id route
    - Define POST /api/orders route
    - Define PUT /api/orders/:id route (protected)
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 7. Implement Inquiry Routes and Controllers
  - [ ] 7.1 Create inquiry controller functions
    - Write getAllInquiries controller (admin only)
    - Write getInquiryById controller (admin only)
    - Write createInquiry controller with email validation
    - Write deleteInquiry controller (admin only)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8_
  
  - [ ] 7.2 Create inquiry routes
    - Define GET /api/inquiries route (protected)
    - Define GET /api/inquiries/:id route (protected)
    - Define POST /api/inquiries route
    - Define DELETE /api/inquiries/:id route (protected)
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ] 8. Implement Authentication Routes and Controllers
  - [ ] 8.1 Create auth controller functions
    - Write login controller with credential validation
    - Write JWT token generation logic
    - Write token verification controller
    - Add password comparison using bcrypt
    - _Requirements: 9.1, 9.2, 9.3, 9.4_
  
  - [ ] 8.2 Create auth routes
    - Define POST /api/auth/login route
    - Define GET /api/auth/verify route
    - _Requirements: 9.1_

- [ ] 9. Create Express Server Entry Point
  - [ ] 9.1 Create server.js file
    - Initialize Express app
    - Configure middleware (cors, body-parser, error handler)
    - Mount all route handlers
    - Add 404 handler for undefined routes
    - Connect to MongoDB
    - Start server on specified port
    - Add health check endpoint GET /api/health
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.6, 1.7, 10.8_

- [ ] 10. Seed Database with Initial Data
  - [ ] 10.1 Create database seeding script
    - Write script to populate products from existing data
    - Create default admin user
    - Add script to package.json
    - _Requirements: 2.5_

- [ ] 11. Test Backend API with Postman
  - [ ] 11.1 Test Product endpoints
    - Test GET /api/products
    - Test GET /api/products/:id
    - Test POST /api/products (with auth)
    - Test PUT /api/products/:id (with auth)
    - Test DELETE /api/products/:id (with auth)
    - Test GET /api/products/search with filters
    - _Requirements: 12.2, 12.3, 12.4, 12.5_
  
  - [ ] 11.2 Test Order endpoints
    - Test POST /api/orders
    - Test GET /api/orders (with auth)
    - Test GET /api/orders/:id
    - Test PUT /api/orders/:id (with auth)
    - _Requirements: 12.2, 12.3, 12.4_
  
  - [ ] 11.3 Test Inquiry endpoints
    - Test POST /api/inquiries
    - Test GET /api/inquiries (with auth)
    - Test DELETE /api/inquiries/:id (with auth)
    - _Requirements: 12.2, 12.5_
  
  - [ ] 11.4 Test Authentication endpoints
    - Test POST /api/auth/login
    - Test GET /api/auth/verify
    - Test protected routes without token (should fail)
    - _Requirements: 12.2, 12.6_
  
  - [ ] 11.5 Test validation and error handling
    - Test invalid data submissions
    - Test non-existent resource requests
    - Test unauthorized access attempts
    - Document all test results with screenshots
    - _Requirements: 12.6, 12.7, 12.8_

- [ ] 12. Checkpoint - Backend Complete
  - Ensure all backend tests pass
  - Verify MongoDB connection works
  - Verify all 15 API endpoints are functional
  - Ask user if questions arise

- [ ] 13. Frontend Integration - API Service Layer
  - [ ] 13.1 Create API service module
    - Create src/services/api.js
    - Implement product API functions
    - Implement order API functions
    - Implement inquiry API functions
    - Implement auth API functions
    - Add error handling for all API calls
    - _Requirements: 7.4, 7.7_
  
  - [ ] 13.2 Add environment variables to frontend
    - Create .env file in frontend
    - Add VITE_API_URL variable
    - Update vite.config.js if needed
    - _Requirements: 7.7_

- [ ] 14. Frontend Integration - Update Components
  - [ ] 14.1 Update Products page
    - Replace local data with API call to fetch products
    - Add loading state
    - Add error handling
    - Update search/filter to use backend API
    - _Requirements: 7.1, 7.5, 7.6, 8.6, 8.7, 8.8_
  
  - [ ] 14.2 Update Home page
    - Fetch featured products from API
    - Add loading state
    - Add error handling
    - _Requirements: 7.1, 7.5, 7.6_
  
  - [ ] 14.3 Update ProductDetails page
    - Fetch single product from API
    - Add loading state
    - Add error handling
    - _Requirements: 7.1, 7.5, 7.6_
  
  - [ ] 14.4 Update Checkout page
    - Replace localStorage order save with API call
    - Add loading state during order submission
    - Add success/error messages
    - _Requirements: 7.2, 7.5, 7.6_
  
  - [ ] 14.5 Update Contact page
    - Replace localStorage inquiry save with API call
    - Add loading state during submission
    - Add success/error messages
    - _Requirements: 7.3, 7.5, 7.6_
  
  - [ ] 14.6 Update Admin Login
    - Replace hardcoded credentials with API authentication
    - Store JWT token in localStorage
    - Add loading state
    - Add error handling
    - _Requirements: 9.7, 9.8_
  
  - [ ] 14.7 Update Admin Products page
    - Fetch products from API
    - Implement create product with API
    - Implement update product with API
    - Implement delete product with API
    - Add JWT token to all requests
    - Add loading states
    - Add error handling
    - _Requirements: 7.1, 7.5, 7.6, 9.8_
  
  - [ ] 14.8 Update Admin Orders page
    - Fetch orders from API
    - Implement update order status with API
    - Add JWT token to requests
    - Add loading states
    - Add error handling
    - _Requirements: 7.2, 7.5, 7.6, 9.8_
  
  - [ ] 14.9 Update Admin Inquiries page
    - Fetch inquiries from API
    - Implement delete inquiry with API
    - Add JWT token to requests
    - Add loading states
    - Add error handling
    - _Requirements: 7.3, 7.5, 7.6, 9.8_

- [ ] 15. Checkpoint - Frontend Integration Complete
  - Ensure frontend connects to backend successfully
  - Test all pages load data from API
  - Test all forms submit to API
  - Test admin authentication flow
  - Ask user if questions arise

- [ ] 16. MongoDB Atlas Setup
  - [ ] 16.1 Create MongoDB Atlas account and cluster
    - Sign up for MongoDB Atlas
    - Create free tier M0 cluster
    - Create database user with password
    - Whitelist IP addresses (0.0.0.0/0 for development)
    - Get connection string
    - _Requirements: 2.1, 10.5_

- [ ] 17. Backend Deployment to Render/Railway
  - [ ] 17.1 Prepare backend for deployment
    - Ensure all environment variables are documented
    - Test production build locally
    - Create deployment configuration
    - _Requirements: 10.2, 10.3_
  
  - [ ] 17.2 Deploy to Render or Railway
    - Create account on deployment platform
    - Connect GitHub repository
    - Configure environment variables
    - Set build and start commands
    - Deploy backend
    - Test deployed API endpoints
    - _Requirements: 10.2, 10.4, 10.5, 10.6_

- [ ] 18. Frontend Deployment to Netlify/Vercel
  - [ ] 18.1 Prepare frontend for deployment
    - Update VITE_API_URL to production backend URL
    - Test production build locally
    - _Requirements: 10.1, 10.4_
  
  - [ ] 18.2 Deploy to Netlify or Vercel
    - Create account on deployment platform
    - Connect GitHub repository
    - Configure build settings
    - Add environment variable for API URL
    - Deploy frontend
    - Test deployed application
    - _Requirements: 10.1, 10.4, 10.6_

- [ ] 19. Post-Deployment Testing
  - [ ] 19.1 Test production application
    - Test all pages load correctly
    - Test product browsing and search
    - Test order placement
    - Test contact form submission
    - Test admin login and management
    - Verify CORS configuration
    - _Requirements: 10.4, 10.6_

- [ ] 20. Create Documentation
  - [ ] 20.1 Create comprehensive README.md
    - Add project description and features
    - Document all API routes with examples
    - Add installation instructions
    - Add environment variables documentation
    - List team members and roles
    - Add deployment links
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.7, 11.8_
  
  - [ ] 20.2 Document API testing
    - Export Postman collection
    - Take screenshots of successful requests
    - Take screenshots of error scenarios
    - Add screenshots to documentation
    - _Requirements: 11.6, 11.8_
  
  - [ ] 20.3 Document UI pages
    - Take screenshots of all major pages
    - Add screenshots to README
    - _Requirements: 11.8_

- [ ] 21. Final Review and Submission
  - Review all requirements are met
  - Verify 8+ REST routes implemented
  - Verify 3 MongoDB collections created
  - Verify frontend and backend deployed
  - Verify documentation complete
  - Prepare for viva presentation

## Notes

- Backend will be built in a new `backend/` directory at the root level
- Frontend remains in `carate-project/` directory
- Both will communicate via REST API
- JWT tokens will be used for admin authentication
- MongoDB Atlas will host the production database
- All sensitive data will use environment variables
- CORS will be configured to allow frontend requests
