# Database Integration Guide for Admin Authentication

## Current Status
✅ Admin login page is functional  
✅ Accepts any non-empty credentials (temporary)  
⏳ Database integration pending

## Quick Start: Adding Database Authentication

### Step 1: Update AdminLogin.js

In `src/pages/AdminLogin.js`, the authentication code is ready for database integration. Simply uncomment lines 49-72 in the `handleSubmit` function.

**Current Code (lines 38-47):**
```javascript
if (formData.username.trim() && formData.password.trim()) {
  sessionStorage.setItem('adminAuthenticated', 'true');
  sessionStorage.setItem('adminLoginTime', new Date().getTime());
  sessionStorage.setItem('adminUsername', formData.username);
  navigate('/admin/dashboard');
} else {
  setError('Please enter both username and password.');
  setIsLoading(false);
}
```

**Replace with (uncomment lines 49-72):**
```javascript
fetch('/api/admin/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    sessionStorage.setItem('adminAuthenticated', 'true');
    sessionStorage.setItem('adminLoginTime', new Date().getTime());
    sessionStorage.setItem('adminUsername', data.username);
    sessionStorage.setItem('adminToken', data.token);
    navigate('/admin/dashboard');
  } else {
    setError(data.message || 'Invalid credentials. Access denied.');
    setIsLoading(false);
  }
})
.catch(error => {
  setError('Authentication failed. Please try again.');
  setIsLoading(false);
});
```

### Step 2: Create Backend API Endpoint

#### Option A: Node.js + Express + MySQL

```javascript
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

// Database connection
const pool = mysql.createPool({
  host: 'localhost',
  user: 'your_db_user',
  password: 'your_db_password',
  database: 'mahotsav_db'
});

// Secret key for JWT (store in environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Admin login endpoint
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Validate input
    if (!username || !password) {
      return res.json({ 
        success: false, 
        message: 'Username and password are required' 
      });
    }
    
    // Query database for admin user
    const [rows] = await pool.query(
      'SELECT * FROM admins WHERE username = ?',
      [username]
    );
    
    if (rows.length === 0) {
      return res.json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    const admin = rows[0];
    
    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    
    if (!isValidPassword) {
      return res.json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        id: admin.id, 
        username: admin.username,
        role: 'admin'
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    // Log successful login (optional)
    await pool.query(
      'INSERT INTO admin_login_logs (admin_id, login_time, ip_address) VALUES (?, NOW(), ?)',
      [admin.id, req.ip]
    );
    
    res.json({ 
      success: true, 
      username: admin.username,
      token: token
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error. Please try again.' 
    });
  }
});

app.listen(3001, () => {
  console.log('API server running on port 3001');
});
```

#### Option B: Node.js + Express + MongoDB

```javascript
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/mahotsav_db');

// Admin schema
const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  email: String,
  created_at: { type: Date, default: Date.now }
});

const Admin = mongoose.model('Admin', adminSchema);

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.json({ 
        success: false, 
        message: 'Username and password are required' 
      });
    }
    
    const admin = await Admin.findOne({ username });
    
    if (!admin) {
      return res.json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    
    if (!isValidPassword) {
      return res.json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({ 
      success: true, 
      username: admin.username,
      token: token
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error. Please try again.' 
    });
  }
});

app.listen(3001, () => {
  console.log('API server running on port 3001');
});
```

### Step 3: Database Schema

#### MySQL Schema:
```sql
CREATE TABLE admins (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  full_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP NULL,
  is_active BOOLEAN DEFAULT TRUE
);

-- Optional: Login logs table
CREATE TABLE admin_login_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  admin_id INT,
  login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45),
  FOREIGN KEY (admin_id) REFERENCES admins(id)
);

-- Insert sample admin (password: Admin@123)
INSERT INTO admins (username, password_hash, email, full_name) 
VALUES (
  'admin@mahotsav',
  '$2b$10$YourHashedPasswordHere',
  'admin@mahotsav.com',
  'Admin User'
);
```

### Step 4: Create Admin User with Hashed Password

```javascript
const bcrypt = require('bcrypt');

async function createAdmin() {
  const password = 'YourSecurePassword123!';
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  console.log('Hashed password:', hash);
  // Use this hash in your database INSERT statement
}

createAdmin();
```

### Step 5: Configure CORS (if frontend and backend are on different ports)

```javascript
const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:3000', // Your React app URL
  credentials: true
}));
```

### Step 6: Update package.json proxy (optional)

Add to your React app's `package.json`:
```json
"proxy": "http://localhost:3001"
```

This allows you to use `/api/admin/login` instead of `http://localhost:3001/api/admin/login`.

## Testing the Integration

1. Start your backend server (e.g., `node server.js`)
2. Start your React app (`npm start`)
3. Navigate to `/admin/login`
4. Enter credentials from your database
5. Verify successful login and redirect to dashboard

## Security Checklist

- [ ] Passwords are hashed with bcrypt (minimum 10 rounds)
- [ ] JWT secret is stored in environment variables
- [ ] HTTPS is enabled in production
- [ ] Rate limiting is implemented
- [ ] Input validation is in place
- [ ] SQL injection protection is enabled
- [ ] CORS is properly configured
- [ ] Sensitive data is not logged
- [ ] Session timeout is implemented (24 hours)
- [ ] Failed login attempts are logged

## Environment Variables

Create a `.env` file in your backend:
```
JWT_SECRET=your-very-secure-random-string-here
DB_HOST=localhost
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=mahotsav_db
PORT=3001
```

## Need Help?

Refer to:
- `ADMIN_CREDENTIALS.md` - Current authentication setup
- `src/pages/AdminLogin.js` - Frontend login component
- `src/components/ProtectedRoute.js` - Route protection logic

---

**Ready to integrate?** Follow the steps above and you'll have database authentication working in no time!
