// Search Functionality
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Prevent errors if DOM elements don't exist
const SAFE_GET = (id) => {
  try {
    return document.getElementById(id) || null;
  } catch (e) {
    return null;
  }
};

// Setup search
function setupSearch() {
  const searchInput = SAFE_GET("searchInput");
  const searchSuggestions = SAFE_GET("searchSuggestions");

  if (!searchInput) return; // Exit safely if element doesn't exist

  let searchTimeout;

  searchInput.addEventListener("input", function (e) {
    clearTimeout(searchTimeout);
    const query = e.target.value.trim();

    if (query.length < 2) {
      if (searchSuggestions) searchSuggestions.classList.remove("active");
      return;
    }

    searchTimeout = setTimeout(() => {
      try {
        const results = searchProducts(query);

        if (results.length === 0) {
          if (searchSuggestions) searchSuggestions.classList.remove("active");
          return;
        }

        const suggestions = results
          .slice(0, 8)
          .map(
            (product) => `
                    <li onclick="globalThis.location.href='product-detail.html?id=${
                      product?.id || 0
                    }'" style="cursor: pointer;">
                        <div style="display: flex; gap: 0.75rem; align-items: center;">
                            <img src="${
                              product?.image || "images/placeholder.jpg"
                            }" alt="${
              product?.name || "Product"
            }" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;" onerror="this.src='images/placeholder.jpg'">
                            <div style="flex: 1;">
                                <div style="font-weight: 500; font-size: 0.9rem;">${
                                  product?.name || "Unknown"
                                }</div>
                                <div style="color: var(--primary); font-size: 0.85rem;">${(
                                  product?.price || 0
                                ).toLocaleString("en-US")} FCFA</div>
                            </div>
                        </div>
                    </li>
                `
          )
          .join("");

        if (searchSuggestions) {
          searchSuggestions.innerHTML = suggestions;
          searchSuggestions.classList.add("active");
        }
      } catch (error) {
        console.error("Search error:", error);
        if (searchSuggestions) searchSuggestions.classList.remove("active");
      }
    }, 300);
  });

  // Close suggestions when clicking outside
  document.addEventListener("click", function (e) {
    if (e.target !== searchInput) {
      if (searchSuggestions) searchSuggestions.classList.remove("active");
    }
  });

  // Handle search form submission
  const navbar = searchInput.closest(".navbar");
  if (navbar) {
    navbar.addEventListener("submit", function (e) {
      if (e.target?.tagName === "FORM") {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
          globalThis.location.href = `products.html?search=${encodeURIComponent(
            query
          )}`;
        }
      }
    });
  }
}

// Wishlist Management
function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    showToast("Removed from wishlist", "info");
  } else {
    wishlist.push(productId);
    showToast("Added to wishlist", "success");
  }

  saveWishlist();
  updateWishlistCount();
  updateWishlistButtons();
}

function isInWishlist(productId) {
  return wishlist.includes(productId);
}

