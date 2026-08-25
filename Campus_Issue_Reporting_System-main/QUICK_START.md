# Quick Start Guide - Smart Campus Issue Reporting System

## 🚀 Fastest Way to Get Running

### Step 1: Install Dependencies (5 minutes)

**Backend:**
```bash
cd smart-campus-backend
npm install
```

**Frontend:**
```bash
cd smart-campus-frontend
npm install
```

### Step 2: Start Services (3 steps)

**Terminal 1 - MongoDB:**
```bash
mongod
```

**Terminal 2 - Backend Server:**
```bash
cd smart-campus-backend
npm run seed    # First time only - creates test data
npm run dev
```

**Terminal 3 - Frontend Server:**
```bash
cd smart-campus-frontend
npm run dev
```

### Step 3: Access Application
- Open browser: **http://localhost:5173**
- Login with credentials below

## 📱 Quick Login Credentials

### Admin Dashboard
```
Email: admin@college.edu
Password: password123
```
Access: View analytics, manage staff, assign issues

### Staff Dashboard
```
Email: john@college.edu
Password: password123
```
Access: View assigned issues, update status

### Student Dashboard
```
Email: raj@college.edu
Password: password123
```
Access: Report issues, track status

## 📁 Windows Quick Start

**Just run this batch file:**
```bash
start.bat
```
This automatically:
- Installs dependencies
- Opens backend terminal
- Opens frontend terminal
- Shows startup message

## 🎯 Demo Workflow

### 1. Login as Student
- Login with `raj@college.edu`
- Click "Report New Issue"
- Fill form: 
  - Title: "Broken light in Library"
  - Category: Select "Electrical"
  - Description: Add details
  - Upload image (optional)
- Click "Submit Issue"

### 2. Switch to Admin
- Logout
- Login as `admin@college.edu`
- View issue in "Issue Management" section
- Click "Assign to..." dropdown
- Select "John Electrician"
- Issue moved to "In Progress"

### 3. Switch to Staff
- Logout
- Login as `john@college.edu`
- See assigned issue
- Change status from "Pending" to "In Progress"
- Change to "Resolved"

### 4. Back to Student
- Logout
- Login as `raj@college.edu`
- Issue status shows as "Resolved"

## 🔧 Troubleshooting

### "Cannot connect to MongoDB"
```
Solution: 
1. Start MongoDB: mongod
2. Check MONGO_URI in .env is correct
3. Default: mongodb://localhost:27017/smartcampus
```

### "Port already in use"
```
Solution:
Frontend default: 5173 (Vite changes automatically)
Backend default: 5000
- Kill existing process: netstat -ano | findstr :5000
- Or change PORT in .env
```

### "Images not uploading"
```
Solution:
1. Check uploads folder exists
2. Ensure write permissions
3. Verify file is jpg/jpeg/png
```

### "Login says wrong password"
```
Solution:
1. Check caps lock
2. Use exact credentials from above
3. Run: npm run seed (in backend folder)
```

### "Cannot see API responses"
```
Solution:
1. Backend must be running on :5000
2. Frontend must be running on :5173
3. Open browser console (F12) to see errors
4. Check backend terminal for error logs
```

## 📊 Features Quick Reference

| Feature | Who | Steps |
|---------|-----|-------|
| Report Issue | Student | Dashboard → "Report New Issue" → Fill → Submit |
| View Issues | All | Dashboard shows relevant issues |
| Assign Issue | Admin | Dashboard → Select issue → "Assign to..." |
| Update Status | Staff | Dashboard → Select issue → Choose new status |
| View Analytics | Admin | Dashboard → Analytics section |
| Add Comment | All | Issue card → "Comments" → Type → Send |
| Manage Staff | Admin | Dashboard → "Add Staff Member" |

## 🗄️ Database Reset

To start fresh with new test data:
```bash
cd smart-campus-backend
npm run seed
```

This will:
1. Clear all existing data
2. Create admin/staff/student accounts
3. Create 6 sample issues
4. Display all credentials

## 📡 API Testing

Test API endpoints with curl or Postman:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@college.edu","password":"pass123","role":"student"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@college.edu","password":"password123"}'

# Get Issues
curl -X GET http://localhost:5000/api/issues \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🎨 UI Preview

### Dark Theme Features:
- Modern glass-morphism cards
- Gradient accents (purple & teal)
- Smooth animations
- Responsive layout
- Dark background with light text
- Icons for quick visual identification

## 💾 File Upload Location
```
smart-campus-backend/uploads/
```

Files named with timestamp:
`1234567890-imagename.jpg`

## 📝 Environment Variables

Backend `.env`:
```
MONGO_URI=mongodb://localhost:27017/smartcampus
JWT_SECRET=supersecretjwtkeyforcampus
PORT=5000
NODE_ENV=development
```

## 🔐 Security Features

✅ JWT authentication
✅ Password hashing with bcrypt
✅ Role-based access control
✅ Protected API routes
✅ File type validation
✅ CORS enabled

## 🚨 If Something Goes Wrong

1. **Check backend terminal for errors** - Most issues show there
2. **Browser console (F12)** - Frontend errors
3. **Restart all services** - Backend + Frontend + MongoDB
4. **Run `npm run seed`** - Reset database
5. **Delete node_modules & npm install** - Fresh dependency install

## ✨ Key Capabilities

### Student
- ✅ Register/Login
- ✅ Report issues with images
- ✅ View personal issues
- ✅ Track status changes
- ✅ Add comments
- ✅ Delete own issues

### Staff
- ✅ View assigned work
- ✅ Update status
- ✅ See issue details
- ✅ View workload

### Admin
- ✅ See all issues
- ✅ Assign to staff
- ✅ Set priority
- ✅ View analytics
- ✅ Manage staff
- ✅ Monitor workload

## 🎓 For Presentation

Show this flow:
1. Open admin dashboard → Show analytics
2. Logout & login as student → Report an issue
3. Logout & login as admin → Show issue assigned
4. Logout & login as staff → Show assigned issue
5. Update status → Show real-time update
6. Back to student → Show resolved status

This demonstrates:
- Role-based access
- Complete workflow
- Real-time updates
- Analytics
- Multi-user coordination

## 🏆 Project Status

✅ Backend: 100% Complete
✅ Frontend: 100% Complete  
✅ Database: 100% Complete
✅ API: 100% Functional
✅ UI: Fully Responsive
✅ Security: Implemented
✅ Testing Data: Ready

**Ready for review and deployment!**
