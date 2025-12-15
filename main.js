// Main Application Logic
function initializeApp() {
  try {
    updateCartCount();
    updateWishlistCount();
    renderCategories();
    renderFeaturedProducts();
    setupSearch();
    setupBackToTop();
    updateWishlistButtons();
    setupMobileMenu();
  } catch (error) {
    console.error("App initialization error:", error);
  }
}

// Refresh featured/new/sale sections when products change
window.addEventListener("products-updated", function () {
  try {
    renderFeaturedProducts();
    renderFlashSaleProducts && renderFlashSaleProducts();
    renderNewArrivalProducts && renderNewArrivalProducts();
    renderCategories();
  } catch (err) {
    console.error("Error refreshing product sections:", err);
  }
});

// Also listen for storage events from other tabs
window.addEventListener("storage", function (e) {
  if (!e) return;
  if (e.key === "uploadedProducts" || e.key === "uploadedProductsLastUpdated") {
    try {
      renderFeaturedProducts();
      renderFlashSaleProducts && renderFlashSaleProducts();
      renderNewArrivalProducts && renderNewArrivalProducts();
      renderCategories();
    } catch (err) {
      console.error("Error handling storage refresh:", err);
    }
  }
});

// Setup mobile menu
function setupMobileMenu() {
  try {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const categoryNav = document.querySelector(".category-nav");

    if (menuBtn && categoryNav) {
      menuBtn.addEventListener("click", function () {
        categoryNav.classList.toggle("mobile-visible");
      });

      // Close menu when category is clicked
      const categoryLinks = categoryNav.querySelectorAll("a");
      categoryLinks.forEach((link) => {
        link.addEventListener("click", function () {
          categoryNav.classList.remove("mobile-visible");
        });
      });
    }
  } catch (error) {
    console.error("Mobile menu setup error:", error);
  }
}

// Handle product detail page
function initializeProductDetailPage() {
  try {
    const urlParams = new URLSearchParams(globalThis.location.search);
    const productId = Number.parseInt(urlParams.get("id"), 10);

    if (!productId || Number.isNaN(productId)) {
      globalThis.location.href = "products.html";
      return;
    }

    const product = getProductById(productId);

    if (!product) {
      window.location.href = "products.html";
      return;
    }

    renderProductDetail(product);
    renderRelatedProducts(product.category, product.id);
  } catch (error) {
    console.error("Product detail initialization error:", error);
    window.location.href = "products.html";
  }
}

