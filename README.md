# GTG Perfumes - HTML Developer Assignment

## 📁 Project Structure

Create the following folder structure:

```
gtg-perfumes/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── main.js
└── README.md
```

## ✨ Features Implemented

### 1. **Product Gallery Navigation**
- ✅ Arrow buttons (left/right)
- ✅ Thumbnail clicks
- ✅ Dot navigation
- ✅ Keyboard support (arrow keys)
- ✅ Touch swipe gestures
- ✅ All controls are synchronized

### 2. **Dynamic Add to Cart**
- ✅ 3 Fragrance options × 3 Purchase types = 9 unique URLs
- ✅ Button text changes dynamically
- ✅ URL updates based on selections
- ✅ Success notification on add

### 3. **Subscription Details**
- ✅ Smooth expand/collapse animation
- ✅ Only selected subscription shows
- ✅ Different benefits for each type

### 4. **Animated Statistics**
- ✅ Counts from 0 to target value (84%, 78%, 89%, 90%)
- ✅ Triggers when section enters viewport
- ✅ Smooth 2-second animation
- ✅ Only animates once

### 5. **Comparison Table**
- ✅ Semantic HTML `<table>` element
- ✅ Responsive with horizontal scroll on mobile
- ✅ Scroll hint for mobile users

### 6. **Responsive Design**
- ✅ Desktop (1200px+)
- ✅ Tablet (768px-1024px) with hamburger menu
- ✅ Mobile (<768px) optimized layout
- ✅ Small mobile (<480px) ultra-compact

## 🎯 How It Works

### Gallery Navigation
```javascript
// Updates main image, thumbnails, and dots
// Supports: clicks, keyboard arrows, touch swipes
updateGallery(index)
```

### Add to Cart Logic
```javascript
// Generates unique URL based on selections
const key = `${fragrance}-${purchase}`;
const url = urlMap[key];
// Example: 'floral-single' → '/cart/add?product=floral&type=single-subscription'
```

### Statistics Animation
```javascript
// Uses Intersection Observer API
// Triggers at 50% visibility
// Animates over 2 seconds using setInterval
```

## 📱 Testing Checklist

### Functionality
- Gallery arrows work
- Thumbnails update main image
- Dots navigate correctly
- Keyboard arrows work
- Touch swipe works on mobile
- Radio buttons select properly
- Add to cart URL changes
- Subscription sections expand/collapse
- Statistics animate on scroll
- Hamburger menu works

### Responsiveness
- Desktop layout (1200px+)
- Tablet layout (768px-1024px)
- Mobile layout (320px-767px)
- Landscape orientation
- All breakpoints smooth

### Accessibility
- Keyboard navigation works
- Focus indicators visible
- ARIA labels present
- Skip to content link works

### Cross-Browser
- [ ] Chrome

## 📊 Performance
- Lazy loading images
- Optimized animations (60fps)
- Efficient event handlers
- Minimal JavaScript
- Clean CSS with no bloat

## 🎓 Code Quality

- ✅ Semantic HTML5
- ✅ BEM-like CSS naming
- ✅ ES6+ JavaScript
- ✅ Comprehensive comments
- ✅ Accessible markup
- ✅ Production-ready
