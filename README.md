# Tresor's App - Premium E-commerce Platform

A modern, fully-functional e-commerce web application built with **pure HTML5, CSS3, and vanilla JavaScript (ES6+)** - no frameworks or external libraries required!

## 🚀 Features

### Core E-commerce Functionality

- ✅ **Product Catalog** - Browse products with advanced filtering and sorting
- ✅ **Shopping Cart** - Add/remove items, manage quantities, persistent storage
- ✅ **Wishlist** - Save favorite items for later
- ✅ **Checkout** - Complete order processing with validation
- ✅ **User Authentication** - Login/Register with local storage
- ✅ **User Dashboard** - Manage profile, orders, and addresses
- ✅ **Search** - Real-time product search with suggestions
- ✅ **Advanced Filters** - Filter by category, price range, and ratings
- ✅ **Pagination** - Browse products efficiently
- ✅ **Order History** - View past orders

### Technical Features

- 🎨 **Modern Design** - CSS Grid, Flexbox, and Animations
- 📱 **Fully Responsive** - Mobile-first design (mobile, tablet, desktop)
- 🔍 **SEO Friendly** - Semantic HTML5
- ⚡ **Fast** - No external dependencies, instant loading
- 💾 **Local Storage** - Cart and user data persistence
- 🎯 **Toast Notifications** - User feedback system
- 🌙 **Dark Mode Support** - Respects user preferences
- ♿ **Accessible** - WCAG guidelines compliance

## 📁 Project Structure

```
tresors-app/
├── index.html                    # Homepage
├── products.html                 # Product listing page
├── product-detail.html           # Single product page
├── cart.html                     # Shopping cart
├── checkout.html                 # Checkout page
├── login.html                    # Login/Register page
├── account.html                  # User dashboard
├── wishlist.html                 # Wishlist page
│
├── css/
│   ├── style.css                 # Main styles
│   ├── animations.css            # Animation styles
│   ├── responsive.css            # Media queries
│   └── components.css            # Reusable components
│
├── js/
│   ├── data.js                   # Product and category data
│   ├── main.js                   # Main app logic
│   ├── cart.js                   # Cart functionality
│   ├── auth.js                   # Authentication
│   ├── checkout.js               # Checkout process
│   ├── search.js                 # Search & wishlist
│   ├── products.js               # Product page logic
│   └── filters.js                # Filter functionality
│
├── images/
│   ├── products/                 # Product images
│   ├── categories/               # Category images
│   ├── banners/                  # Hero banners
│   └── icons/                    # UI icons
│
└── README.md                     # This file
```

## 🎨 Color Scheme

The app uses a modern, vibrant color palette via CSS variables:

```css
--primary: #8B5CF6         /* Vibrant Purple */
--secondary: #3B82F6       /* Electric Blue */
--accent: #F472B6          /* Coral Pink */
--success: #10B981         /* Emerald Green */
--warning: #F59E0B         /* Amber */
--danger: #EF4444          /* Red */
```

All colors are customizable by editing the `:root` CSS variables in `css/style.css`.

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required for local development!

### Installation

1. **Clone or Download** the project

   ```bash
   git clone <repository-url>
   cd tresors-app
   ```

2. **Open in Browser** - Simply open `index.html` in your web browser

   ```bash
   # For Windows
   start index.html

   # For Mac
   open index.html

   # For Linux
   xdg-open index.html
   ```

3. **Or use a Local Server** (optional, for better experience)

   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Node.js (http-server)
   npx http-server

   # Using PHP
   php -S localhost:8000
   ```

Then visit: `http://localhost:8000`

## 📖 Usage

### Demo Credentials

- **Email:** `demo@tresors.com`
- **Password:** `demo123`

### Main Features

#### 1. **Shopping**

- Click "Shop Now" or navigate to Products
- Use filters (category, price, rating) to find products
- Click "View" to see product details
- Click "Add" to add to cart

#### 2. **Cart Management**

- Click cart icon to view mini cart
- Update quantities or remove items
- Proceed to checkout when ready

#### 3. **Checkout**