function renderProductDetail(product) {
  const detailLayout = document.getElementById("productDetailLayout");
  const breadcrumb = document.getElementById("breadcrumbProduct");

  if (breadcrumb) {
    breadcrumb.textContent = product.name;
  }

  if (!detailLayout) return;

  const discount = product.comparePrice
    ? Math.round(
        ((product.comparePrice - product.price) / product.comparePrice) * 100
      )
    : 0;

  detailLayout.innerHTML = `
        <div class="product-detail-container">
            <!-- Image Gallery -->
            <div class="product-gallery">
                <div class="main-image">
                    <img id="mainImage" src="${product.images[0]}" alt="${
    product.name
  }" onerror="this.src='images/placeholder.jpg'">
                    ${
                      discount > 0
                        ? `<div class="discount-badge">-${discount}%</div>`
                        : ""
                    }
                </div>
                <div class="thumbnail-images">
                    ${product.images
                      .map(
                        (img, idx) => `
                        <img src="${img}" alt="View ${
                          idx + 1
                        }" onclick="document.getElementById('mainImage').src='${img}'" class="thumbnail ${
                          idx === 0 ? "active" : ""
                        }" onerror="this.src='images/placeholder.jpg'">
                    `
                      )
                      .join("")}
                </div>
            </div>

            <!-- Product Information -->
            <div class="product-info">
                <h1>${product.name}</h1>
                
                <div class="product-meta">
                    <span class="sku">SKU: ${product.sku}</span>
                    <span class="stock ${
                      product.stock > 0 ? "in-stock" : "out-of-stock"
                    }">
                        ${product.stock > 0 ? "✓ In Stock" : "✗ Out of Stock"}
                    </span>
                </div>

                <div class="product-rating">
                    <div class="stars">${"⭐".repeat(
                      Math.floor(product.rating)
                    )}</div>
                    <span>${product.rating.toFixed(1)} out of 5</span>
                    <span>(${product.reviewCount} reviews)</span>
                </div>

                <div class="product-price">
                    ${
                      product.comparePrice
                        ? `<span class="original">$${product.comparePrice.toFixed(
                            2
                          )}</span>`
                        : ""
                    }
                    <span class="current">$${product.price.toFixed(2)}</span>
                </div>

                <div class="product-description">
                    <p>${product.description}</p>
                </div>

                <div class="product-actions">
                    <div class="quantity-selector">
                        <button class="quantity-btn" id="decreaseQty">−</button>
                        <input type="number" id="productQty" value="1" min="1" max="${
                          product.stock
                        }">
                        <button class="quantity-btn" id="increaseQty">+</button>
                    </div>
                    <button class="btn btn-primary btn-lg" id="addToCartBtn">Add to Cart</button>
                    <button class="btn btn-secondary btn-lg" id="addToWishlistBtn">
                        <span id="wishlistIcon">${
                          isInWishlist(product.id) ? "❤" : "🤍"
                        }</span>
                        <span id="wishlistText">${
                          isInWishlist(product.id)
                            ? "Remove from Wishlist"
                            : "Add to Wishlist"
                        }</span>
                    </button>
                </div>

                <!-- Product Specifications -->
                <div class="product-specs">
                    <h3>Specifications</h3>
                    <div class="specs-list">
                        ${Object.entries(product.specifications)
                          .map(
                            ([key, value]) => `
                            <div class="spec-item">
                                <span class="spec-label">${key}:</span>
                                <span class="spec-value">${value}</span>
                            </div>
                        `
                          )
                          .join("")}
                    </div>
                </div>
            </div>
        </div>

        <!-- Product Tabs -->
        <div class="product-tabs" style="margin-top: 3rem;">
            <div class="tabs">
                <button class="tab-btn active" onclick="switchTab('description')">Description</button>
                <button class="tab-btn" onclick="switchTab('specifications')">Specifications</button>
                <button class="tab-btn" onclick="switchTab('reviews')">Reviews</button>
            </div>

            <div id="descriptionTab" class="tab-content active">
                <div style="padding: 2rem 0;">
                    <h3>Product Details</h3>
                    <p>${product.description}</p>
                </div>
            </div>

            <div id="specificationsTab" class="tab-content">
                <div style="padding: 2rem 0;">
                    <h3>Technical Specifications</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        ${Object.entries(product.specifications)
                          .map(
                            ([key, value]) => `
                            <tr style="border-bottom: 1px solid var(--border);">
                                <td style="padding: 1rem; font-weight: 600; width: 30%;">${key}</td>
                                <td style="padding: 1rem;">${value}</td>
                            </tr>
                        `
                          )
                          .join("")}
                    </table>
                </div>
            </div>

            <div id="reviewsTab" class="tab-content">
                <div style="padding: 2rem 0;">
                    <h3>Customer Reviews</h3>
                    ${
                      product.reviews.length > 0
                        ? product.reviews
                            .map(
                              (review) => `
                            <div style="padding: 1rem; border-bottom: 1px solid var(--border);">
                                <div class="stars" style="margin-bottom: 0.5rem;">${"⭐".repeat(
                                  review.rating
                                )}</div>
                                <p>${review.comment}</p>
                            </div>
                        `
                            )
                            .join("")
                        : '<p style="color: var(--text-secondary);">No reviews yet. Be the first to review!</p>'
                    }
                </div>
            </div>
        </div>
    `;

  // Setup event listeners
  const decreaseBtn = document.getElementById("decreaseQty");
  const increaseBtn = document.getElementById("increaseQty");
  const qtyInput = document.getElementById("productQty");
  const addToCartBtn = document.getElementById("addToCartBtn");

  if (decreaseBtn && qtyInput) {
    decreaseBtn.addEventListener("click", function () {
      const current = Number.parseInt(qtyInput.value, 10) || 1;
      if (current > 1) qtyInput.value = current - 1;
    });
  }

  if (increaseBtn && qtyInput) {
    increaseBtn.addEventListener("click", function () {
      const current = Number.parseInt(qtyInput.value, 10) || 1;
      if (current < product.stock) qtyInput.value = current + 1;
    });
  }

  if (addToCartBtn && qtyInput) {
    addToCartBtn.addEventListener("click", function () {
      let qty = Number.parseInt(qtyInput.value, 10);
      if (Number.isNaN(qty) || qty < 1) qty = 1;
      addToCart(product.id, qty);
    });
  }

  document
    .getElementById("addToWishlistBtn")
    .addEventListener("click", function () {
      toggleWishlist(product.id);
      const icon = document.getElementById("wishlistIcon");
      const text = document.getElementById("wishlistText");
      if (isInWishlist(product.id)) {
        icon.textContent = "❤";
        text.textContent = "Remove from Wishlist";
      } else {
        icon.textContent = "🤍";
        text.textContent = "Add to Wishlist";
      }
    });

  // Add CSS for product detail
  if (!document.getElementById("productDetailCSS")) {
    const style = document.createElement("style");
    style.id = "productDetailCSS";
    style.textContent = `
            .product-detail-container {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 3rem;
                margin: 2rem 0;
                align-items: start;
            }

            .product-gallery {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }

            .main-image {
                position: relative;
                width: 100%;
                padding-bottom: 100%;
                background: var(--surface);
                border-radius: 12px;
                overflow: hidden;
            }

            .main-image img {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .discount-badge {
                position: absolute;
                top: 1rem;
                left: 1rem;
                background: var(--danger);
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                font-weight: 600;
            }

            .thumbnail-images {
                display: flex;
                gap: 1rem;
                overflow-x: auto;
            }

            .thumbnail {
                width: 80px;
                height: 80px;
                object-fit: cover;
                border-radius: 8px;
                cursor: pointer;
                opacity: 0.6;
                transition: all 0.2s ease;
                border: 2px solid transparent;
            }

            .thumbnail.active,
            .thumbnail:hover {
                opacity: 1;
                border-color: var(--primary);
            }

            .product-info h1 {
                margin-bottom: 1rem;
                font-size: 2rem;
            }

            .product-meta {
                display: flex;
                gap: 1rem;
                margin-bottom: 1rem;
                color: var(--text-secondary);
                font-size: 0.9rem;
            }

            .stock {
                font-weight: 600;
            }

            .stock.in-stock {
                color: var(--success);
            }

            .stock.out-of-stock {
                color: var(--danger);
            }

            .product-price {
                display: flex;
                gap: 1rem;
                align-items: center;
                margin: 1rem 0;
                font-size: 1.5rem;
                font-weight: 700;
            }

            .product-price .original {
                text-decoration: line-through;
                color: var(--text-secondary);
                font-size: 1rem;
            }

            .product-price .current {
                color: var(--primary);
            }

            .product-actions {
                display: flex;
                gap: 1rem;
                margin: 2rem 0;
            }

            .product-specs {
                margin-top: 2rem;
                padding-top: 2rem;
                border-top: 1px solid var(--border);
            }

            .specs-list {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
                margin-top: 1rem;
            }

            .spec-item {
                display: flex;
                flex-direction: column;
            }

            .spec-label {
                font-weight: 600;
                color: var(--text-primary);
            }

            .spec-value {
                color: var(--text-secondary);
            }

            @media (max-width: 768px) {
                .product-detail-container {
                    grid-template-columns: 1fr;
                    gap: 2rem;
                }

                .product-actions {
                    flex-direction: column;
                }

                .specs-list {
                    grid-template-columns: 1fr;
                }
            }
        `;
    document.head.appendChild(style);
  }
}

