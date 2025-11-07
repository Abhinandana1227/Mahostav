# 🧪 Mahotsav Testing Guide

## 🎯 Quick Test Checklist

Use this guide to test all features of the Mahotsav Cultural Fest application.

---

## 1️⃣ Login Page Testing (/)

### Visual Elements to Check
- [ ] Animated gradient background is visible
- [ ] Floating lotus petals are animating
- [ ] Logo pulses smoothly
- [ ] Form has glass effect/blur
- [ ] Decorative blur circles visible

### Functionality Tests
1. **Empty Form Submission**
   - Click "Login" without entering data
   - ✅ Should show validation errors

2. **Valid Login**
   - Enter MH-ID: `MH-2026-0001`
   - Select any DOB
   - Click "Login to Mahotsav"
   - ✅ Should navigate to `/home`

3. **Signup Link**
   - Click "Signup here"
   - ✅ Should navigate to `/signup`

### Animation Checks
- [ ] Form fades in on page load
- [ ] Input fields have focus ring animation
- [ ] Button scales on hover
- [ ] Lotus petals float and rotate
- [ ] Link underlines on hover

---

## 2️⃣ Signup Page Testing (/signup)

### Visual Elements
- [ ] Gradient background animating
- [ ] Logo floating animation
- [ ] Two-column form layout on desktop
- [ ] Single column on mobile

### Form Tests
1. **Field Validation**
   - Try submitting empty form
   - ✅ All fields should be required

2. **Complete Registration**
   - Name: `John Doe`
   - College ID: `COL-12345`
   - Mobile: `9876543210`
   - Email: `john@example.com`
   - Gender: Select any
   - DOB: Select any date
   - Click "Register for Mahotsav"
   - ✅ Success message appears
   - ✅ Message auto-dismisses after 5 seconds

3. **Login Link**
   - Click "Login here"
   - ✅ Navigates to `/`

### Animation Checks
- [ ] Form fields stagger animate
- [ ] Success message slides in
- [ ] Gender dropdown has smooth transitions
- [ ] Submit button scales on hover

---

## 3️⃣ Home Page Testing (/home)

### Header/Navigation
1. **Scroll Behavior**
   - Scroll down the page
   - ✅ Navbar background appears (blur effect)
   - ✅ Navbar shadow increases

2. **Navigation Links**
   - Click "Events" button
   - ✅ Navigates to `/events`
   - Go back, click "Register"
   - ✅ Navigates to `/registration`

### Countdown Timer
- [ ] Timer shows Days, Hours, Minutes, Seconds
- [ ] Numbers update every second
- [ ] Each block has icon and label
- [ ] Hover effect on blocks works

### Visual Effects
- [ ] Hero title floats up and down
- [ ] Lotus icon between decorative lines
- [ ] Background has floating lotus flowers (8)
- [ ] Feature cards animate on scroll
- [ ] CTA buttons have gradient effects

### Functionality
1. **Explore Events Button**
   - Click button
   - ✅ Navigates to `/events`

2. **Register Now Button**
   - Click button
   - ✅ Navigates to `/registration`

### Footer
- [ ] Footer displays at bottom
- [ ] All links are clickable
- [ ] Social media icons hover animations work

---

## 4️⃣ Events Page Testing (/events)

### Tab Navigation
1. **All Events Tab**
   - Click "All Events"
   - ✅ Shows 8 events (4 sports + 4 culturals)

2. **Sports Tab**
   - Click "Sports"
   - ✅ Shows only 4 sports events
   - ✅ Content fades/transitions

3. **Culturals Tab**
   - Click "Culturals"
   - ✅ Shows only 4 cultural events
   - ✅ Smooth transition

### Event Cards
For each event card, check:
- [ ] Gradient header with icon
- [ ] Event description visible
- [ ] Rules displayed
- [ ] Prize amount shown
- [ ] Contact email visible
- [ ] "Register Now" button works
- [ ] Card scales on hover
- [ ] Shadow expands on hover

### Event List
**Sports Events:**
- [ ] Cricket Championship 🏏
- [ ] Football League ⚽
- [ ] Basketball Showdown 🏀
- [ ] Volleyball Challenge 🏐

**Cultural Events:**
- [ ] Dance Competition 💃
- [ ] Drama & Theatre 🎭
- [ ] Singing Competition 🎤
- [ ] Fashion Show 👗

