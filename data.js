/**
 * Clean data + helpers used across the storefront.
 * The previous version of this file had merge conflicts and invalid syntax,
 * which stopped every downstream script (cart, search, main) from working.
 */

// Base product list (kept lightweight and consistent with the server copy)
    const products = [
      {
        id: 1,
    name: "A36 (Tecno)",
    slug: "a36-jpeg",
    price: 129990,
    description: "Tecno A36 - reliable mid-range device.",
    image: "images/products/A36.jpeg",
    specifications: { Display: "6.6 inch", Camera: "50MP", Storage: "128GB" },
      },
      {
        id: 2,
    name: "A36 (Tecno) - JPG",
    slug: "a36-jpg",
    price: 129990,
    description: "Tecno A36 (alternate image).",
    image: "images/products/A36.jpg",
    specifications: { Display: "6.6 inch", Camera: "50MP", Storage: "128GB" },
      },
      {
        id: 3,
    name: "Galaxy S25 (FR)",
    slug: "galaxy-s25-fr",
    price: 999990,
    description: "Samsung Galaxy S25 (international).",
    image: "images/products/fr-galaxy-s25.webp",
    specifications: { Display: "6.8", Camera: "200MP", Battery: "5000mAh" },
      },
      {
        id: 4,
    name: "Galaxy S23 Hands-on",
    slug: "galaxy-s23-hands",
    price: 400000,
    description: "Hands-on / article image (illustration).",
    image: "images/products/hands-on-samsungs-galaxy-s23-line-puts-up-to-200-megapixels_wcc2.jpg",
    specifications: { Note: "Article / hands-on image" },
      },
      {
        id: 5,
    name: "iPhone 11",
    slug: "iphone-11",
        price: 199990,
    description: "Apple iPhone 11 - solid performer.",
    image: "images/products/iphone-11.webp",
    specifications: { Display: "6.1 inch", Camera: "12MP", Storage: "64/128GB" },
      },
      {
        id: 6,
    name: "iPhone 12",
    slug: "iphone-12",
    price: 299990,
    description: "Apple iPhone 12 - A14 Bionic.",
    image: "images/products/Iphone-12.jpeg",
    specifications: { Display: "6.1 inch", Camera: "12MP", Processor: "A14" },
      },
      {
        id: 7,
    name: "iPhone 14",
    slug: "iphone-14",
    price: 699990,
    description: "Apple iPhone 14 - modern features.",
    image: "images/products/Iphone-14.jpg",
    specifications: { Display: "6.1/6.7 inch", Camera: "48MP", Processor: "A15/A16" },
  },
  {
    id: 8,
    name: "iPhone 15",
    slug: "iphone-15",
    price: 849990,
    description: "Apple iPhone 15 - pro camera, titanium frame.",
    image: "images/products/Iphone-15.jpeg",
    specifications: { Display: "6.1 inch", Camera: "48MP", Processor: "A17" },
  },
  {
    id: 9,
    name: "iPhone XS",
    slug: "iphone-xs",
    price: 200000,
    description: "Apple iPhone XS - older flagship (placeholder).",
    image: "images/products/Iphone-xs.jpeg",
    specifications: { Display: "5.8 inch", Camera: "12MP" },
  },
  {
    id: 10,
    name: "iPhone 17 Pro",
    slug: "iphone-17-pro",
    price: 700000,
    description: "iPhone 17 Pro (placeholder image).",
    image: "images/products/iphone_17pro__0s6piftg70ym_large.jpg",
    specifications: { Note: "Promotional image" },
  },
  {
    id: 11,
    name: "iPhone Air",
    slug: "iphone-air",
    price: 800000,
    description: "iPhone Air (concept / image).",
    image: "images/products/iphone_air__f0t56fef3oey_large.jpg",
    specifications: { Note: "Concept image" },
  },
  {
    id: 12,
    name: "iPhone 13 Pro Max",
    slug: "iphone-13-pro-max",
    price: 499990,
    description: "Apple iPhone 13 Pro Max - pro features.",
    image: "images/products/Iphone13-pro-max.jpeg",
    specifications: { Display: "6.7 inch", Camera: "12/48MP", Storage: "128-1TB" },
  },
  {
    id: 13,
    name: "iPhone 16 (2024)",
    slug: "iphone-16-2024",
    price: 535000,
    description: "iPhone 16 (2024) promotional image.",
    image: "images/products/iphone-16-2024-by-apple.jpg",
    specifications: { Note: "Promotional / press image" },
  },
  {
    id: 14,
    name: "Samsung (MEA)",
    slug: "samsung-mea",
    price: 749990,
    description: "Samsung model for MEA region.",
    image: "images/products/MEA-Samsung.webp",
    specifications: { Display: "6.5+ inch", Camera: "High-res", Battery: "Large" },
  },
  {
    id: 15,
    name: "Samsung A26",
    slug: "samsung-a26",
    price: 119990,
    description: "Samsung A26 - budget option.",
    image: "images/products/Samsung-A26.avif",
    specifications: { Display: "6.4 inch", Camera: "50MP", Battery: "4000mAh" },
  },
  {
    id: 16,
    name: "Samsung A56",
    slug: "samsung-a56",
    price: 199990,
    description: "Samsung A56 - solid mid-range.",
    image: "images/products/Samsung-A56.jpg",
    specifications: { Display: "6.5 inch", Camera: "64MP", Battery: "4500mAh" },
  },
  {
    id: 17,
    name: "Samsung S10",
    slug: "samsung-s10",
    price: 125000,
    description: "Samsung S10 - legacy flagship image.",
    image: "images/products/samsung-s10.jpg",
    specifications: { Display: "6.1 inch", Camera: "12MP" },
  },
  {
    id: 18,
    name: "Galaxy Z Flip 6",
    slug: "galaxy-z-flip-6",
    price: 599990,
    description: "Samsung Galaxy Z Flip 6 - foldable.",
    image: "images/products/Samsung-Galaxy-Z-Flip-6-test-20.webp",
    specifications: { Form: "Foldable", Camera: "High-res", Battery: "Medium" },
  },
  {
    id: 19,
    name: "Samsung S21+",
    slug: "samsung-s21-plus",
    price: 295000,
    description: "Samsung S21+ - placeholder.",
    image: "images/products/samsungs21plus.jpg",
    specifications: { Display: "6.7 inch", Camera: "64MP" },
  },
  {
    id: 20,
    name: "XS Max",
    slug: "xs-max",
    price: 195000,
    description: "XS Max - legacy device image.",
    image: "images/products/Xs-max.jpeg",
    specifications: { Display: "6.5 inch", Camera: "12MP" },
  },
];

