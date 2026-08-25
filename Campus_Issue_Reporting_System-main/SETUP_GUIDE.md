# Smart Campus Issue Reporting System

A comprehensive MERN stack application for managing campus infrastructure issues with real-time tracking and analytics.

## Features

### Student Module
- Register and login
- Report issues with category, description, and image upload
- View personal issue status (Pending/In Progress/Resolved)
- Add comments and track issue progress
- Delete own issues

### Admin Module
- View all reported issues
- Assign issues to maintenance staff with priority levels
- Monitor staff workload and performance
- View comprehensive analytics (issues by category, resolution rates)
- Manage staff members (add/delete)
- Track resolution time analytics

### Maintenance Staff Module
- View assigned issues
- Update issue work status
- View issue details and attachments
- Track assigned workload

## Tech Stack

- **Frontend**: React 19 + Vite + React Router
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **UI Library**: Lucide React Icons
- **HTTP Client**: Axios

## Project Structure

```
smart-campus-backend/
├── controllers/
│   ├── authController.js      # Authentication logic
│   ├── issueController.js     # Issue CRUD operations
│   └── adminController.js     # Admin operations & analytics
├── models/
│   ├── User.js                # User schema
│   └── Issue.js               # Issue schema
├── routes/
│   ├── authRoutes.js          # Auth endpoints
│   ├── issueRoutes.js         # Issue endpoints
│   └── adminRoutes.js         # Admin endpoints
├── middleware/
│   ├── authMiddleware.js      # JWT authentication
│   └── uploadMiddleware.js    # File upload handling
├── uploads/                   # Issue images storage
├── server.js                  # Express app setup
└── .env                       # Environment variables

smart-campus-frontend/
├── src/
│   ├── App.jsx                # Main React component
│   ├── api.js                 # API service layer
│   ├── index.css              # Global styles
│   └── main.jsx               # React entry point
├── package.json
├── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud - MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd smart-campus-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with:
   ```
   MONGO_URI=mongodb://localhost:27017/smartcampus
   JWT_SECRET=supersecretjwtkeyforcampus
   PORT=5000
   NODE_ENV=development
   ```

4. Start MongoDB (if local):
   ```bash
   # On Windows
   mongod
   
   # On macOS
   brew services start mongodb-community
   ```

5. Run backend server:
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd smart-campus-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Issues
- `GET /api/issues` - Get issues (filtered by role)
- `POST /api/issues` - Create new issue
- `GET /api/issues/:id` - Get single issue
- `PUT /api/issues/:id` - Update issue status/priority
- `DELETE /api/issues/:id` - Delete issue
- `POST /api/issues/:id/comment` - Add comment
- `GET /api/issues/category/:category` - Get issues by category

### Admin
- `GET /api/admin/analytics` - Get system analytics
- `GET /api/admin/staff` - Get all staff members
- `GET /api/admin/staff-workload` - Get staff workload statistics
- `POST /api/admin/staff` - Create new staff member
- `DELETE /api/admin/staff/:id` - Delete staff member
- `POST /api/admin/assign-issue` - Assign issue to staff

## Demo Credentials

### Admin
- Email: `admin@college.edu`
- Password: `password123`

### Create Students/Staff
Register through the application or use MongoDB directly.

## Running the Complete Application

### Terminal 1 - Backend:
```bash
cd smart-campus-backend
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd smart-campus-frontend
npm run dev
```

### Terminal 3 - MongoDB (if using local):
```bash
mongod
```

Then open `http://localhost:5173` in your browser.

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (student/admin/staff),
  createdAt: Date,
  updatedAt: Date
}
```

### Issue Model
```javascript
{
  title: String,
  description: String,
  category: String (Electrical/Plumbing/IT/Cleaning/Lab Equipment/Other),
  imageUrl: String,
  status: String (Pending/In Progress/Resolved),
  priority: String (Low/Medium/High),
  reportedBy: ObjectId (User reference),
  assignedTo: ObjectId (User reference),
  comments: [{
    text: String,
    postedBy: ObjectId (User reference),
    createdAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Features in Detail

### Issue Reporting (Students)
1. Click "Report New Issue"
2. Fill in title, description, category
3. Upload image evidence (optional)
4. Submit issue
5. Track status in real-time

### Issue Management (Admin)
1. View all issues in dashboard
2. See analytics on issue trends
3. Assign issues to staff with priority
4. Monitor staff workload
5. Add/remove staff members

### Issue Resolution (Staff)
1. View assigned issues
2. Update status as you work
3. Mark as resolved when complete
4. Receive new assignments

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGO_URI in .env
- Verify connection string format

### API Connection Error
- Ensure backend is running on port 5000
- Check CORS settings in server.js
- Verify firewall settings

### Image Upload Not Working
- Check uploads folder exists
- Verify file permissions
- Ensure multer configuration is correct

## Future Enhancements

- Email notifications for issue updates
- Real-time notifications using WebSockets
- Issue priority queue management
- Mobile application
- SMS notifications
- Advanced reporting and export features
- Integration with campus systems

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## Support

For issues or questions, please contact the development team.

## License

MIT License - Feel free to use this project for educational purposes.