### Statistics Section
- [ ] Shows "8+" events
- [ ] Shows "₹5L+" prize pool
- [ ] Shows "1000+" participants
- [ ] Cards hover effect works

### Navigation
- [ ] "Back to Home" link works
- [ ] Footer displays correctly

---

## 5️⃣ Registration Page Testing (/registration)

### Personal Information
1. **MH-ID Field**
   - Enter: `MH-2026-0123`
   - ✅ Field accepts input

2. **Gender Selection**
   - Try each option: Female, Male, Others
   - ✅ Fee updates automatically

### Event Selection
1. **Select Multiple Events**
   - Click checkboxes for various events
   - ✅ Cards highlight when selected
   - ✅ Checkmark icon appears
   - ✅ Card scales slightly

2. **Unselect Events**
   - Click selected events again
   - ✅ Deselects properly
   - ✅ Fee updates

### Fee Calculation Testing

**Test Case 1: Female with 2 events**
- Gender: Female
- Events: 2 selected
- Expected: ₹250 + (2 × ₹100) = **₹450**
- [ ] Fee displays correctly

**Test Case 2: Male with 3 events**
- Gender: Male
- Events: 3 selected
- Expected: ₹350 + (3 × ₹100) = **₹650**
- [ ] Fee displays correctly

**Test Case 3: Others with 1 event**
- Gender: Others
- Events: 1 selected
- Expected: ₹300 + (1 × ₹100) = **₹400**
- [ ] Fee displays correctly

### Form Submission
1. **Without Events**
   - Don't select any events
   - Click "Complete Registration"
   - ✅ Alert: "Please select at least one event"

2. **With Events**
   - Select at least 1 event
   - Click "Complete Registration"
   - ✅ Success page appears
   - ✅ Shows event count
   - ✅ Shows total fee
   - ✅ Shows awaiting approval message

3. **After Success**
   - Click "Register for More Events"
   - ✅ Form resets
   - Click "Back to Home"
   - ✅ Navigates to `/home`

### Visual Effects
- [ ] Event cards have category badges (sports/cultural)
- [ ] Selected cards have purple border
- [ ] Fee summary has gradient background
- [ ] Special offer box displays
- [ ] Success modal has spring animation

---

## 6️⃣ Admin Panel Testing (/admin)

### Statistics Cards
- [ ] Total Registrations count correct
- [ ] Pending count matches filtered data
- [ ] Confirmed count matches filtered data
- [ ] Revenue total displays with ₹ symbol
- [ ] Cards have gradient backgrounds
- [ ] Cards animate on page load

### Filter Functionality
1. **All Filter**
   - Click "All"
   - ✅ Shows all 5 registrations

2. **Pending Filter**
   - Click "Pending"
   - ✅ Shows only pending registrations
   - ✅ Table updates with animation

3. **Paid Filter**
   - Click "Paid"
   - ✅ Shows only paid registrations

### Registration Table
For each row, verify:
- [ ] MH-ID displays with icon
- [ ] Name and email shown
- [ ] Events listed with bullet points
- [ ] Fee amount in green
- [ ] Status badge (Pending/Paid)
- [ ] Action button visible for pending
- [ ] "Email Sent" shows for paid

### Payment Approval
1. **Mark as Paid**
   - Find a pending registration
   - Click "Mark as Paid"
   - ✅ Status changes to "Paid"
   - ✅ Badge color changes to green
   - ✅ Button changes to "Email Sent"
   - ✅ Email notification appears at top
   - ✅ Notification auto-dismisses after 3s
   - ✅ Stats update automatically

### Sample Data Check
Verify these registrations exist:
- [ ] Priya Sharma (MH-2026-0001)
- [ ] Rahul Kumar (MH-2026-0002)
- [ ] Ananya Reddy (MH-2026-0003)
- [ ] Vikram Singh (MH-2026-0004) - Paid
- [ ] Sneha Patel (MH-2026-0005) - Paid

### Visual Effects
- [ ] Table rows hover highlight
- [ ] Filter buttons have active state
- [ ] Status badges colored correctly
- [ ] Email notification slides in/out

---

## 7️⃣ Footer Testing (All Pages)

### Content Check
- [ ] Mahotsav logo and tagline
- [ ] "For Eternal Harmony" text

