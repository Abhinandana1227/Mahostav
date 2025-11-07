# 🌺 Mahotsav Cultural Fest - Frontend

> **For Eternal Harmony** - A vibrant cultural and sports festival celebration

## ✨ Features

### 🎯 Core Functionality
- **User Authentication** - Login and Signup with MH-ID system
- **Event Management** - Browse sports and cultural events
- **Event Registration** - Multi-event registration with dynamic fee calculation
- **Admin Dashboard** - Manage registrations and payment approvals
- **Real-time Countdown** - Live countdown timer to event date (Feb 5, 2026)

### 🎨 Design Highlights
- **Purple-Lotus & Yellow/Pink Theme** - Custom color palette
- **Smooth Animations** - Framer Motion for page transitions and interactions
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Glassmorphism Effects** - Modern UI with backdrop blur
- **Floating Elements** - Animated lotus petals and decorative components
- **Gradient Backgrounds** - Animated gradient backgrounds
- **Interactive Cards** - Hover effects and smooth transitions

### 💎 Special Features
- **Gender-based Pricing** - Discounted fees for female participants
- **Multi-event Selection** - Checkbox-based event selection
- **Email Notifications** - Simulated email confirmations
- **Status Tracking** - Pending/Paid status management
- **Stats Dashboard** - Registration analytics for admins
- **Filtering System** - Filter registrations by status

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
mahotsav/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Footer.js          # Reusable footer component
│   ├── pages/
│   │   ├── Login.js           # Login page with authentication
│   │   ├── Signup.js          # User registration page
│   │   ├── Home.js            # Landing page with countdown
│   │   ├── Events.js          # Event listing with tabs
│   │   ├── Registration.js    # Event registration form
│   │   └── Admin.js           # Admin dashboard
│   ├── App.js                 # Main routing component
│   ├── index.js               # Application entry point
│   └── index.css              # Global styles and Tailwind
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
└── package.json               # Dependencies and scripts
```

## 🎨 Tech Stack

- **React 18** - UI library with Hooks
- **React Router v6** - Client-side routing
- **Tailwind CSS 3** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon library

## 🎭 Pages Overview

### 1. Login Page (`/`)
- Mahotsav ID and DOB authentication
- Animated lotus petals background
- Link to signup page

### 2. Signup Page (`/signup`)
- User registration form
- Fields: Name, College ID, Mobile, Email, Gender, DOB
- Success confirmation message

### 3. Home Page (`/home`)
- Hero section with event title
- Live countdown timer to Feb 5, 2026
- Sticky navigation bar
- Feature highlights
- Call-to-action buttons

### 4. Events Page (`/events`)
- Tab-based navigation (All/Sports/Culturals)
- Event cards with details
- Prize information
- Registration links
- Statistics display

### 5. Registration Page (`/registration`)
- Personal information form
- Multi-event selection with checkboxes
- Dynamic fee calculation
- Gender-based pricing
- Success confirmation

### 6. Admin Panel (`/admin`)
- Registration statistics
- Status filtering
- Payment approval system
- Email notification simulation
- Revenue tracking

## 🎨 Custom Theme Colors

```javascript
// Lotus Purple
lotus-purple: {
  50: '#faf5ff',
  ...
  900: '#581c87',
}

// Bright Yellow
bright-yellow: {
  400: '#fbbf24',
  500: '#f59e0b',
}

// Lotus Pink
lotus-pink: {
  400: '#f472b6',
  500: '#ec4899',
  600: '#db2777',
}
```

## ⚡ Custom Animations

- `gradient` - Animated gradient backgrounds (8s loop)
- `float` - Floating animation for elements (3s loop)
- `pulse-slow` - Slow pulse effect (3s)
- `shimmer` - Shimmer effect for highlights (2s)
- `bounce-slow` - Gentle bounce animation (2s)

## 💰 Fee Structure

- **Female Registration**: ₹250 + ₹100 per event
- **Male Registration**: ₹350 + ₹100 per event
- **Others**: ₹300 + ₹100 per event

## 📱 Responsive Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🎯 Future Enhancements

- [ ] Backend API integration
- [ ] Real payment gateway
- [ ] Email service integration
- [ ] User profile management
- [ ] Event schedule/timetable
- [ ] Live score updates
- [ ] Photo gallery
- [ ] Certificate generation
- [ ] Mobile app version

## 🤝 Contributing

This is a festival management system. For any suggestions or improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is created for Mahotsav Cultural Fest 2026.

---

Made with ❤️ for **Mahotsav 2026** - For Eternal Harmony 🌺
