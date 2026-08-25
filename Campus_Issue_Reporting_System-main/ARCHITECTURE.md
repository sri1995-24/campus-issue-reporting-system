# Smart Campus Issue Reporting System - Architecture Guide

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (React + Vite)                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Login Page   │  │ Register     │  │ Dashboard Pages      │   │
│  └──────────────┘  │ Page         │  │ - Student            │   │
│                    └──────────────┘  │ - Staff              │   │
│                                      │ - Admin              │   │
│                                      └──────────────────────┘   │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Components: IssueCard, Forms, Analytics, Comments        │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Context: AuthProvider (user, login, logout)             │ │
│  │  Routing: React Router (protected routes)                 │ │
│  │  Styling: CSS variables, glass-morphism, responsive       │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓ (Axios HTTP)
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                  API LAYER (Express.js Server)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Routes:                                                   │   │
│  │ - /api/auth (register, login)                           │   │
│  │ - /api/issues (CRUD, comment, category)                 │   │
│  │ - /api/admin (analytics, staff, assignment)             │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Middleware:                                               │   │
│  │ - authMiddleware (JWT verification, roles)               │   │
│  │ - uploadMiddleware (Multer file handling)                │   │
│  │ - CORS (cross-origin requests)                           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Controllers:                                              │   │
│  │ - authController (JWT generation, password hashing)      │   │
│  │ - issueController (CRUD operations, comments)            │   │
│  │ - adminController (analytics, staff management)          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓ (Mongoose)
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                 DATABASE LAYER (MongoDB)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────┐      ┌──────────────────────────┐     │
│  │   Users Collection   │      │    Issues Collection     │     │
│  ├──────────────────────┤      ├──────────────────────────┤     │
│  │ - _id                │      │ - _id                    │     │
│  │ - name               │      │ - title                  │     │
│  │ - email              │      │ - description            │     │
│  │ - password (hashed)  │      │ - category               │     │
│  │ - role               │      │ - imageUrl               │     │
│  │ - createdAt          │      │ - status                 │     │
│  │ - updatedAt          │      │ - priority               │     │
│  │                      │      │ - reportedBy (ref)       │     │
│  │ Roles:               │      │ - assignedTo (ref)       │     │
│  │ • student            │      │ - comments []            │     │
│  │ • staff              │      │ - createdAt              │     │
│  │ • admin              │      │ - updatedAt              │     │
│  └──────────────────────┘      └──────────────────────────┘     │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

### Issue Reporting Flow:
```
Student
   │
   ├─→ Fill Form (title, description, category, image)
   │
   └─→ Submit Issue
       │
       ├─→ Frontend validates input
       │
       ├─→ Frontend sends POST /api/issues
       │
       ├─→ Backend authMiddleware (JWT verification)
       │
       ├─→ Backend issueController.createIssue()
       │
       ├─→ Multer processes image upload
       │
       ├─→ Issue saved to MongoDB
       │
       └─→ Response returned to frontend
           │
           └─→ Issue card displays in dashboard
```

### Issue Assignment Flow:
```
Admin
   │
   ├─→ View all issues
   │
   ├─→ Select issue
   │
   ├─→ Choose staff member
   │
   └─→ Click "Assign"
       │
       ├─→ Frontend sends POST /api/admin/assign-issue
       │
       ├─→ Backend authMiddleware (verify admin role)
       │
       ├─→ Backend adminController.assignIssue()
       │
       ├─→ Update Issue.assignedTo and status
       │
       ├─→ Save to MongoDB
       │
       └─→ Staff notified (dashboard updated)
           │
           └─→ Staff sees assigned issue
```

### Status Update Flow:
```
Staff
   │
   ├─→ View assigned issue
   │
   ├─→ Select new status
   │
   └─→ Status updates
       │
       ├─→ Frontend sends PUT /api/issues/:id
       │
       ├─→ Backend authMiddleware (JWT verification)
       │
       ├─→ Backend issueController.updateIssue()
       │
       ├─→ Update Issue.status in MongoDB
       │
       ├─→ Response returned
       │
       └─→ Dashboard refreshes
           │
           └─→ Student sees updated status
```

