# Mahotsav Backend API

Backend server for Mahotsav Cultural Fest with MongoDB database and email notifications.

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure MongoDB

Make sure MongoDB is running on your system:
- Open MongoDB Compass
- Connect to `mongodb://localhost:27017`
- Database `mahotsav` will be created automatically

### 3. Configure Email Service

Update `.env` file with your Gmail credentials:

```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

**To get Gmail App Password:**
1. Go to Google Account Settings
2. Security → 2-Step Verification (enable it)
3. App Passwords → Generate new app password
4. Copy the 16-character password to `.env`

### 4. Update Environment Variables

Edit `backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/mahotsav
PORT=5000
JWT_SECRET=your_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@mahotsav.com
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:3000
```

### 5. Start Backend Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

Server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication

- **POST** `/api/auth/signup` - User signup (generates MH-ID)
- **POST** `/api/auth/login` - User login
- **POST** `/api/auth/admin/login` - Admin login
- **GET** `/api/auth/profile` - Get user profile

### Registration

- **POST** `/api/registration/submit` - Submit individual registration
- **GET** `/api/registration/my-registrations/:mhId` - Get user's registrations
- **POST** `/api/registration/team/submit` - Submit team registration
- **GET** `/api/registration/team/my-registrations/:mhId` - Get team registrations

### Admin

- **GET** `/api/admin/registrations` - Get all registrations (with filters)
- **PUT** `/api/admin/registrations/:id/mark-paid` - Mark registration as paid
- **GET** `/api/admin/team-registrations` - Get all team registrations
- **PUT** `/api/admin/team-registrations/:id/mark-paid` - Mark team as paid
- **GET** `/api/admin/stats` - Get dashboard statistics
- **GET** `/api/admin/search-users` - Search users by MH-ID/name

## 🗄️ Database Schema

### Users Collection
- mhId (unique)
- name
- email (unique)
- password (hashed)
- gender
- phone
- college
- isAdmin
- createdAt

### Registrations Collection
- mhId (ref: User)
- name
- email
- gender
- events (array)
- fee
- status (pending/completed/rejected)
- registeredOn
- paidOn

### TeamRegistrations Collection
- teamId (unique)
- groupName
- category
- event
- teamLeaderName
- teamLeaderEmail
- teamLeaderMhId (ref: User)
- memberIds (array)
- memberCount
- fee
- status
- registeredOn
- paidOn

## 📧 Email Notifications

The system sends automatic emails for:

1. **Signup** - MH-ID sent to user's email
2. **Registration** - Confirmation email with pending status
3. **Payment Approval** - Confirmation email when admin marks as paid

## 🔐 Admin Credentials

Default admin login:
- Email: `admin@mahotsav.com`
- Password: `admin123`

(Change these in `.env` file)

## 🧪 Testing

### Test Signup
```bash
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "gender": "Male",
  "phone": "1234567890",
  "college": "Test College"
}
```

### Test Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

## 📊 MongoDB Compass

View your data in MongoDB Compass:
1. Connect to `mongodb://localhost:27017`
2. Select `mahotsav` database
3. View collections: `users`, `registrations`, `teamregistrations`

## 🛠️ Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check if port 27017 is available

**Email Not Sending:**
- Verify Gmail app password is correct
- Enable "Less secure app access" if needed
- Check spam folder

**Port Already in Use:**
- Change PORT in `.env` file
- Kill process using port 5000

## 📝 Notes

- MH-IDs are auto-generated in format: `MH-2026-XXXX`
- Team IDs are auto-generated in format: `TS-XXXXXX`
- All passwords are hashed using bcrypt
- JWT tokens expire in 7 days
