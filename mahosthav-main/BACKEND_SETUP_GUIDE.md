# Complete Backend Setup Guide for Mahotsav

## Backend is Ready! Follow these steps:

## Prerequisites
1. MongoDB Compass - Already installed
2. Node.js - Already installed
3. Gmail Account - For sending emails

## Step 1: Configure Email Service

### Get Gmail App Password:
1. Go to Google Account Settings
2. Security > 2-Step Verification (enable it)
3. App Passwords > Generate new
4. Copy the 16-character password

### Update backend/.env:
```
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_char_password
```

## Step 2: Start MongoDB
1. Open MongoDB Compass
2. Click Connect (mongodb://localhost:27017)
3. Keep it running

## Step 3: Start Backend Server

Open NEW terminal:
```bash
cd backend
npm start
```

You should see:
- Connected to MongoDB successfully
- Server is running on port 5000

## Step 4: Keep Both Servers Running

Terminal 1 - Frontend (Port 3000):
```bash
npm start
```

Terminal 2 - Backend (Port 5000):
```bash
cd backend
npm start
```

## Step 5: Test the System

### Test Signup:
1. Go to http://localhost:3000/signup
2. Fill form and submit
3. POPUP: "MH-ID sent to your email"
4. Check email for MH-ID

### Test Registration:
1. Login with credentials
2. Register for events
3. POPUP: "Waiting for admin approval"
4. Check email for confirmation

### Test Admin:
1. Go to http://localhost:3000/admin/login
2. Login: admin@mahotsav.com / admin123
3. Mark registration as paid
4. Student gets approval email!

## Features Implemented

1. Auto-generated MH-IDs (MH-2026-XXXX)
2. Email notifications on signup
3. Email on registration submission
4. Email on admin approval
5. Dynamic database with MongoDB
6. Real-time admin dashboard
7. Search functionality
8. Payment tracking

## View Database
Open MongoDB Compass > mahotsav database
Collections: users, registrations, teamregistrations