## Authentication Flow

```
┌─────────────────────────────────────────────────┐
│         User Registration/Login                  │
├─────────────────────────────────────────────────┤
│                                                   │
│  1. User enters email + password                 │
│     │                                             │
│     └─→ Frontend sends to /api/auth/login        │
│                                                   │
│  2. Backend authController.loginUser()           │
│     │                                             │
│     ├─→ Find user by email                       │
│     │                                             │
│     ├─→ bcrypt.compare(password, hashed)         │
│     │                                             │
│     └─→ Generate JWT token                       │
│         │ jwt.sign({ id }, JWT_SECRET, {         │
│         │   expiresIn: '30d'                      │
│         │ })                                      │
│                                                   │
│  3. Return user data + token to frontend         │
│     │                                             │
│     └─→ Frontend stores in localStorage          │
│                                                   │
│  4. Protected API calls include Bearer token     │
│     │ Authorization: Bearer <token>              │
│     │                                             │
│     └─→ Backend authMiddleware verifies token    │
│         │                                         │
│         └─→ jwt.verify(token, JWT_SECRET)        │
│                                                   │
│  5. User object attached to request              │
│     │ req.user = await User.findById(decoded.id) │
│     │                                             │
│     └─→ Route handler proceeds                   │
│                                                   │
└─────────────────────────────────────────────────┘
```

## Role-Based Access Control

```
Request arrives
   │
   ├─→ authMiddleware
   │   │
   │   └─→ Verify JWT token
   │       │
   │       └─→ req.user populated
   │
   ├─→ (Optional) Role checking middleware
   │   │
   │   ├─→ admin(req, res, next)
   │   │   └─→ Check req.user.role === 'admin'
   │   │
   │   ├─→ staff(req, res, next)
   │   │   └─→ Check req.user.role === 'staff' OR 'admin'
   │   │
   │   └─→ Return 401 if unauthorized
   │
   └─→ Route handler executes
       │
       └─→ Uses req.user for database queries
```

## File Upload Process

```
User selects image file
   │
   └─→ Frontend Form (multipart/form-data)
       │
       └─→ POST /api/issues with file
           │
           ├─→ uploadMiddleware (Multer)
           │   │
           │   ├─→ Check MIME type (jpg/jpeg/png)
           │   │
           │   ├─→ Create /uploads directory if needed
           │   │
           │   └─→ Save file with timestamp
           │       filename: 1234567890-imagename.jpg
           │
           ├─→ issueController.createIssue()
           │   │
           │   ├─→ Extract file path
           │   │   imageUrl: /uploads/1234567890-imagename.jpg
           │   │
           │   └─→ Save to MongoDB
           │
           └─→ Frontend renders image
               └─→ <img src="http://localhost:5000/uploads/..." />
```

## Component Hierarchy

```
App
│
├─→ AuthProvider
│   │
│   └─→ BrowserRouter
│       │
│       ├─→ Navbar
│       │   │
│       │   └─→ Shows user info (if logged in)
│       │
│       └─→ Routes
│           │
│           ├─→ /login → Login component
│           │
│           ├─→ /register → Register component
│           │
│           ├─→ / → HomePage
│           │   │
│           │   ├─→ StudentDashboard
│           │   │   ├─→ ReportForm
│           │   │   └─→ IssueCard (multiple)
│           │   │       └─→ Comments section
│           │   │
│           │   ├─→ StaffDashboard
│           │   │   └─→ IssueCard (assigned issues)
│           │   │
│           │   └─→ AdminDashboard
│           │       ├─→ Analytics cards
│           │       ├─→ StaffManagement
│           │       ├─→ StaffWorkload cards
│           │       └─→ IssueAssignment
│           │
│           └─→ Catch-all redirect to /
```

## Database Relationships

