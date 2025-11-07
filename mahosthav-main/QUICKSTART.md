# 🚀 Mahotsav Quick Start Guide

## Prerequisites
- Node.js 14+ installed
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

The app will automatically open at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production
```bash
npm run build
```

## 📱 Application Routes

| Route | Description |
|-------|-------------|
| `/` | Login Page |
| `/signup` | User Registration |
| `/home` | Home Page with Countdown |
| `/events` | Events Listing |
| `/registration` | Event Registration Form |
| `/admin` | Admin Dashboard |

## 🎨 Features to Test

### Login Page (/)
- ✨ Animated lotus petals background
- 🔐 MH-ID and DOB authentication
- 🎭 Smooth transitions and hover effects

### Signup Page (/signup)
- 📝 Multi-field registration form
- ✅ Success confirmation message
- 🌸 Beautiful gradient backgrounds

### Home Page (/home)
- ⏰ Live countdown to Feb 5, 2026
- 🎯 Sticky navigation bar
- 🎨 Animated floating elements
- 📱 Fully responsive design

### Events Page (/events)
- 🏏 Sports events section
- 🎭 Cultural events section
- 🎯 Tabbed navigation
- 💰 Prize information display

### Registration Page (/registration)
- ☑️ Multi-event selection
- 💵 Dynamic fee calculation
- 👥 Gender-based pricing
- ✉️ Confirmation message

### Admin Panel (/admin)
- 📊 Registration statistics
- 🔍 Status filtering
- ✅ Payment approval system
- 📧 Email notifications

## 🎨 Color Theme

The app uses a custom purple-lotus theme:

- **Primary**: Lotus Purple (#581c87 - #a855f7)
- **Accent**: Bright Yellow (#fbbf24)
- **Secondary**: Lotus Pink (#ec4899)

## 🔧 Technology Stack

- **React 18** - UI Framework
- **React Router v6** - Routing
- **Tailwind CSS 3** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 💡 Tips

1. **Animations**: All pages have smooth transitions powered by Framer Motion
2. **Responsive**: Test on different screen sizes - mobile, tablet, desktop
3. **Hover Effects**: Most interactive elements have hover animations
4. **Scroll Effects**: Navbar changes on scroll in the Home page
5. **Form Validation**: All forms have basic HTML5 validation

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Then restart
npm start
```

### Clear Cache
If you encounter issues:
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Make sure all dependencies are installed:
```bash
npm install --legacy-peer-deps
```

## 📝 Sample Test Data

### Login Credentials (Mock)
- MH-ID: `MH-2026-0001`
- DOB: Any valid date

### Admin Panel
Navigate to `/admin` to see pre-populated registration data

## 🎯 Next Steps

1. ✅ Test all routes and features
2. ✅ Check responsive design on mobile
3. ✅ Test form submissions
4. ✅ Explore animations and effects
5. 🔜 Add backend API integration
6. 🔜 Connect payment gateway
7. 🔜 Implement email service

## 📞 Support

For issues or questions:
- Check the main README.md
- Review component files in `/src/pages`
- Check console for error messages

---

**Happy Testing! 🎉 For Eternal Harmony 🌺**