// Normalise and enrich product data so UI sections (featured/sale/new) work
products.forEach((p, idx) => {
  p.images = p.images || [p.image];
  p.category = p.category || "Electronics";
  p.categorySlug = p.categorySlug || "electronics";
  p.stock = p.stock || 40;
  p.sku = p.sku || `SKU-${p.id}`;
  p.rating = p.rating || 4.6;
  p.reviewCount = p.reviewCount || 120;
  p.featured = p.featured ?? idx < 6;
  p.isNew = p.isNew ?? idx < 4;
  p.comparePrice = p.comparePrice || Math.round(p.price * 1.1);
  p.discount =
    p.discount ||
    Math.max(0, Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100));
  p.salePrice = p.salePrice ?? p.discount > 0;
});

const categories = [
  { id: 1, name: "Electronics", slug: "electronics", icon: "📱", image: "images/categories/electronics.jpg", productCount: products.length, description: "Latest gadgets and devices" },
  { id: 2, name: "Home & Garden", slug: "home-garden", icon: "🏠", image: "images/categories/home-garden.jpg", productCount: 12, description: "Home improvement & lifestyle" },
  { id: 3, name: "Fashion", slug: "fashion", icon: "👕", image: "images/categories/fashion.jpg", productCount: 8, description: "Trending styles and apparel" },
];

// Special Deals & Flash Sales
const flashSales = [
  {
    id: 1,
    title: "Weekend Flash Sale",
    description: "Up to 40% off selected electronics",
    discount: 40,
    endTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
    featured: true,
  },
  {
    id: 2,
    title: "Fashion Week Special",
    description: "Exclusive discounts on fashion items",
    discount: 35,
    endTime: new Date(Date.now() + 72 * 60 * 60 * 1000),
    featured: true,
  },
  {
    id: 3,
    title: "Summer Outdoor Sale",
    description: "Save big on sports & outdoor gear",
    discount: 30,
    endTime: new Date(Date.now() + 96 * 60 * 60 * 1000),
    featured: false,
  },
];

// User Preferences & Settings
let userSettings = {
  currency: "FCFA",
  language: "en",
  notifications: true,
  emailUpdates: true,
  theme: "light",
  viewPreference: "grid",
  itemsPerPage: 12,
};

// User Mock Data
let users = [
  {
    id: 1,
    email: "demo@tresors.com",
    password: "demo123",
    firstName: "Demo",
    lastName: "User",
    phone: "+1234567890",
    preferences: userSettings,
  },
];

// Orders Mock Data
let orders = [];

// Helper Functions - With Error Handling
function getProductById(id) {
  try {
    if (!id || Number.isNaN(Number(id))) return null;
    const numId = Number.parseInt(id);
    // Get uploaded products from localStorage
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    const allProducts = [...(products || []), ...uploaded];
    const product = allProducts.find((p) => p?.id === numId);
    return product || null;
  } catch (error) {
    console.error("Get product error:", error);
    return null;
  }
}

function getProductsByCategory(categorySlug) {
  try {
    if (!categorySlug) return [];
    // Get uploaded products from localStorage
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    const allProducts = [...(products || []), ...uploaded];
    return allProducts.filter((p) => p?.categorySlug === categorySlug);
  } catch (error) {
    console.error("Get products by category error:", error);
    return [];
  }
}