```
┌──────────────┐                    ┌──────────────┐
│    User      │                    │    Issue     │
├──────────────┤                    ├──────────────┤
│ _id (PK)     │                    │ _id (PK)     │
│ name         │                    │ title        │
│ email        │                    │ description  │
│ password     │◄────────────────────│ reportedBy   │
│ role         │                    │              │
│ (other)      │                    │ assignedTo   │
└──────────────┘                    │ (optional)   │
       ▲                            │              │
       │                            │ comments []  │
       │                            │ {            │
       └────────────────────────────│  postedBy    │
             (in comments array)     │ }            │
                                    │ (other)      │
                                    └──────────────┘
```

## Query Examples

### Get Issues for Student:
```javascript
// In issueController.getIssues()
if (req.user.role === 'student') {
  issues = await Issue.find({ reportedBy: req.user._id })
    .populate('reportedBy', 'name email')
    .populate('assignedTo', 'name email')
    .populate('comments.postedBy', 'name email')
    .sort('-createdAt');
}
// Returns only issues reported by this student
```

### Get Analytics:
```javascript
// In adminController.getAnalytics()
const totalIssues = await Issue.countDocuments();
const categoryStats = await Issue.aggregate([
  { $group: { _id: '$category', count: { $sum: 1 } } }
]);
// Returns statistics grouped by category
```

### Get Staff Workload:
```javascript
// In adminController.getStaffWorkload()
const staffWorkload = await User.aggregate([
  { $match: { role: 'staff' } },
  {
    $lookup: {
      from: 'issues',
      localField: '_id',
      foreignField: 'assignedTo',
      as: 'issues'
    }
  },
  // Returns staff with their assigned issues
]);
```

## Security Layers

```
Request
  │
  ├─→ CORS check (allowed origins)
  │
  ├─→ JWT verification (authMiddleware)
  │   └─→ Invalid/expired token → 401 Unauthorized
  │
  ├─→ Role check (if needed)
  │   └─→ Insufficient role → 401 Unauthorized
  │
  ├─→ Input validation
  │   └─→ Invalid data → 400 Bad Request
  │
  ├─→ File type check (for uploads)
  │   └─→ Invalid file → Rejection
  │
  └─→ Database operation
      └─→ Save/update/delete with user context
```

## Error Handling Flow

```
Error occurs
  │
  └─→ try-catch block
      │
      ├─→ Log error
      │
      ├─→ Determine error type
      │   │
      │   ├─→ Validation error → 400
      │   │
      │   ├─→ Authentication error → 401
      │   │
      │   ├─→ Authorization error → 401
      │   │
      │   ├─→ Not found → 404
      │   │
      │   └─→ Server error → 500
      │
      └─→ Send JSON response
          │ {
          │   message: "Error description"
          │ }
          │
          └─→ Frontend displays error message
```

## Performance Optimizations

```
Database Level:
  - Index on User.email (unique)
  - Index on Issue.reportedBy (for quick filtering)
  - Index on Issue.assignedTo (for staff queries)
  - Aggregation pipelines for analytics

API Level:
  - Lean queries when updating
  - Population optimization (select only needed fields)
  - Caching with JWT tokens

Frontend Level:
  - Lazy component loading
  - Conditional rendering
  - Efficient state updates
  - CSS optimization
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────┐
│         Production Environment                   │
├─────────────────────────────────────────────────┤
│                                                   │
│  Frontend: Served via Vite (or build output)    │
│  └─→ http://domain.com/                          │
│                                                   │
│  Backend: Node.js Express server                │
│  └─→ http://api.domain.com/ or port 5000        │
│                                                   │
│  Database: MongoDB Cloud (Atlas)                │
│  └─→ mongodb+srv://user:pass@cluster...        │
│                                                   │
│  File Storage: Cloud storage or server uploads   │
│  └─→ /uploads directory                         │
│                                                   │
│  SSL/TLS: HTTPS encryption                      │
│  Environment: Production with NODE_ENV=prod     │
│                                                   │
└─────────────────────────────────────────────────┘
```

This architecture ensures scalability, security, and maintainability for the Smart Campus Issue Reporting System!
