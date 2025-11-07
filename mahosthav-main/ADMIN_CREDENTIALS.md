# Admin Access Configuration

## ⚠️ IMPORTANT - TEMPORARY SETUP

This document describes the current admin authentication setup for the Mahotsav Cultural Fest Admin Dashboard.

### Current Status: DEVELOPMENT MODE

**Access URL:** `/admin/login` or `/admin`

**Current Behavior:** Accepts ANY username and password (for testing purposes only)

> ⚠️ **Note:** The system currently accepts any non-empty credentials to allow for easy testing. Database authentication will be implemented next.

---

## Security Features

1. **Session-Based Authentication**: Admin sessions are stored in browser sessionStorage
2. **Session Expiry**: Sessions automatically expire after 24 hours
3. **Protected Routes**: Admin dashboard is only accessible after successful authentication
4. **Logout Functionality**: Secure logout button clears session and redirects to login

## Next Steps: Database Integration

To integrate with your database, update the `handleSubmit` function in `src/pages/AdminLogin.js`:

1. **Uncomment the fetch API code** (lines 49-72 in AdminLogin.js)
2. **Create a backend API endpoint** at `/api/admin/login` that:
   - Receives username and password
   - Validates against your database
   - Returns success/failure with appropriate messages
   - Returns a secure token (JWT recommended)
3. **Update the authentication logic** to use the API response

### Example Backend API Structure (Node.js/Express):

```javascript
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;
  
  // Query your database
  const admin = await db.query('SELECT * FROM admins WHERE username = ?', [username]);
  
  if (admin && await bcrypt.compare(password, admin.password_hash)) {
    const token = jwt.sign({ id: admin.id, username: admin.username }, SECRET_KEY);
    res.json({ success: true, username: admin.username, token });
  } else {
    res.json({ success: false, message: 'Invalid credentials' });
  }
});
```

## Accessing the Admin Panel (Current Setup)

1. Navigate to the website
2. Click on "Admin Panel" in the footer
3. Enter ANY username and password (both fields must be non-empty)
4. You will be redirected to the Admin Dashboard

## Production Security Recommendations

When implementing database authentication, ensure:

- ✅ Store passwords using strong hashing (bcrypt, argon2, etc.)
- ✅ Use JWT tokens or secure session management
- ✅ Implement rate limiting to prevent brute force attacks
- ✅ Add audit logging for all admin actions
- ✅ Use HTTPS in production
- ✅ Implement CSRF protection
- ✅ Consider role-based access control (RBAC) if multiple admin levels are needed
- ✅ Add 2FA (Two-Factor Authentication) for enhanced security

---

**Last Updated:** November 6, 2025  
**Status:** Development Mode - Database Integration Pending