function switchTab(tabName, evt) {
  // Hide all tabs
  document
    .querySelectorAll(".tab-content")
    .forEach((tab) => tab.classList.remove("active"));
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));

  // Show selected tab
  const tabEl = document.getElementById(tabName + "Tab");
  if (tabEl) tabEl.classList.add("active");

  const targetBtn =
    evt && evt.target
      ? evt.target
      : document.querySelector(`.tab-btn[onclick*="${tabName}"]`);
  if (targetBtn) targetBtn.classList.add("active");
}

function renderRelatedProducts(category, excludeId) {
  const relatedContainer = document.getElementById("relatedProducts");

  if (!relatedContainer) return;

  const related = products
    .filter((p) => p.category === category && p.id !== excludeId)
    .slice(0, 4);

  if (related.length === 0) {
    relatedContainer.style.display = "none";
    return;
  }

  relatedContainer.innerHTML = related
    .map((product) => renderProductCard(product))
    .join("");
  updateWishlistButtons();
}

// Initialize based on page
document.addEventListener("DOMContentLoaded", function () {
  const path =
    globalThis.location && globalThis.location.pathname
      ? globalThis.location.pathname
      : "";
  if (path.includes("index.html") || path.endsWith("/")) {
    initializeApp();
  } else if (path.includes("product-detail.html")) {
    initializeProductDetailPage();
  } else if (path.includes("cart.html")) {
    renderCartItems();
  }
});
