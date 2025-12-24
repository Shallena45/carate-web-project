# Contact & Inquiry System Documentation

## Overview
Complete contact form and inquiry management system that allows customers to send messages directly to the admin panel. Admins can view, manage, and respond to customer inquiries.

---

## System Components

### 1. Customer Contact Form
**Location:** `/contact` page
**File:** `carate-project/src/pages/Contact.jsx`

#### Features:
- ✅ Contact form with validation
- ✅ Required fields: Name, Email, Subject, Message
- ✅ Success message after submission
- ✅ Error handling with user-friendly messages
- ✅ Loading state during submission
- ✅ Form auto-clears after successful submission
- ✅ Contact information display (address, email, phone)
- ✅ Social media links

#### Form Fields:
```javascript
{
  name: String (required),
  email: String (required, validated),
  subject: String (required),
  message: String (required)
}
```

#### User Flow:
1. Customer navigates to Contact page
2. Fills out the form with their inquiry
3. Clicks "Send Message"
4. Form validates and submits to backend
5. Success message appears
6. Form clears after 3 seconds
7. Inquiry appears in admin panel immediately

---

### 2. Admin Inquiry Management
**Location:** `/admin/inquiries` page
**File:** `carate-project/src/pages/admin/AdminInquiries.jsx`

#### Features:
- ✅ View all customer inquiries
- ✅ Real-time updates (auto-refresh every 30 seconds)
- ✅ Status badges (New, Read, Responded)
- ✅ Mark as Read functionality
- ✅ Mark as Responded functionality
- ✅ Delete inquiry functionality
- ✅ Reply via email (opens email client)
- ✅ Inquiry statistics (Total, New count)
- ✅ Visual status indicators (colored borders)
- ✅ Sorted by newest first

#### Inquiry Statuses:
1. **New** (default) - Pink badge, gold left border
2. **Read** - Blue badge, blue left border
3. **Responded** - Green badge, green left border

#### Admin Actions:
- **Reply via Email:** Opens email client with pre-filled recipient and subject
- **Mark as Read:** Changes status from "new" to "read"
- **Mark as Responded:** Changes status from "read" to "responded"
- **Delete:** Permanently removes inquiry (with confirmation)

---

## Backend Implementation

### Database Schema

#### Inquiry Model (`backend/models/Inquiry.js`)
```javascript
{
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    validated: /^\S+@\S+\.\S+$/
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['new', 'read', 'responded'],
    default: 'new'
  },
  createdAt: Date,
  updatedAt: Date
}
```

### API Endpoints

#### 1. Create Inquiry (Public)
```
POST /api/inquiries
Access: Public
Body: {
  name: String,
  email: String,
  subject: String,
  message: String
}
Response: {
  success: true,
  message: "Inquiry submitted successfully",
  inquiry: {...}
}
```

#### 2. Get All Inquiries (Admin)
```
GET /api/inquiries
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Response: {
  success: true,
  count: 5,
  inquiries: [...]
}
```

#### 3. Get Single Inquiry (Admin)
```
GET /api/inquiries/:id
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Response: {
  success: true,
  inquiry: {...}
}
```

#### 4. Update Inquiry Status (Admin)
```
PUT /api/inquiries/:id
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Body: {
  status: "read" | "responded"
}
Response: {
  success: true,
  message: "Inquiry updated successfully",
  inquiry: {...}
}
```

#### 5. Delete Inquiry (Admin)
```
DELETE /api/inquiries/:id
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Response: {
  success: true,
  message: "Inquiry deleted successfully"
}
```

---

## Frontend Implementation

### API Service (`carate-project/src/services/api.js`)

```javascript
export const inquiriesAPI = {
  // Get all inquiries (Admin only)
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Get single inquiry by ID (Admin only)
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Create new inquiry
  create: async (inquiryData) => {
    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(inquiryData),
    });
    return handleResponse(response);
  },

  // Update inquiry status (Admin only)
  updateStatus: async (id, statusData) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(statusData),
    });
    return handleResponse(response);
  },

  // Delete inquiry (Admin only)
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};
```

### AdminContext Integration

The AdminContext automatically:
- Fetches inquiries on admin login
- Auto-refreshes every 30 seconds
- Updates notification badge count
- Provides `markInquiryAsRead()` function

```javascript
// In AdminContext
const fetchInquiries = async () => {
  const response = await inquiriesAPI.getAll();
  setInquiries(response.inquiries || []);
};

// Auto-refresh
useEffect(() => {
  if (!isAdminLoggedIn) return;
  const interval = setInterval(() => {
    fetchOrders();
    fetchInquiries();
  }, 30000);
  return () => clearInterval(interval);
}, [isAdminLoggedIn]);
```

---

## Styling

### Contact Page Styling
- **Layout:** Two-column layout (contact info + form)
- **Colors:** Soft pink, gold, and white theme
- **Form:** Rounded inputs with pink borders
- **Button:** Gold gradient with hover effects
- **Success Message:** Green background with checkmark
- **Error Message:** Pink background with error text
- **Responsive:** Stacks on mobile devices

### Admin Inquiries Styling
- **Cards:** White background with rounded corners
- **Status Indicators:**
  - New: Gold left border, pink gradient background
  - Read: Blue left border
  - Responded: Green left border, reduced opacity
- **Badges:** Colored pills with status text
- **Buttons:** 
  - Reply: Gold gradient
  - Mark as Read: Gold outline
  - Mark as Responded: Green gradient
  - Delete: Red outline
