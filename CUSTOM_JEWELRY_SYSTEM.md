# Custom Jewelry Design System Documentation

## Overview
Complete custom jewelry design request system that allows customers to submit detailed design requests and enables admins to manage, quote, and track custom orders through the entire process.

---

## System Features

### Customer Features:
- ✅ Submit custom design requests with detailed specifications
- ✅ Specify jewelry type, materials, gemstones, and budget
- ✅ Provide design descriptions and inspiration
- ✅ Include occasion and size information
- ✅ Receive confirmation after submission

### Admin Features:
- ✅ View all custom design requests
- ✅ Update request status through workflow stages
- ✅ Add quoted prices and estimated completion time
- ✅ Add admin notes for internal tracking
- ✅ Reply to customers via email
- ✅ Delete completed or cancelled requests
- ✅ Track requests by status

---

## Request Workflow

### Status Stages:
1. **Pending** - New request submitted by customer
2. **Reviewing** - Admin is reviewing the design requirements
3. **Quoted** - Price quote and timeline provided to customer
4. **Approved** - Customer approved the quote
5. **In Progress** - Design is being created
6. **Completed** - Custom piece finished and delivered
7. **Cancelled** - Request cancelled by customer or admin

---

## Customer Form Fields

### Personal Information:
- **Full Name** (required)
- **Email Address** (required)
- **Phone Number** (required)

### Design Specifications:
- **Jewelry Type** (required) - Ring, Necklace, Earrings, Bracelet, Other
- **Preferred Material** (required) - e.g., 18k Gold, Platinum, Silver
- **Gemstone Preference** (optional) - e.g., Diamond, Sapphire, Emerald
- **Size** (optional) - Ring size, chain length, etc.
- **Budget Range** (required) - Min and Max in PKR
- **Occasion** (optional) - Engagement, Anniversary, Birthday, etc.
- **Design Description** (required, max 2000 chars) - Detailed description
- **Inspiration & References** (optional, max 1000 chars) - Style references

---

## Backend Implementation

### Database Schema