- Enter shipping information
- Select billing address option
- Choose payment method
- Review order and place

#### 4. **User Account**

- Click account icon to login/register
- Manage profile information
- View order history
- Save multiple addresses

#### 5. **Wishlist**

- Click heart icon on products to add to wishlist
- View all saved items on wishlist page
- Add wishlist items to cart

## 🛠️ Development

### Adding Products

Edit `js/data.js` and add to the `products` array:

```javascript
{
    id: 21,
    name: "Product Name",
    slug: "product-slug",
    category: "Category Name",
    categorySlug: "category-slug",
    price: 99.99,
    comparePrice: 149.99,
    description: "Product description...",
    image: "images/products/product-21.jpg",
    images: ["images/products/product-21.jpg"],
    rating: 4.5,
    reviewCount: 100,
    stock: 50,
    sku: "SKU-021",
    featured: true,
    specifications: {
        "Spec": "Value"
    }
}
```

### Customizing Colors

Edit `css/style.css` - modify the `:root` CSS variables:

```css
:root {
  --primary: #8b5cf6; /* Change primary color */
  --secondary: #3b82f6; /* Change secondary color */
  /* ... */
}
```

### Adding New Pages

1. Create HTML file with header/footer structure
2. Include CSS and JS files
3. Add navigation links
4. Use existing components and utilities

## 📱 Responsive Breakpoints

- **Mobile:** 320px - 768px
- **Tablet:** 769px - 1024px
- **Desktop:** 1025px+

The app automatically adapts to all screen sizes!

## 🔐 Security Notes

⚠️ **For Educational/Demo Purposes Only**

This app stores:

- User passwords in **plain text** (use hashed passwords in production!)
- Cart/orders in **localStorage** (not encrypted)
- No real payment processing

**For production use:**

- Use proper backend authentication
- Implement real payment processing
- Use secure password hashing (bcrypt, argon2)
- Add HTTPS encryption
- Implement proper authorization checks

## 🎨 Component Library

Reusable components available:

```html
<!-- Buttons -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>

<!-- Badge -->
<span class="badge badge-primary">New</span>

<!-- Alert -->
<div class="alert alert-success">Success message</div>

<!-- Tabs -->
<div class="tabs">...</div>

<!-- Pagination -->
<div class="pagination">...</div>

<!-- Loading Spinner -->
<div class="spinner"></div>

<!-- Toast Notification -->
showToast("Message", "success");
```

See `css/components.css` for all available components.

## 🎯 Performance Tips

- ✅ No external dependencies = Fast loading
- ✅ CSS animations use GPU acceleration
- ✅ Image optimization recommended
- ✅ LocalStorage for instant cart retrieval
- ✅ Debounced search (300ms)

## 🐛 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers

## 📝 Keyboard Shortcuts

- `Enter` - Submit forms
- `Escape` - Close modals/menus
- `Tab` - Navigate elements

## 🤝 Contributing

Feel free to:

- Report bugs
- Suggest features
- Improve code
- Optimize performance

## 📄 License

This project is provided as-is for educational and learning purposes.

## 🎓 Learning Resources

Perfect for learning:

- Vanilla JavaScript (ES6+)
- CSS3 (Grid, Flexbox, Animations)
- HTML5 Semantic Markup
- Local Storage API
- Event Handling
- DOM Manipulation
- Responsive Design

## 📞 Support

For issues or questions:

1. Check the code comments
2. Review the HTML structure
3. Inspect browser console for errors
4. Test in different browsers

## 🚀 Future Enhancements

Potential improvements:

- [ ] Backend API integration
- [ ] Real payment processing
- [ ] Email notifications
- [ ] Product reviews & ratings
- [ ] Advanced search with filters
- [ ] Social sharing
- [ ] Analytics tracking
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Service Workers for offline mode

## 🙏 Acknowledgments

Built with:

- Pure HTML5
- Pure CSS3
- Vanilla JavaScript ES6+
- No external libraries
- No frameworks

---

**Made with ❤️ for e-commerce learning**

Enjoy building your e-commerce platform! 🛍️
