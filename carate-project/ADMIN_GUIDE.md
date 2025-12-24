# CARATÉ Admin Panel Guide

## 🔐 Admin Access

### Login Credentials
- **URL**: http://localhost:5173/admin/login
- **Email**: admin@carate.com
- **Password**: admin123

## 📊 Admin Features

### 1. Dashboard Overview
- View total revenue from completed orders
- Track total orders (pending, completed)
- Monitor product inventory
- Check customer inquiries
- See recent orders at a glance

### 2. Product Management (`/admin/products`)
**Features:**
- ✅ Add new jewelry products
- ✅ Edit existing products
- ✅ Delete products
- ✅ View all products in grid layout

**Product Fields:**
- Product Name
- Price (PKR)
- Category (Rings, Necklaces, Earrings, Bracelets)
- Material (Gold, Silver, Diamond, Gemstone)
- Image URL
- Description
- Rating & Reviews

### 3. Order Management (`/admin/orders`)
**Features:**
- ✅ View all customer orders
- ✅ Filter by status (All, Pending, Processing, Completed)
- ✅ Update order status
- ✅ View customer information
- ✅ See order items and totals

**Order Statuses:**
- Pending
- Processing
- Shipped
- Completed
- Cancelled

### 4. Customer Inquiries (`/admin/inquiries`)
**Features:**
- ✅ View all customer messages
- ✅ Mark inquiries as read
- ✅ Reply via email
- ✅ Track unread messages

## 🎯 How It Works

### Data Storage
- All data is stored in **localStorage** (frontend-only)
- Orders are automatically saved when customers checkout
- Inquiries are saved when customers submit contact form
- Products can be managed through admin panel

### Customer Flow → Admin
1. **Customer places order** → Appears in Admin Orders
2. **Customer sends message** → Appears in Admin Inquiries
3. **Admin updates order status** → Saved in localStorage

## 🚀 Quick Start

1. **Access Admin Panel**
   ```
   http://localhost:5173/admin/login
   ```

2. **Login with credentials**
   - Email: admin@carate.com
   - Password: admin123

3. **Navigate through sections**
   - Dashboard: Overview stats
   - Products: Manage jewelry
   - Orders: Track purchases
   - Inquiries: Customer messages

## 📝 Notes

- This is a **frontend-only** admin panel
- Data persists in browser localStorage
- Perfect for demos and academic projects
- To make it production-ready, connect to a backend API

## 🎨 Design Features

- Elegant gold and pink color scheme
- Responsive design
- Smooth animations
- Professional dashboard layout
- Easy-to-use interface

## 🔄 Future Enhancements (Optional)

- Connect to backend API (Node.js/PHP)
- Real database (MySQL/MongoDB)
- User authentication with JWT
- File upload for product images
- Email notifications
- Analytics and reports
- Export orders to CSV

---

**Developed for CARATÉ - Fine Jewelry House**