#### CustomRequest Model (`backend/models/CustomRequest.js`)
```javascript
{
  customerInfo: {
    name: String (required),
    email: String (required, validated),
    phone: String (required)
  },
  designDetails: {
    type: String (enum: Ring, Necklace, Earrings, Bracelet, Other),
    material: String (required),
    gemstone: String (default: 'None'),
    size: String (default: 'To be determined'),
    budget: {
      min: Number (required, min: 0),
      max: Number (required, min: 0)
    },
    description: String (required, max: 2000),
    inspiration: String (max: 1000),
    occasion: String (default: 'Personal')
  },
  referenceImages: [String],
  status: String (enum: pending, reviewing, quoted, approved, in-progress, completed, cancelled),
  adminNotes: String,
  quotedPrice: Number,
  estimatedDays: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### API Endpoints

#### 1. Create Custom Request (Public)
```
POST /api/custom-requests
Access: Public
Body: {
  customerInfo: {...},
  designDetails: {...}
}
Response: {
  success: true,
  message: "Custom design request submitted successfully",
  request: {...}
}
```

#### 2. Get All Custom Requests (Admin)
```
GET /api/custom-requests
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Response: {
  success: true,
  count: 5,
  requests: [...]
}
```

#### 3. Get Single Custom Request (Admin)
```
GET /api/custom-requests/:id
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Response: {
  success: true,
  request: {...}
}
```

#### 4. Update Custom Request (Admin)
```
PUT /api/custom-requests/:id
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Body: {
  status: String,
  adminNotes: String,
  quotedPrice: Number,
  estimatedDays: Number
}
Response: {
  success: true,
  message: "Custom request updated successfully",
  request: {...}
}
```

#### 5. Delete Custom Request (Admin)
```
DELETE /api/custom-requests/:id
Access: Private (Admin only)
Headers: Authorization: Bearer <token>
Response: {
  success: true,
  message: "Custom request deleted successfully"
}
```

---

## Frontend Implementation

### Customer Page (`/custom-jewelry`)
**File:** `carate-project/src/pages/CustomJewelry.jsx`

#### Features:
- Hero section with service highlights
- Info cards explaining the process
- Comprehensive design request form
- Character counters for text fields
- Budget range inputs
- Success/error message display
- Form auto-clears after submission

#### Form Validation:
- All required fields enforced
- Email format validation
- Budget min/max validation
- Character limits enforced
- Phone number format

### Admin Page (`/admin/custom-requests`)
**File:** `carate-project/src/pages/admin/AdminCustomRequests.jsx`

#### Features:
- List view of all requests
- Expandable cards for details
- Status badges with color coding
- Edit mode for updating requests
- Quote and timeline management
- Admin notes functionality
- Email reply integration
- Delete functionality

#### Status Colors:
- **Pending:** Yellow (#FFC107)
- **Reviewing:** Blue (#2196F3)
- **Quoted:** Purple (#9C27B0)
- **Approved:** Green (#4CAF50)
- **In Progress:** Orange (#FF9800)
- **Completed:** Green (#4CAF50)
- **Cancelled:** Red (#F44336)

---

## User Flows

### Customer Flow:
1. Navigate to "Custom Design" in header
2. View service information and benefits
3. Fill out design request form
4. Submit request
5. Receive confirmation message
6. Wait for admin to contact via email

### Admin Flow:
1. Login to admin panel
2. Click "Custom Designs" tab
3. View list of requests
4. Click request to expand details
5. Review customer information and design specs
6. Click "Edit Request"
7. Update status to "Reviewing"
8. Add quoted price and estimated days
9. Add admin notes
10. Save changes
11. Click "Reply via Email" to contact customer
12. Update status as work progresses
13. Mark as "Completed" when finished

---

## API Service Integration

### Frontend API (`carate-project/src/services/api.js`)

```javascript
export const customRequestsAPI = {
  // Get all custom requests (Admin only)
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/custom-requests`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Create new custom request
  create: async (requestData) => {
    const response = await fetch(`${API_BASE_URL}/custom-requests`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(requestData),
    });
    return handleResponse(response);
  },

  // Update custom request (Admin only)
  update: async (id, updateData) => {
    const response = await fetch(`${API_BASE_URL}/custom-requests/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(updateData),
    });
    return handleResponse(response);
  },

  // Delete custom request (Admin only)
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/custom-requests/${id}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};
```

---

## Styling

### Customer Page Styling:
- **Hero Section:** Gradient background (pink to gold)
- **Info Cards:** White cards with shadows and hover effects
- **Form:** Rounded inputs with pink borders
- **Buttons:** Gold gradient with hover lift
- **Success Message:** Green gradient with white text
- **Responsive:** Mobile-friendly layout

### Admin Page Styling:
- **Request Cards:** White with colored left borders
- **Status Badges:** Colored pills matching status
- **Expandable Details:** Smooth slide-down animation
- **Edit Form:** Pink background with form fields
- **Action Buttons:** Color-coded (gold, blue, red)
- **Responsive:** Adapts to all screen sizes

---

## Navigation Integration

### Header Navigation:
Added "Custom Design" link in main navigation between "Contact" and "Track Order"

### Admin Dashboard:
Added "Custom Designs" tab with sparkle icon (✨) in horizontal navigation

---

## Testing Checklist

### ✅ Customer Form Submission
- [ ] Navigate to /custom-jewelry
- [ ] Fill all required fields
- [ ] Submit form
- [ ] Verify success message
- [ ] Check form clears after 5 seconds
- [ ] Verify request appears in admin panel

### ✅ Form Validation
- [ ] Try to submit empty form
- [ ] Verify required field validation
- [ ] Enter invalid email
- [ ] Verify email validation
- [ ] Enter budget min > max
- [ ] Test character limits

### ✅ Admin Request Management
- [ ] Login as admin
- [ ] Navigate to Custom Designs tab
- [ ] Verify requests display
- [ ] Click to expand request
- [ ] Verify all details show
- [ ] Check status badge color

### ✅ Status Updates
- [ ] Click "Edit Request"
- [ ] Change status
- [ ] Add quoted price
- [ ] Add estimated days
- [ ] Add admin notes
- [ ] Save changes
- [ ] Verify updates persist

### ✅ Email Reply
- [ ] Click "Reply via Email"
- [ ] Verify email client opens
- [ ] Check recipient pre-filled
- [ ] Check subject pre-filled

### ✅ Delete Function
- [ ] Click "Delete" button
- [ ] Verify confirmation dialog
- [ ] Confirm deletion
- [ ] Verify request removed

---

## Example Request Data

### Sample Customer Request:
```javascript
{
  customerInfo: {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "03001234567"
  },
  designDetails: {
    type: "Ring",
    material: "18k White Gold",
    gemstone: "Diamond (1 carat)",
    size: "US Size 7",
    budget: {
      min: 500000,
      max: 800000
    },
    description: "I'm looking for an elegant engagement ring with a round brilliant cut diamond. I prefer a classic solitaire setting with a thin band. The diamond should be at least 1 carat with excellent cut, color, and clarity.",
    inspiration: "I love the Tiffany Setting style but want something more unique. I've seen some beautiful twisted band designs that I really like.",
    occasion: "Engagement"
  }
}
```

### Admin Update Example:
```javascript
{
  status: "quoted",
  quotedPrice: 650000,
  estimatedDays: 28,
  adminNotes: "Discussed with customer via phone. They prefer VS1 clarity, F color diamond. Will source stone and create CAD design for approval."
}
```

---

## Files Created/Modified

### Backend Files:
- ✅ `backend/models/CustomRequest.js` - Database schema
- ✅ `backend/controllers/customRequestController.js` - Business logic
- ✅ `backend/routes/customRequests.js` - API routes
- ✅ `backend/server.js` - Route registration

### Frontend Files:
- ✅ `carate-project/src/pages/CustomJewelry.jsx` - Customer form
- ✅ `carate-project/src/pages/CustomJewelry.css` - Customer styling
- ✅ `carate-project/src/pages/admin/AdminCustomRequests.jsx` - Admin view
- ✅ `carate-project/src/pages/admin/AdminCustomRequests.css` - Admin styling
- ✅ `carate-project/src/services/api.js` - API methods
- ✅ `carate-project/src/App.jsx` - Routes
- ✅ `carate-project/src/components/Header.jsx` - Navigation link
- ✅ `carate-project/src/pages/admin/AdminDashboard.jsx` - Admin tab

---

## Benefits for Business

### Customer Benefits:
- Easy way to request custom designs
- Clear communication of requirements
- Professional service experience
- Transparent pricing process

### Business Benefits:
- Capture high-value custom orders
- Organized request management
- Streamlined workflow
- Better customer communication
- Track custom order pipeline
- Upsell opportunities

---

## Future Enhancements

### Potential Additions:
1. **Image Upload:** Allow customers to upload reference images
2. **Design Gallery:** Showcase previous custom work
3. **Live Chat:** Real-time communication with designers
4. **3D Preview:** CAD rendering integration
5. **Payment Integration:** Deposit and final payment
6. **Progress Photos:** Share work-in-progress images
7. **Customer Portal:** Track request status online
8. **Email Notifications:** Automated status updates
9. **Quote Approval:** Online quote acceptance
10. **Review System:** Rate custom design experience

---

## Current Status

**System Status:**
- ✅ Customer form fully functional
- ✅ Request submission working
- ✅ Admin panel displaying requests
- ✅ Status management working
- ✅ Quote and timeline features active
- ✅ Email reply integration
- ✅ Delete functionality working
- ✅ All routes configured

**Servers:**
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:5173
- ✅ MongoDB: Connected

**Ready for Custom Orders!** ✨💎
