# 🛒 E-commerce Product Dashboard

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Modules-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A modern, feature-rich e-commerce dashboard built with React, showcasing advanced frontend development techniques including state management, performance optimization, and responsive design.

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Documentation](#-documentation) • [License](#-license)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [Architecture](#-architecture)
- [Key Components](#-key-components)
- [State Management](#-state-management)
- [Performance Optimizations](#-performance-optimizations)
- [Browser Support](#-browser-support)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

This E-commerce Product Dashboard is a comprehensive React application that demonstrates modern frontend development practices. Built entirely with React hooks and functional components, it provides a complete shopping experience with cart management, wishlist functionality, product comparison, and advanced filtering capabilities.

**Key Highlights:**
- ✅ **100% Functional Components** - Modern React with hooks
- ✅ **No External UI Libraries** - Custom components and styling
- ✅ **Fully Responsive** - Mobile-first design approach
- ✅ **Type-Safe** - Well-documented with JSDoc comments
- ✅ **Performance Optimized** - Memoization and lazy loading
- ✅ **Persistent State** - localStorage integration
- ✅ **Dark Mode Support** - Toggle between light and dark themes

---

## ✨ Features

### 🛍️ Product Management
- **30 Products Across 5 Categories**: Electronics, Clothing, Books, Home & Garden, Beauty & Health
- **Product Cards**: High-quality images, ratings, prices, and stock status
- **Quick View Modal**: Detailed product information without leaving the page
- **Recently Viewed**: Track and display recently browsed products

### 🔍 Advanced Filtering & Search
- **Real-time Search**: Debounced search with 300ms delay for optimal performance
- **Category Filter**: Browse products by category
- **Price Range Filter**: Multiple predefined price ranges
- **Rating Filter**: Filter by minimum star rating (3.0+ to 4.5+)
- **Stock Filter**: Toggle to show only in-stock items
- **Smart Sorting**: Sort by price, rating, or name (ascending/descending)

### 🛒 Shopping Cart
- **Add/Remove Products**: Full cart management
- **Quantity Control**: Update item quantities
- **Real-time Calculations**: Automatic subtotal, tax (8%), and shipping
- **Free Shipping**: Free delivery on orders over $100
- **Persistent Storage**: Cart data saved to localStorage
- **Cart Summary**: Visual breakdown of costs

### ❤️ Wishlist
- **Save Favorites**: Add products to wishlist with one click
- **Quick Toggle**: Easy add/remove from product cards
- **Persistent Storage**: Wishlist survives browser sessions
- **Wishlist Count**: Badge showing number of saved items

### 🔄 Product Comparison
- **Compare Up to 3 Products**: Side-by-side comparison
- **Specification Table**: Compare prices, ratings, categories, brands
- **Easy Management**: Add/remove products from comparison
- **Visual Indicators**: Know which products are selected for comparison

### 🎨 UI/UX Features
- **Responsive Design**: Optimized for mobile (320px+), tablet, and desktop
- **Loading Skeletons**: Smooth content loading experience
- **Toast Notifications**: User feedback for all actions
- **Empty States**: Helpful messages when no products/cart items
- **Smooth Animations**: Polished transitions throughout
- **Dark Mode**: Toggle between light and dark themes
- **Accessible**: Keyboard navigation and ARIA labels

---

## 🚀 Technologies

### Core
- **React 18.2.0** - UI library with concurrent features
- **React DOM 18.2.0** - React renderer for web
- **React Icons 4.12.0** - Icon library (Font Awesome, etc.)

### Development
- **React Scripts 5.0.1** - Build tooling and webpack configuration
- **Web Vitals 3.5.0** - Performance metrics tracking

### Styling
- **CSS Modules** - Scoped and maintainable styles
- **CSS Variables** - Theme-aware design tokens

### State Management
- **React Context API** - Global state management
- **useReducer Hook** - Complex state logic
- **Custom Hooks** - Reusable stateful logic

---

## 📁 Project Structure

```
ecommerce-dashboard/
├── public/                          # Static assets
│   ├── index.html                   # HTML entry point
│   ├── manifest.json                # PWA manifest
│   └── robots.txt                   # SEO robots file
├── src/
│   ├── components/                  # React components
│   │   ├── Cart/                    # Shopping cart components
│   │   │   ├── CartIcon.jsx         # Cart icon with badge
│   │   │   ├── CartItem.jsx         # Individual cart item
│   │   │   ├── CartSidebar.jsx      # Cart sidebar panel
│   │   │   └── CartSummary.jsx      # Price summary
│   │   ├── Comparison/              # Product comparison
│   │   │   ├── ComparisonIcon.jsx   # Comparison icon
│   │   │   └── ComparisonModal.jsx  # Comparison modal
│   │   ├── ErrorBoundary/           # Error handling
│   │   │   └── ErrorBoundary.jsx    # Error boundary component
│   │   ├── Filters/                 # Filtering components
│   │   │   ├── CategoryFilter.jsx   # Category selector
│   │   │   ├── FilterSidebar.jsx    # Main filter panel
│   │   │   ├── PriceFilter.jsx      # Price range filter
│   │   │   ├── RatingFilter.jsx     # Rating filter
│   │   │   ├── SearchBar.jsx        # Search input
│   │   │   └── SortDropdown.jsx     # Sort options
│   │   ├── Layout/                  # Layout components
│   │   │   ├── Header.jsx           # App header
│   │   │   ├── Footer.jsx           # App footer
│   │   │   └── Sidebar.jsx          # Filter sidebar
│   │   ├── Product/                 # Product components
│   │   │   ├── ProductCard.jsx      # Product card (memoized)
│   │   │   ├── ProductGrid.jsx      # Product grid layout
│   │   │   └── ProductDetails.jsx   # Product detail modal
│   │   ├── UI/                      # Reusable UI components
│   │   │   ├── Button.jsx           # Button component
│   │   │   ├── EmptyState.jsx       # Empty state message
│   │   │   ├── LoadingSkeleton.jsx  # Loading placeholder
│   │   │   ├── Modal.jsx            # Modal component
│   │   │   └── Toast.jsx            # Toast notifications
│   │   └── Wishlist/                # Wishlist components
│   │       ├── WishlistIcon.jsx     # Wishlist icon
│   │       └── WishlistModal.jsx    # Wishlist modal
│   ├── context/                     # React Context providers
│   │   ├── CartContext.jsx          # Shopping cart state
│   │   ├── ComparisonContext.jsx    # Product comparison state
│   │   ├── FilterContext.jsx        # Filter and sort state
│   │   ├── ThemeContext.jsx         # Theme (light/dark) state
│   │   ├── ToastContext.jsx         # Toast notification state
│   │   └── WishlistContext.jsx      # Wishlist state
│   ├── data/                        # Static data files
│   │   ├── categories.json          # Category definitions
│   │   └── products.json            # Product catalog (30 items)
│   ├── hooks/                       # Custom React hooks
│   │   ├── useClickOutside.js       # Detect outside clicks
│   │   ├── useDebounce.js           # Debounce values
│   │   ├── useFilterProducts.js     # Filter and sort logic
│   │   ├── useLocalStorage.js       # localStorage sync
│   │   └── useWindowSize.js         # Window size tracking
│   ├── utils/                       # Utility functions
│   │   ├── constants.js             # App constants
│   │   ├── filterUtils.js           # Filtering logic
│   │   └── formatUtils.js           # Formatting utilities
│   ├── App.jsx                      # Root component
│   ├── App.module.css               # App styles
│   ├── index.js                     # Entry point
│   └── index.css                    # Global styles
├── package.json                     # Dependencies and scripts
├── start.ps1                        # Quick start PowerShell script
└── README.md                        # This file
```

---

## 📦 Installation

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** (v6 or higher) or **yarn**

### Steps

1. **Clone or Download the Repository**
   ```bash
   cd ecommerce-dashboard
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   Or with yarn:
   ```bash
   yarn install
   ```

3. **Start the Development Server**
   ```bash
   npm start
   ```
   Or with yarn:
   ```bash
   yarn start
   ```

4. **Open in Browser**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't, manually navigate to `http://localhost:3000`

### Quick Start (Windows)
Run the provided PowerShell script:
```powershell
.\start.ps1
```

---

## 💻 Usage

### Browsing Products
1. Browse all 30 products on the main page
2. Use the search bar to find specific products
3. Apply filters using the sidebar (category, price, rating, stock)
4. Sort products using the dropdown (price, rating, name)

### Shopping Cart
1. Click "Add to Cart" on any product card
2. Click the cart icon to open the cart sidebar
3. Adjust quantities or remove items
4. View automatic calculations (subtotal, tax, shipping, total)

### Wishlist
1. Click the heart icon on any product to add to wishlist
2. Click the wishlist icon in the header to view all favorites
3. Remove items by clicking the heart icon again

### Product Comparison
1. Click the comparison icon on up to 3 products
2. Click the comparison icon in the header to view the comparison table
3. Compare specifications side-by-side

### Theme Toggle
- Click the theme toggle button in the header to switch between light and dark modes
- Your preference is saved automatically

---

## 🏗️ Architecture

### Component Architecture
The application follows a **component-based architecture** with clear separation of concerns:

- **Layout Components**: Structure the page (Header, Footer, Sidebar)
- **Feature Components**: Implement specific features (Cart, Wishlist, Filters)
- **UI Components**: Reusable presentational components (Button, Modal, Toast)
- **Smart Components**: Connected to context (ProductGrid, CartSidebar)
- **Dumb Components**: Pure presentation (ProductCard, Button)

### State Management Strategy
- **Global State**: React Context API for cart, wishlist, filters, theme
- **Local State**: useState for component-specific state
- **Derived State**: useMemo for computed values
- **Side Effects**: useEffect for data fetching and subscriptions
- **Persistence**: Custom useLocalStorage hook for data persistence

### Data Flow
```
User Action → Component → Context Action → Reducer/State Update → 
localStorage Sync → Re-render Components → UI Update
```

---

## 🔑 Key Components

### CartContext
Manages shopping cart state with:
- Add/remove/update products
- Automatic price calculations (subtotal, tax, shipping, total)
- localStorage persistence
- useReducer for complex state logic

### FilterContext
Manages product filtering with:
- Search query (debounced)
- Category, price range, rating, stock filters
- Sort options
- Filter state tracking

### ProductCard (Memoized)
Optimized product display component:
- React.memo for performance
- Lazy image loading
- Wishlist and comparison integration
- Stock status badges
- Quick view action

### Custom Hooks
- **useLocalStorage**: Sync state with localStorage
- **useDebounce**: Debounce search input
- **useFilterProducts**: Filter and sort products with memoization
- **useClickOutside**: Detect clicks outside elements
- **useWindowSize**: Track window dimensions

---

## ⚡ Performance Optimizations

### React Optimizations
- **React.memo**: ProductCard memoized to prevent unnecessary re-renders
- **useCallback**: Memoized callbacks in context providers
- **useMemo**: Memoized filtered products and calculations
- **Lazy Loading**: Images loaded on-demand with loading="lazy"

### Code Splitting
- Components loaded asynchronously
- CSS Modules for scoped styles (smaller bundles)

### Debouncing
- Search input debounced (300ms) to reduce filter operations

### localStorage
- Efficient data persistence without backend API calls

---

## 🌐 Browser Support

| Browser | Version |
|---------|---------|
| Chrome  | Latest 2 |
| Firefox | Latest 2 |
| Safari  | Latest 2 |
| Edge    | Latest 2 |

**Note**: Internet Explorer is not supported.

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style
- Use functional components with hooks
- Follow existing code structure and naming conventions
- Add JSDoc comments for new functions and components
- Use CSS Modules for styling
- Write descriptive commit messages

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 E-commerce Dashboard

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 📞 Contact & Support

For questions, issues, or suggestions:
- Open an issue on GitHub
- Contact: ecommerce-dashboard@example.com

---

## 🎯 Future Enhancements

Potential features for future releases:
- [ ] User authentication and profiles
- [ ] Backend API integration
- [ ] Payment gateway integration
- [ ] Order history tracking
- [ ] Product reviews and ratings
- [ ] Advanced search with filters
- [ ] Multi-language support (i18n)
- [ ] Progressive Web App (PWA) features
- [ ] Unit and integration tests
- [ ] Storybook component documentation

---

<div align="center">

**Built with ❤️ using React**

[⬆ Back to Top](#-e-commerce-product-dashboard)

</div>
│   │   │   ├── Modal.jsx
│   │   │   └── Toast.jsx
│   │   └── Wishlist/
│   │       ├── WishlistIcon.jsx
│   │       └── WishlistModal.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── ComparisonContext.jsx
│   │   ├── FilterContext.jsx
│   │   ├── ThemeContext.jsx
│   │   ├── ToastContext.jsx
│   │   └── WishlistContext.jsx
│   ├── data/
│   │   ├── categories.json
│   │   └── products.json
│   ├── hooks/
│   │   ├── useClickOutside.js
│   │   ├── useDebounce.js
│   │   ├── useFilterProducts.js
│   │   ├── useLocalStorage.js
│   │   └── useWindowSize.js
│   ├── utils/
│   │   ├── constants.js
│   │   ├── filterUtils.js
│   │   └── formatUtils.js
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.js
│   └── index.css
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the repository**
   ```bash
   cd ecommerce-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🎯 Key Technical Implementations

### State Management
- **Context API** for global state (Cart, Wishlist, Filters, Theme)
- **useReducer** for complex cart state management
- **Custom hooks** for reusable logic

### Performance Optimizations
- **React.memo** on ProductCard for preventing unnecessary re-renders
- **useMemo** for expensive filtering and sorting calculations
- **useCallback** for memoized event handlers
- **Debouncing** for search input (300ms delay)
- **Lazy loading** for images
- **Code splitting** ready architecture

### Data Persistence
- LocalStorage for cart, wishlist, theme, and comparison
- Automatic sync between tabs
- Error handling for storage operations

### CSS Architecture
- **CSS Modules** for scoped styling
- **CSS Variables** for theming
- **Mobile-first** responsive design
- **Smooth animations** and transitions

## 📊 Component Architecture

### Context Providers
- `CartContext` - Shopping cart state and operations
- `FilterContext` - Product filtering state
- `WishlistContext` - Wishlist management
- `ThemeContext` - Light/dark mode
- `ToastContext` - Notification system
- `ComparisonContext` - Product comparison

### Custom Hooks
- `useLocalStorage` - Persistent state management
- `useDebounce` - Debounced values
- `useFilterProducts` - Product filtering logic
- `useClickOutside` - Click outside detection
- `useWindowSize` - Responsive layout handling

### Utility Functions
- `filterUtils.js` - Product filtering and sorting
- `formatUtils.js` - Price, date, and text formatting
- `constants.js` - Application constants

## 🎨 Design Decisions

### Why Context API?
- No external dependencies (Redux not needed)
- Sufficient for medium-sized applications
- Better for learning React fundamentals
- Simpler setup and maintenance

### Why CSS Modules?
- Scoped styling prevents conflicts
- Better than inline styles for maintainability
- No runtime overhead like CSS-in-JS
- Easy to learn and understand

### Performance Considerations
- Memoization prevents unnecessary re-renders
- Debouncing reduces API-like operations
- Lazy loading improves initial load time
- LocalStorage reduces data fetching needs

## 🔧 Configuration

### Constants (src/utils/constants.js)
```javascript
TAX_RATE: 0.08 (8%)
SHIPPING_FREE_THRESHOLD: $100
SHIPPING_COST: $9.99
DEBOUNCE_DELAY: 300ms
MAX_COMPARISON_ITEMS: 3
```

## 🌐 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints
- Mobile: < 640px
- Tablet: 641px - 1024px
- Desktop: > 1024px

## 🐛 Known Issues & Future Enhancements

### Potential Improvements
- [ ] Add pagination for large product lists
- [ ] Implement product reviews and ratings
- [ ] Add user authentication
- [ ] Implement actual checkout process
- [ ] Add product search suggestions
- [ ] Export cart to PDF/CSV
- [ ] Add analytics tracking
- [ ] Implement infinite scroll

## 📝 Interview Talking Points

### Architecture Decisions
- Chose Context API over Redux for simplicity and learning
- Used CSS Modules for scoped, maintainable styles
- Implemented custom hooks for reusable logic
- Error boundaries for graceful error handling

### Performance Optimizations
- Memoization with React.memo, useMemo, useCallback
- Debouncing for search to reduce operations
- Image lazy loading for faster initial load
- LocalStorage for data persistence

### Code Quality
- Modular component structure
- Separation of concerns
- Reusable utility functions
- Consistent naming conventions
- CSS variable system for theming

### UX Considerations
- Loading skeletons for better perceived performance
- Toast notifications for user feedback
- Empty states for better guidance
- Smooth animations for polish
- Responsive design for all devices

## 📄 License

This project is open source and available for portfolio purposes.

## 👨‍💻 Author

Created as a portfolio project to demonstrate advanced React skills and frontend development best practices.

---

## 🎓 Learning Resources

This project demonstrates:
- Advanced React patterns (Context, Custom Hooks, HOCs)
- State management without external libraries
- Performance optimization techniques
- Responsive design principles
- Accessible UI development
- Modern JavaScript (ES6+)
- CSS architecture and theming

## 🤝 Contributing

This is a portfolio project, but suggestions and feedback are welcome!

---

**Built with ❤️ using React and modern web technologies**
