# 🚀 MongoDB Atlas - Quick Reference Card

## 📝 **Important Information to Save**

### Your MongoDB Credentials
```
MongoDB Atlas Account Email: _______________________
MongoDB Atlas Password: _______________________

Database Username: carate_admin (or your chosen username)
Database Password: _______________________ (SAVE THIS!)

Connection String:
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/carate?retryWrites=true&w=majority
```

---

## 🔗 **Important Links**

- **Sign Up:** https://www.mongodb.com/cloud/atlas/register
- **Login:** https://cloud.mongodb.com
- **Documentation:** https://docs.atlas.mongodb.com

---

## ⚡ **Quick Commands**

### Start Backend Server
```bash
cd backend
npm run dev
```

### Seed Database (Add Products)
```bash
cd backend
npm run seed
```

### Check Backend Status
Look for these messages:
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
📊 Database: carate
🚀 Server running on port 5000
```

---

## 🎯 **Connection String Format**

**Template:**
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE?retryWrites=true&w=majority
```

**Your String (fill in):**
```
mongodb+srv://carate_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/carate?retryWrites=true&w=majority
```

**Where to use it:**
- File: `backend/.env`
- Variable: `MONGODB_URI=`

---

## ✅ **Setup Checklist (Print This!)**

```
□ Step 1: Created MongoDB Atlas account
□ Step 2: Verified email
□ Step 3: Created M0 FREE cluster
□ Step 4: Created database user
□ Step 5: Whitelisted IP (0.0.0.0/0)
□ Step 6: Copied connection string
□ Step 7: Updated backend/.env
□ Step 8: Backend connects (green ✅)
□ Step 9: Ran seed script
□ Step 10: Verified data in Atlas
```

---

## 🐛 **Common Errors & Quick Fixes**

| Error | Quick Fix |
|-------|-----------|
| "bad auth" | Wrong password - reset in Atlas |
| "ETIMEDOUT" | Add 0.0.0.0/0 to Network Access |
| "invalid connection string" | Check format, replace <password> |
| "database not found" | Add /carate before ? |

---

## 📞 **When You Need Help**

1. Take screenshot of error
2. Note which step you're on
3. Check troubleshooting in main guide
4. Ask for help with specific error message

---

## 🎉 **After Setup**

Your project will have:
- ✅ 8 jewelry products in database
- ✅ 1 admin user (admin@carate.com / admin123)
- ✅ Backend connected to cloud database
- ✅ Ready for frontend integration testing

---

**Start Here:** https://www.mongodb.com/cloud/atlas/register

**Full Guide:** See MONGODB_ATLAS_SETUP_GUIDE.md
