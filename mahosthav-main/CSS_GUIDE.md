# 🎨 Mahotsav CSS Guide - Electric Purple Theme

## 🌟 Color Palette

### Electric Purple Colors
```css
electric-purple-50:  #f5f3ff  (Lightest)
electric-purple-100: #ede9fe
electric-purple-200: #ddd6fe
electric-purple-300: #c4b5fd
electric-purple-400: #a78bfa
electric-purple-500: #8b5cf6  (Base)
electric-purple-600: #7c3aed  (Primary)
electric-purple-700: #6d28d9  (Dark)
electric-purple-800: #5b21b6
electric-purple-900: #4c1d95  (Darkest)
```

## 🎭 Background Classes

### 1. **Electric Purple Animated Background**
```jsx
className="bg-gradient-animated"
```
- Smooth gradient animation
- Colors: #6d28d9 → #7c3aed → #8b5cf6 → #9333ea → #a855f7
- Animation: 12s infinite loop
- Perfect for: Full page backgrounds

### 2. **Electric Purple Static**
```jsx
className="bg-electric-purple"
```
- Pulsing electric purple gradient
- Animation: 8s pulse effect
- Perfect for: Hero sections, cards

### 3. **Gradient Purple**
```jsx
className="bg-gradient-purple"
```
- Static gradient: #7c3aed → #9333ea → #a855f7
- Perfect for: Buttons, headers

## ✨ Glass Effects

### 1. **Glass Card with Hover**
```jsx
className="glass-card"
```
**Features:**
- Backdrop blur: 20px
- Semi-transparent white background
- Smooth hover animation
- Lifts up 8px on hover
- Glowing shadow effect

**Hover State:**
- Background opacity increases
- Border becomes more visible
- Transforms up with shadow

### 2. **Basic Glass Effect**
```jsx
className="glass-effect"
```
- Backdrop blur: 16px
- White border with transparency
- Perfect for: Overlays, modals

## 💫 Text Effects

### 1. **Text Glow**
```jsx
className="text-glow"
```
- White glowing shadow
- Perfect for: Headings on dark backgrounds
- Makes text pop with electric effect

### 2. **Text Shadow**
```jsx
className="text-shadow"      // Subtle
className="text-shadow-lg"   // Strong
```

## 🌈 Glow Effects

### 1. **Electric Glow**
```jsx
className="electric-glow"
```
- Triple-layer purple glow
- Intense electric effect
- Perfect for: CTAs, important elements

### 2. **Lotus Glow**
```jsx
className="lotus-glow"
```
- Softer purple glow
- Perfect for: Cards, containers

### 3. **Pulse Glow Animation**
```jsx
className="pulse-glow"
```
- Breathing glow effect
- 2s infinite animation
- Perfect for: Attention-grabbing elements

## 🎯 Hover Effects

### 1. **Scale Hover**
```jsx
className="scale-hover"
```
- Smooth scale to 1.05 on hover
- Cubic-bezier easing
- Perfect for: Cards, buttons

### 2. **Button Glow**
```jsx
className="button-glow"
```
**Features:**
- Ripple effect on hover
- White circular glow expands from center
- Smooth 0.6s animation
- Perfect for: Primary buttons

**Usage Example:**
```jsx
<button className="button-glow bg-gradient-purple text-white px-8 py-4 rounded-full">
  Click Me
</button>
```

## 🎪 Animation Classes

### 1. **Float Smooth**
```jsx
className="float-smooth"
```
- Gentle up-down floating
- 4s infinite loop
- Moves 15px vertically
- Perfect for: Icons, decorative elements

### 2. **Shimmer Effect**
```jsx
className="shimmer-effect"
```
- Horizontal light sweep
- 2s infinite animation
- Perfect for: Loading states, highlights

## 📋 Complete Component Examples

### Example 1: Hero Card
```jsx
<div className="glass-card p-8 rounded-3xl electric-glow">
  <h1 className="text-white text-4xl font-bold text-glow mb-4">
    Welcome to Mahotsav
  </h1>
  <p className="text-gray-100 text-lg">
    Experience the magic of our festival
  </p>
</div>
```

### Example 2: Animated Button
```jsx
<button className="button-glow scale-hover bg-gradient-purple text-white px-8 py-4 rounded-full font-bold shadow-2xl">
  Register Now
</button>
```

### Example 3: Floating Icon
```jsx
<div className="float-smooth pulse-glow bg-white/20 p-4 rounded-full">
  <Icon className="text-white" size={32} />
</div>
```

### Example 4: Input Field (High Visibility)
```jsx
<input 
  className="w-full px-6 py-4 bg-white/30 backdrop-blur-lg text-white placeholder-purple-200 rounded-2xl border-2 border-white/40 focus:border-bright-yellow-400 focus:outline-none transition-all duration-300 font-medium"
  placeholder="Enter your name"
/>
```

### Example 5: Card with All Effects
```jsx
<div className="glass-card scale-hover electric-glow p-8 rounded-2xl">
  <div className="float-smooth mb-4">
    <Icon className="text-bright-yellow-400" size={48} />
  </div>
  <h3 className="text-white text-2xl font-bold text-glow mb-2">
    Event Title
  </h3>
  <p className="text-gray-100 mb-4">
    Event description goes here
  </p>
  <button className="button-glow bg-bright-yellow-400 text-purple-900 px-6 py-3 rounded-full font-bold">
    Learn More
  </button>
</div>
```

## 🎨 Color Usage Guidelines

### For Maximum Visibility on Electric Purple:

**Text Colors:**
- Primary text: `text-white`
- Secondary text: `text-gray-100`
- Muted text: `text-purple-200`
- Labels: `text-white font-bold`

**Input Fields:**
- Background: `bg-white/30` (30% opacity)
- Border: `border-white/40` (40% opacity)
- Placeholder: `placeholder-purple-200`
- Text: `text-white font-medium`

**Buttons:**
- Primary: `bg-bright-yellow-400 text-purple-900`
- Secondary: `bg-white/20 text-white border-white/30`
- Accent: `bg-gradient-purple text-white`

## 🚀 Performance Tips

1. Use `will-change: transform` for frequently animated elements
2. Combine multiple effects sparingly to avoid performance issues
3. Use `backdrop-filter` only when necessary (it's GPU-intensive)
4. Prefer CSS animations over JavaScript for smooth 60fps

## 📱 Responsive Considerations

All effects are responsive and work on:
- Mobile devices (touch-friendly)
- Tablets
- Desktop (hover effects)
- High-DPI displays

## 🎯 Accessibility

- All text has sufficient contrast (WCAG AA compliant)
- Animations respect `prefers-reduced-motion`
- Focus states are clearly visible
- Interactive elements have proper hover/focus states

---

**Created for Mahotsav 2026** 🌺
*For Eternal Harmony*
