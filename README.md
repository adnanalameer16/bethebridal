# 💍 Be The Bridal Studio - Premium Jewelry E-commerce MVP

A beautiful, responsive single-page e-commerce application for a high-end jewelry brand. Built with React and custom CSS for a "Product First" aesthetic.

![Project Status](https://img.shields.io/badge/Status-MVP-success)
![React](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-7.2-purple)

---

## 🌟 Features

✨ **Modern & Minimal Design** - Clean, elegant UI with custom CSS (No frameworks)  
🛒 **Smart Shopping Cart** - Persistent cart with localStorage  
📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop  
🎨 **Smooth Animations** - CSS-based animations for enhanced UX  
🔍 **Category Filtering** - Easy navigation through product categories  
📄 **Pagination** - Efficient browsing with 12 items per page  
🖼️ **Image Fallback** - Graceful placeholder handling for missing images  

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd bethebridal
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

---

## 📂 Project Structure

```
bethebridal/
├── public/
│   └── images/              # Product images
│       ├── necklaces/
│       ├── earrings/
│       ├── rings/
│       ├── watches/
│       └── bangles/
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ShopSection.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartDrawer.jsx
│   │   └── Footer.jsx
│   ├── context/             # State management
│   │   └── ShopContext.jsx
│   ├── data/                # Mock data
│   │   └── products.js
│   ├── App.jsx              # Main app component
│   ├── App.css              # App styles
│   └── index.css            # Global styles & design system
└── package.json
```

---

## 🎨 Design System

### Color Palette
```css
--color-bg: #FAFAFA        /* Background */
--color-text: #333333      /* Primary text */
--color-accent: #D4AF37    /* Muted gold accent */
--color-footer: #222222    /* Footer background */
```

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Lato (sans-serif)

---

## 📸 Adding Your Images

### Image Naming Convention
Place images in `public/images/[category]/` with this pattern:

```
necklace1.jpg, necklace2.jpg, ..., necklace10.jpg
earring1.jpg, earring2.jpg, ..., earring10.jpg
ring1.jpg, ring2.jpg, ..., ring10.jpg
watch1.jpg, watch2.jpg, ..., watch10.jpg
bangle1.jpg, bangle2.jpg, ..., bangle10.jpg
```

### Image Guidelines
- **Format**: JPG or JPEG
- **Aspect Ratio**: 1:1 (square) or 4:5 (portrait)
- **Resolution**: Minimum 800x800px
- **File Size**: Under 500KB recommended
- **Background**: Clean, white or light background

📖 See `public/images/README.md` for detailed instructions.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React** | Frontend framework |
| **Vite** | Build tool & dev server |
| **CSS Modules** | Component styling |
| **Lucide React** | Icon library |
| **Context API** | State management |

### Key Decisions
- ❌ **No CSS Frameworks** - Custom CSS for unique design
- ✅ **CSS Grid & Flexbox** - Modern layouts
- ✅ **@media Queries** - Responsive design
- ✅ **localStorage** - Cart persistence

---

## 🎯 Core Components

### 1️⃣ Navbar
- Fixed position with scroll-based styling
- Transparent when at top, white with shadow when scrolled
- Responsive hamburger menu on mobile
- Live cart badge showing item count

### 2️⃣ Hero Section
- Full viewport height (`100vh`)
- Background image with dark overlay
- CSS `@keyframes` fade-in animation
- Smooth scroll CTA button

### 3️⃣ Shop Section
- Category tabs with active state styling
- CSS Grid layout (auto-fill, minmax)
- Smart pagination (12 items per page)
- Responsive grid (4 → 3 → 2 → 1 columns)

### 4️⃣ Product Card
- Hover effects with image zoom
- Quick-add button (appears on hover)
- Automatic placeholder fallback
- Price in Indian Rupees (₹)

### 5️⃣ Cart Drawer
- Fixed position slide-in drawer
- Add/remove quantity controls
- Total calculation
- Clear cart option
- Full-width on mobile

### 6️⃣ Footer
- Dark background with gold accents
- Social media links
- Contact information
- **Credit: Designed & Developed by Freshweb**

---

## 📊 Mock Data

50 products are auto-generated across 5 categories:
- 10 Necklaces
- 10 Earrings
- 10 Rings
- 10 Watches
- 10 Bangles

### Customizing Products

Edit `src/data/products.js`:

```javascript
const ITEMS_PER_CATEGORY = 10;  // Change to add more items
const DEFAULT_PRICE = 5000;      // Update default price
```

---

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Target | Grid Columns |
|------------|--------|--------------|
| > 1024px | Desktop | 4 columns |
| 768px - 1024px | Tablet | 3 columns |
| 481px - 768px | Mobile L | 2 columns |
| < 480px | Mobile S | 2 columns |

---

## 🐛 Troubleshooting

### Images not showing?
1. Check image file names match the pattern
2. Verify images are in correct folders
3. Ensure file extensions are `.jpg` or `.jpeg`
4. Refresh browser cache (Ctrl+F5)

### Cart not persisting?
- Check browser localStorage is enabled
- Clear cache and reload

### Dev server not starting?
```bash
npm install      # Reinstall dependencies
npm run dev      # Restart server
```

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Vercel/Netlify
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy! 🎉

---

## 📝 Future Enhancements

- [ ] Product detail modal/page
- [ ] Search functionality
- [ ] Wishlist feature
- [ ] User authentication
- [ ] Payment gateway integration
- [ ] Admin panel for product management
- [ ] Product reviews & ratings
- [ ] Multi-currency support

---

## 👥 Credits

**Designed & Developed by Freshweb**

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 🤝 Support

For questions or support, contact: **info@bethebridal.com**

---

**Built with ❤️ using React + Vite**

