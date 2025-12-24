# Testing Guide - Contact & Inquiry System

## Quick Test Steps

### Test 1: Submit Contact Form
1. **Navigate** to http://localhost:5173/contact
2. **Fill the form:**
   - Name: Test Customer
   - Email: test@example.com
   - Subject: Question about products
   - Message: I would like to know more about your diamond rings.
3. **Click "Send Message"**
4. **Expected:**
   - Loading state shows "Sending..."
   - Success message appears: "✓ Thank you! Your message has been sent successfully."
   - Form clears after 3 seconds

### Test 2: View Inquiry in Admin Panel
1. **Login** as admin (admin@carate.com / admin123)
2. **Check** Inquiries tab badge
3. **Expected:** Badge shows "1" (or number of new inquiries)
4. **Click** Inquiries tab
5. **Expected:**
   - Your inquiry appears at the top
   - Shows "New" badge (pink)
   - Has gold left border
   - Displays all details correctly
   - Date shows current date/time

### Test 3: Mark as Read
1. **In admin panel**, find your inquiry
2. **Click "✓ Mark as Read"** button
3. **Expected:**
   - Badge changes from "New" to "Read" (blue)
   - Left border changes to blue
   - Button changes to "✉️ Mark as Responded"
   - Notification badge count decreases

### Test 4: Reply via Email
1. **Click "↩️ Reply via Email"** button
2. **Expected:**
   - Email client opens (Outlook, Gmail, etc.)
   - Recipient: test@example.com
   - Subject: Re: Question about products
3. **Send reply** from email client
4. **Return** to admin panel

### Test 5: Mark as Responded
1. **Click "✉️ Mark as Responded"** button
2. **Expected:**
   - Badge changes to "Responded" (green)
   - Left border changes to green
   - Success alert appears
   - Card opacity reduces slightly

### Test 6: Delete Inquiry
1. **Click "🗑️ Delete"** button
2. **Expected:** Confirmation dialog appears
3. **Click "OK"**
4. **Expected:**
   - Inquiry removed from list
   - Success alert: "Inquiry deleted successfully!"
   - Badge count updates

### Test 7: Form Validation
1. **Go to** Contact page
2. **Try to submit** empty form
3. **Expected:** HTML5 validation prevents submission
4. **Fill only name**, try to submit
5. **Expected:** Email field shows validation error
6. **Enter invalid email** (e.g., "notanemail")
7. **Expected:** Email validation error

### Test 8: Multiple Inquiries
1. **Submit 3-4 inquiries** with different subjects
2. **Login** as admin
3. **Check** Inquiries tab
4. **Expected:**
   - All inquiries display
   - Sorted by newest first
   - Badge shows correct count
   - Each has "New" status

### Test 9: Status Workflow
1. **Submit inquiry** as customer
2. **Login** as admin
3. **Mark as Read**
4. **Verify** status changes
5. **Mark as Responded**
6. **Verify** status changes
7. **Check** each status has correct color

### Test 10: Auto-Refresh
1. **Login** as admin, go to Inquiries
2. **Open** another browser window
3. **Submit** new inquiry as customer
4. **Wait** 30 seconds in admin panel
5. **Expected:** New inquiry appears automatically

---

## Expected Behavior

### Contact Form:
✅ All fields required
✅ Email validation works
✅ Loading state during submission
✅ Success message appears
✅ Form clears after 3 seconds
✅ Error messages display properly

### Admin Inquiries:
✅ All inquiries display
✅ Sorted by newest first
✅ Status badges show correctly
✅ Colors match status (pink/blue/green)
✅ Left border indicates status
✅ Date formatted properly
✅ All details visible

### Status Management:
✅ Mark as Read works
✅ Mark as Responded works
✅ Status updates immediately
✅ Badge count updates
✅ Visual indicators change

### Email Reply:
✅ Opens email client
✅ Pre-fills recipient
✅ Pre-fills subject with "Re:"
✅ Works with default email app

### Delete Function:
✅ Confirmation dialog shows
✅ Inquiry removed on confirm
✅ Success message displays
✅ List updates immediately

### Notification Badge:
✅ Shows count of new inquiries
✅ Updates when status changes
✅ Disappears when count is 0
✅ Real-time updates

---

## Common Issues & Solutions

### Issue: Form doesn't submit
**Solution:**
- Check all required fields filled
- Verify email format is valid
- Check browser console for errors
- Verify backend server is running

### Issue: Inquiry doesn't appear in admin
**Solution:**
- Refresh the page
- Check if admin is logged in
- Verify backend connection
- Check MongoDB connection

### Issue: Email client doesn't open
**Solution:**
- Verify default email app is set
- Try different browser
- Check browser permissions
- Use manual email instead

### Issue: Status doesn't update
**Solution:**
- Check admin token is valid
- Verify backend API is working
- Check browser console for errors
- Try refreshing the page

### Issue: Badge count wrong
**Solution:**
- Refresh admin panel
- Check inquiry statuses in database
- Verify auto-refresh is working
- Re-login to admin panel

---

## Test Data

### Sample Inquiries:
```
Inquiry 1:
Name: Sarah Johnson
Email: sarah@example.com
Subject: Shipping to International Address
Message: Do you ship to Canada? What are the shipping costs?

Inquiry 2:
Name: Michael Chen
Email: michael@example.com
Subject: Custom Design Request
Message: I'm interested in a custom engagement ring. Can you help?

Inquiry 3:
Name: Emma Williams
Email: emma@example.com
Subject: Product Availability
Message: Is the Diamond Solitaire Ring available in size 7?

Inquiry 4:
Name: David Brown
Email: david@example.com
Subject: Return Policy Question
Message: What is your return policy for jewelry purchases?
```

---

## Success Criteria

All features working:
- ✅ Contact form submits successfully
- ✅ Inquiries appear in admin panel
- ✅ Status management works
- ✅ Email reply integration works
- ✅ Delete functionality works
- ✅ Notification badges accurate
- ✅ Auto-refresh working
- ✅ Validation working
- ✅ Error handling proper
- ✅ Responsive design

---

## Current Status

**Servers:**
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:5173
- ✅ MongoDB: Connected

**Features:**
- ✅ Contact form functional
- ✅ Inquiry submission working
- ✅ Admin panel displaying
- ✅ Status management active
- ✅ Email integration ready
- ✅ Delete function working
- ✅ Badges updating
- ✅ Auto-refresh enabled

**Ready to Test!** 📧