function saveWishlist() {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function updateWishlistCount() {
  const wishlistCountElement = document.getElementById("wishlistCount");
  if (wishlistCountElement) {
    wishlistCountElement.textContent = wishlist.length;
  }
}

function updateWishlistButtons() {
  document.querySelectorAll(".wishlist-btn").forEach((btn) => {
    const productId = Number.parseInt(btn.dataset.productId);
    if (isInWishlist(productId)) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function renderWishlist() {
  const wishlistGrid = document.getElementById("wishlistGrid");
  const emptyWishlist = document.getElementById("emptyWishlist");

  if (!wishlistGrid) return;

  if (wishlist.length === 0) {
    wishlistGrid.style.display = "none";
    emptyWishlist.style.display = "block";
    return;
  }

  wishlistGrid.style.display = "grid";
  emptyWishlist.style.display = "none";

  const wishlistProducts = wishlist
    .map((id) => getProductById(id))
    .filter((product) => product !== undefined);

  wishlistGrid.innerHTML = wishlistProducts
    .map((product) => renderProductCard(product))
    .join("");
  updateWishlistButtons();
}

function renderProductCard(product) {
  const badgeHtml = product.isNew
    ? '<span class="badge-new">New</span>'
    : product.salePrice
    ? `<span class="badge-sale">-${product.discount}%</span>`
    : "";
  const stockStatus =
    product.stock <= 10 && product.stock > 0
      ? '<div style="color: #f472b6; font-size: 0.8rem; margin-top: 4px;">⚠️ Only ' +
        product.stock +
        " left</div>"
      : "";

  return `
        <div class="product-card">
            <div style="position: relative;">
                <img src="${product.image}" alt="${
    product.name
  }" class="product-card-image" onerror="this.src='images/placeholder.jpg'">
                ${badgeHtml}
            </div>
            <button class="wishlist-btn ${
              isInWishlist(product.id) ? "active" : ""
            }" data-product-id="${product.id}" onclick="toggleWishlist(${
    product.id
  })">❤</button>
            <div class="product-card-content">
                <h3 class="product-card-title">${product.name}</h3>
                <div class="product-card-price">
                    ${
                      product.comparePrice
                        ? `<span class="original" style="text-decoration: line-through; color: #999;">${product.comparePrice.toLocaleString(
                            "en-US"
                          )} FCFA</span>`
                        : ""
                    }
                    <span style="font-size: 1.1rem; font-weight: bold; color: var(--primary);">${product.price.toLocaleString(
                      "en-US"
                    )} FCFA</span>
                </div>
                <!-- Rating removed per UX request; show availability and cart action -->
                <div class="product-card-availability" style="margin-top:6px; font-size:0.95rem; color:var(--text-secondary);">
                    ${
                      product.stock > 0
                        ? `In stock (${product.stock})`
                        : `<span style="color:#e11d48">Out of stock</span>`
                    }
                </div>
                ${stockStatus}
                <div class="product-card-actions">
                    <div class="quantity-selector" style="display:flex; align-items:center; gap:0.5rem; margin-right:0.5rem;">
                        <button type="button" class="quantity-btn" onclick="changeQty(${
                          product.id
                        }, -1)">−</button>
                        <input type="number" id="qty-${
                          product.id
                        }" class="quantity-input" value="1" min="1">
                        <button type="button" class="quantity-btn" onclick="changeQty(${
                          product.id
                        }, 1)">+</button>
                    </div>
                    <a href="product-detail.html?id=${
                      product.id
                    }" class="btn btn-secondary">View</a>
                    <button class="btn btn-primary" onclick="addToCart(${
                      product.id
                    }, parseInt(document.getElementById('qty-${
    product.id
  }').value) || 1)">🛒 Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Toast Notifications
function showToast(message, type = "info", duration = 3000) {
  const toastContainer = document.getElementById("toastContainer");

  if (!toastContainer) return;

  const toastId = "toast-" + Date.now();
  const toast = document.createElement("div");
  toast.id = toastId;
  toast.className = `toast ${type}`;
  toast.innerHTML = `
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="document.getElementById('${toastId}').remove()">×</button>
    `;

  toastContainer.appendChild(toast);

  if (duration > 0) {
    setTimeout(() => {
      const element = document.getElementById(toastId);
      if (element) element.remove();
    }, duration);
  }
}

// Render categories
function renderCategories() {
  const categoryGrid = document.getElementById("categoryGrid");
  const categoryList = document.getElementById("categoryList");

  if (categoryGrid) {
    categoryGrid.innerHTML = categories
      .map(
        (cat) => `
            <a href="products.html?category=${cat.slug}" class="category-card transition-all hover-lift">
                <img src="${cat.image}" alt="${cat.name}" class="category-image" onerror="this.src='images/placeholder.jpg'">
                <div class="category-info">
                    <h3>${cat.name}</h3>
                    <p>${cat.productCount} Products</p>
                </div>
            </a>
        `
      )
      .join("");
  }

  if (categoryList) {
    categoryList.innerHTML = categories
      .map(
        (cat) => `
            <li><a href="products.html?category=${cat.slug}">${cat.name}</a></li>
        `
      )
      .join("");
  }
}

// Render featured products
function renderFeaturedProducts() {
  const featuredContainer = document.getElementById("featuredProducts");

  if (!featuredContainer) return;

  const featured = getFeaturedProducts();
  featuredContainer.innerHTML = featured
    .map((product) => renderProductCard(product))
    .join("");
}

// Render flash sale products
function renderFlashSaleProducts() {
  const flashSaleContainer = document.getElementById("flashSaleProducts");

  if (!flashSaleContainer) return;

  const saleProducts = getSaleProducts();
  flashSaleContainer.innerHTML = saleProducts
    .map((product) => renderProductCard(product))
    .join("");
  updateWishlistButtons();
}

// Render new arrival products
function renderNewArrivalProducts() {
  const newArrivalsContainer = document.getElementById("newArrivals");

  if (!newArrivalsContainer) return;

  const newProducts = getNewProducts();
  newArrivalsContainer.innerHTML = newProducts
    .map((product) => renderProductCard(product))
    .join("");
  updateWishlistButtons();
}

// Initialize app
function initializeApp() {
  updateCartCount();
  updateWishlistCount();
  renderCategories();
  renderFeaturedProducts();
  renderFlashSaleProducts();
  renderNewArrivalProducts();
  setupSearch();
  setupBackToTop();

  // Update wishlist buttons
  updateWishlistButtons();
}

// Setup back to top button
function setupBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");

  if (!backToTopBtn) return;

  globalThis.addEventListener("scroll", function () {
    if (globalThis.pageYOffset > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", function () {
    globalThis.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Newsletter
function setupNewsletter() {
  const newsletterForm = document.getElementById("newsletterForm");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      localStorage.setItem("subscribedEmail", email);
      showToast("Thank you for subscribing!", "success");
      this.reset();
    });
  }
}

// Initialize everything on page load
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
  setupNewsletter();

  // Render wishlist if on wishlist page
  if (globalThis.location.pathname.includes("wishlist.html")) {
    renderWishlist();
  }

  // Setup wishlist button in header
  const wishlistBtn = document.getElementById("wishlistBtn");
  if (wishlistBtn) {
    wishlistBtn.addEventListener("click", function () {
      globalThis.location.href = "wishlist.html";
    });
  }
});