### Quick Links
Test each link:
- [ ] Home → `/home`
- [ ] Events → `/events`
- [ ] Registration → `/registration`
- [ ] Admin Panel → `/admin`
- [ ] Links underline on hover
- [ ] Yellow color on hover

### Contact Information
- [ ] Email: info@mahotsav.com (clickable)
- [ ] Phone: +91 123 456 7890 (clickable)
- [ ] Location: Campus Grounds
- [ ] Icons display correctly

### Social Media
Test hover effects on:
- [ ] Instagram icon
- [ ] Facebook icon
- [ ] Twitter icon
- [ ] YouTube icon
- [ ] Each icon lifts on hover
- [ ] Background color changes on hover

### Bottom Bar
- [ ] Copyright year is current (2025)
- [ ] Privacy Policy link exists
- [ ] Terms of Service link exists
- [ ] FAQ link exists

---

## 8️⃣ Responsive Design Testing

### Mobile (< 768px)
- [ ] Navigation stacks vertically
- [ ] Forms are single column
- [ ] Cards stack in single column
- [ ] Text sizes reduce appropriately
- [ ] Buttons are full width
- [ ] Countdown blocks wrap properly
- [ ] Footer stacks vertically

### Tablet (768px - 1024px)
- [ ] Two-column layouts work
- [ ] Navigation is horizontal
- [ ] Event grid shows 2 columns
- [ ] Forms use two columns where appropriate

### Desktop (> 1024px)
- [ ] Three-column layouts display
- [ ] Full width content centered
- [ ] Maximum width constraints apply
- [ ] All hover effects work

### Test on Multiple Devices
- [ ] Chrome DevTools mobile view
- [ ] Actual mobile device
- [ ] Tablet device
- [ ] Desktop browser
- [ ] Different screen sizes

---

## 9️⃣ Animation & Performance Testing

### Page Load Animations
For each page:
- [ ] Elements fade in smoothly
- [ ] No layout shift
- [ ] Animations complete properly
- [ ] No flickering

### Hover Effects
- [ ] Buttons scale smoothly
- [ ] Cards lift on hover
- [ ] Links underline appears
- [ ] Colors transition smoothly
- [ ] Icons rotate/scale appropriately

### Scroll Effects
- [ ] Navbar changes on scroll
- [ ] Smooth scroll behavior
- [ ] Elements animate on scroll
- [ ] Footer appears properly

### Performance
- [ ] Page loads quickly
- [ ] Animations are smooth (60fps)
- [ ] No lag on interactions
- [ ] Browser doesn't freeze

---

## 🔟 Browser Compatibility Testing

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

For each browser, verify:
- [ ] Layout displays correctly
- [ ] Animations work
- [ ] Forms function properly
- [ ] Navigation works
- [ ] Colors render accurately

---

## 🐛 Known Issues to Check

### Common Issues
1. **Countdown Timer**
   - Timer should update every second
   - Check if time calculation is correct

2. **Form Validation**
   - HTML5 validation should work
   - Required fields should be enforced

3. **Route Navigation**
   - All links should navigate correctly
   - Browser back button should work

### Edge Cases
- [ ] Submit form with very long text
- [ ] Select all events in registration
- [ ] Mark all admin entries as paid
- [ ] Resize browser window during animations

---

## ✅ Final Checklist

Before marking as complete:
- [ ] All 6 pages load correctly
- [ ] All navigation links work
- [ ] All forms submit properly
- [ ] All animations are smooth
- [ ] Responsive design works
- [ ] No console errors
- [ ] Footer on all pages
- [ ] All buttons are clickable
- [ ] All hover effects work
- [ ] Performance is acceptable

---

## 📊 Test Results Template

```
Date: _______________
Tester: ______________

Page         | Status | Issues Found
-------------|--------|-------------
Login        | ✅ ❌  | 
Signup       | ✅ ❌  | 
Home         | ✅ ❌  | 
Events       | ✅ ❌  | 
Registration | ✅ ❌  | 
Admin        | ✅ ❌  | 

Overall: PASS / FAIL
Notes: ____________________________
```

---

## 🎯 Testing Tips

1. **Clear Browser Cache** between tests
2. **Check Console** for errors (F12)
3. **Test in Incognito** mode
4. **Use Different Viewports**
5. **Test Touch Interactions** on mobile
6. **Verify Accessibility** with keyboard navigation

---

**Happy Testing! 🎉**

For issues, check console logs and verify all dependencies are installed correctly.