- **Hover Effects:** Lift and shadow on hover
- **Responsive:** Adapts to mobile screens

---

## Notification System

### Admin Dashboard Badge
The "Inquiries" tab in admin navigation shows a badge with the count of **new** (unread) inquiries.

```javascript
const unreadInquiries = inquiries.filter(i => i.status === 'new').length;

// In navigation
{unreadInquiries > 0 && <span className="badge">{unreadInquiries}</span>}
```

### Badge Behavior:
- Shows count of inquiries with status = 'new'
- Updates automatically when status changes
- Disappears when count is 0
- Real-time updates via auto-refresh

---

## Workflow Examples

### Customer Inquiry Flow:
1. Customer has a question about a product
2. Goes to Contact page
3. Fills form:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Subject: "Question about Diamond Ring"
   - Message: "Is this ring available in size 8?"
4. Clicks "Send Message"
5. Success message appears
6. Form clears after 3 seconds

### Admin Response Flow:
1. Admin logs into dashboard
2. Sees badge "1" on Inquiries tab
3. Clicks Inquiries tab
4. Sees new inquiry with "New" badge
5. Reads the inquiry
6. Clicks "Mark as Read" (badge updates to "Read")
7. Clicks "Reply via Email"
8. Email client opens with pre-filled data
9. Admin responds to customer
10. Returns to admin panel
11. Clicks "Mark as Responded"
12. Inquiry shows "Responded" badge with green border

---

## Validation & Error Handling

### Frontend Validation:
- **Name:** Required, cannot be empty
- **Email:** Required, must be valid email format
- **Subject:** Required, cannot be empty
- **Message:** Required, cannot be empty
- **HTML5 Validation:** Uses `required` attribute

### Backend Validation:
- **Email Format:** Regex validation `/^\S+@\S+\.\S+$/`
- **Required Fields:** All fields must be present
- **Trim Whitespace:** Name and subject are trimmed
- **Lowercase Email:** Email converted to lowercase

### Error Scenarios:
1. **Network Error:** "Failed to send message. Please try again."
2. **Validation Error:** Shows specific field errors
3. **Server Error:** "An error occurred. Please try again later."
4. **Not Found:** "Inquiry not found" (for admin operations)
5. **Unauthorized:** Redirects to login (for admin operations)

---

## Testing Checklist

### ✅ Contact Form Submission
- [ ] Navigate to /contact
- [ ] Fill all fields with valid data
- [ ] Click "Send Message"
- [ ] Verify success message appears
- [ ] Verify form clears after 3 seconds
- [ ] Check inquiry appears in admin panel

### ✅ Form Validation
- [ ] Try to submit empty form
- [ ] Verify HTML5 validation works
- [ ] Try invalid email format
- [ ] Verify error messages display

### ✅ Admin Inquiry View
- [ ] Login as admin
- [ ] Navigate to Inquiries tab
- [ ] Verify all inquiries display
- [ ] Check "New" badge shows on new inquiries
- [ ] Verify inquiry details are correct
- [ ] Check date formatting

### ✅ Status Management
- [ ] Click "Mark as Read" on new inquiry
- [ ] Verify badge changes to "Read"
- [ ] Verify border color changes to blue
- [ ] Click "Mark as Responded"
- [ ] Verify badge changes to "Responded"
- [ ] Verify border color changes to green

### ✅ Reply Functionality
- [ ] Click "Reply via Email"
- [ ] Verify email client opens
- [ ] Check recipient is pre-filled
- [ ] Check subject is pre-filled with "Re: [original subject]"

### ✅ Delete Functionality
- [ ] Click "Delete" button
- [ ] Verify confirmation dialog appears
- [ ] Click "OK"
- [ ] Verify inquiry is removed from list
- [ ] Verify success message

### ✅ Notification Badge
- [ ] Submit new inquiry as customer
- [ ] Login as admin
- [ ] Verify badge shows "1" on Inquiries tab
- [ ] Mark inquiry as read
- [ ] Verify badge count decreases
- [ ] Verify badge disappears when count is 0

### ✅ Auto-Refresh
- [ ] Login as admin, go to Inquiries
- [ ] Submit new inquiry in another window
- [ ] Wait 30 seconds
- [ ] Verify new inquiry appears automatically

---

## Files Involved

### Backend:
- ✅ `backend/models/Inquiry.js` - Database schema
- ✅ `backend/controllers/inquiryController.js` - Business logic
- ✅ `backend/routes/inquiries.js` - API routes
- ✅ `backend/server.js` - Route registration

### Frontend:
- ✅ `carate-project/src/pages/Contact.jsx` - Contact form
- ✅ `carate-project/src/pages/Contact.css` - Contact styling
- ✅ `carate-project/src/pages/admin/AdminInquiries.jsx` - Admin view
- ✅ `carate-project/src/pages/admin/AdminInquiries.css` - Admin styling
- ✅ `carate-project/src/services/api.js` - API methods
- ✅ `carate-project/src/context/AdminContext.jsx` - State management

---

## Current Status

**System Status:**
- ✅ Contact form fully functional
- ✅ Inquiry submission working
- ✅ Admin panel displaying inquiries
- ✅ Status management working
- ✅ Email reply integration
- ✅ Delete functionality working
- ✅ Notification badges active
- ✅ Auto-refresh enabled
- ✅ Real-time updates working

**Servers:**
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:5173
- ✅ MongoDB: Connected

**Ready for Use!** 📧