function getFeaturedProducts() {
  try {
    // Get uploaded products from localStorage
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    const allProducts = [...(products || []), ...uploaded];
    return allProducts.filter((p) => p?.featured === true);
  } catch (error) {
    console.error("Get featured products error:", error);
    return [];
  }
}

function getNewProducts() {
  try {
    // Get uploaded products from localStorage
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    const allProducts = [...(products || []), ...uploaded];
    return allProducts.filter((p) => p?.isNew === true).slice(0, 8);
  } catch (error) {
    console.error("Get new products error:", error);
    return [];
  }
}

function getSaleProducts() {
  try {
    // Get uploaded products from localStorage
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    const allProducts = [...(products || []), ...uploaded];
    // Check for onSale flag or discount > 0
    return allProducts
      .filter((p) => p?.onSale === true || (p?.discount && p?.discount > 0))
      .slice(0, 8);
  } catch (error) {
    console.error("Get sale products error:", error);
    return [];
  }
}

function getCategoryBySlug(slug) {
  try {
    if (!slug) return null;
    const category = (categories || []).find((c) => c?.slug === slug);
    return category || null;
  } catch (error) {
    console.error("Get category error:", error);
    return null;
  }
}

function searchProducts(query) {
  try {
    if (!query || typeof query !== "string") return [];
    const lowerQuery = query.toLowerCase().trim();
    // Get uploaded products from localStorage
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    const allProducts = [...(products || []), ...uploaded];
    return allProducts.filter(
      (p) =>
        (p?.name || "").toLowerCase().includes(lowerQuery) ||
        (p?.description || "").toLowerCase().includes(lowerQuery) ||
        (p?.category || "").toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error("Search products error:", error);
    return [];
  }
}

function filterProducts(filters) {
  try {
    if (!filters) {
      const uploadedProducts = localStorage.getItem("uploadedProducts");
      const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
      return [...(products || []), ...uploaded];
    }

    // Get uploaded products from localStorage
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    let filtered = [...(products || []), ...uploaded];

    if (filters.category) {
      filtered = filtered.filter((p) => p?.categorySlug === filters.category);
    }

    if (filters.minPrice && !Number.isNaN(Number(filters.minPrice))) {
      filtered = filtered.filter(
        (p) => (p?.price || 0) >= Number(filters.minPrice)
      );
    }

    if (filters.maxPrice && !Number.isNaN(Number(filters.maxPrice))) {
      filtered = filtered.filter(
        (p) => (p?.price || 0) <= Number(filters.maxPrice)
      );
    }

    if (filters.minRating && !Number.isNaN(Number(filters.minRating))) {
      filtered = filtered.filter(
        (p) => (p?.rating || 0) >= Number(filters.minRating)
      );
    }

    if (filters.search && typeof filters.search === "string") {
      const lowerQuery = filters.search.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          (p?.name || "").toLowerCase().includes(lowerQuery) ||
          (p?.description || "").toLowerCase().includes(lowerQuery)
      );
    }

    if (filters.onSale) {
      filtered = filtered.filter(
        (p) => p?.onSale === true || (p?.discount && p?.discount > 0)
      );
    }

    if (filters.isNew) {
      filtered = filtered.filter((p) => p?.isNew === true);
    }

    if (filters.inStock) {
      filtered = filtered.filter((p) => (p?.stock || 0) > 0);
    }

    return filtered;
  } catch (error) {
    console.error("Filter products error:", error);
    const uploadedProducts = localStorage.getItem("uploadedProducts");
    const uploaded = uploadedProducts ? JSON.parse(uploadedProducts) : [];
    return [...(products || []), ...uploaded];
  }
}

function sortProducts(productsArray, sortBy) {
  try {
    if (!productsArray || !Array.isArray(productsArray)) return [];

    const sorted = [...productsArray];

    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => (a?.price || 0) - (b?.price || 0));
      case "price-high":
        return sorted.sort((a, b) => (b?.price || 0) - (a?.price || 0));
      case "rating":
        return sorted.sort((a, b) => (b?.rating || 0) - (a?.rating || 0));
      case "newest":
        return sorted.sort((a, b) => (b?.id || 0) - (a?.id || 0));
      case "popular":
        return sorted.sort(
          (a, b) => (b?.reviewCount || 0) - (a?.reviewCount || 0)
        );
      case "discount":
        return sorted.sort((a, b) => (b?.discount || 0) - (a?.discount || 0));
      case "featured":
      default:
        return sorted.sort(
          (a, b) => (b?.featured ? 1 : 0) - (a?.featured ? 1 : 0)
        );
    }
  } catch (error) {
    console.error("Sort products error:", error);
    return productsArray;
  }
}

function formatCurrency(amount) {
  try {
    const num = Number(amount);
    if (amount === null || amount === undefined || Number.isNaN(num)) {
      return "0 FCFA";
    }
    return `${Math.round(num).toLocaleString("en-US")} FCFA`;
  } catch (error) {
    console.error("Format currency error:", error);
    return "0 FCFA";
  }
}

function getCurrencySymbol() {
  return "FCFA";
}
