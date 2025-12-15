// Products Page Functionality - With Error Handling
const ITEMS_PER_PAGE = 12;
let currentPage = 1;
let filteredProducts = [];
let currentSort = "featured";

// Get all products (directly from products array - no localStorage needed)
function getAllProducts() {
  try {
    console.log("📦 getAllProducts - total:", products?.length || 0);

    // Products are directly in the main products array
    return (products || []).map((p) => ({
      ...p,
      image: p.image || `images/products/${p.slug || "product"}.jpg`,
      images:
        p.images && p.images.length > 0
          ? p.images
          : [`images/products/${p.slug || "product"}.jpg`],
    }));
  } catch (error) {
    console.error("Get products error:", error);
    return products || [];
  }
}

// Initialize with all products
let allProducts = getAllProducts();
filteredProducts = [...allProducts];

// Refresh all products and re-render grid
function refreshProductsAndRender() {
  try {
    allProducts = getAllProducts();
    // keep it simple: no filters — show all products
    filteredProducts = [...allProducts];
    renderProductsGrid();
    setupPagination();
  } catch (err) {
    console.error("refreshProductsAndRender error:", err);
  }
}

// Safe DOM element getter
const SAFE_GET = (id) => {
  try {
    return document.getElementById(id) || null;
  } catch (e) {
    return null;
  }
};

// Initialize products page
function initializeProductsPage() {
  try {
    // Simplified initialization: render all products without filters
    allProducts = getAllProducts();
    filteredProducts = [...allProducts];
    renderProductsGrid();
    setupPagination();
  } catch (error) {
    console.error("Initialize products page error:", error);
  }
}

// Apply filters
function applyFilters() {
  try {
    const filters = {
      category: getFilterValue("category"),
      minPrice: parseInt(SAFE_GET("priceMin")?.value || 0) || 0,
      maxPrice: parseInt(SAFE_GET("priceMax")?.value || 500000) || 500000,
      minRating: getCheckedRating(),
      onSale: SAFE_GET("onSaleFilter")?.checked || false,
      isNew: SAFE_GET("newFilter")?.checked || false,
      inStock: SAFE_GET("inStockFilter")?.checked || false,
      search: new URLSearchParams(window.location.search).get("search") || "",
    };

    filteredProducts = filterProducts(filters);
    filteredProducts = sortProducts(filteredProducts, currentSort);

    currentPage = 1;
    renderActiveFilters(filters);
  } catch (error) {
    console.error("Apply filters error:", error);
  }
}

// Get filter value
function getFilterValue(filterType) {
  try {
    if (filterType === "category") {
      const checked = document.querySelector(".category-filter input:checked");
      return checked?.value || null;
    }
    return null;
  } catch (error) {
    console.error("Get filter value error:", error);
    return null;
  }
}

// Get checked rating
function getCheckedRating() {
  try {
    const checked = document.querySelector(".rating-filter:checked");
    return checked ? parseInt(checked.value) : 0;
  } catch (error) {
    console.error("Get checked rating error:", error);
    return 0;
  }
}

// Render active filters
function renderActiveFilters(filters) {
  try {
    const activeFiltersContainer = SAFE_GET("activeFilters");

    if (!activeFiltersContainer) return;

    const filterTags = [];

    if (filters.category) {
      const category = getCategoryBySlug(filters.category);
      if (category) {
        filterTags.push(`
              <div class="filter-tag">
                  ${category.name || "Unknown"}
                  <button class="filter-tag-close" onclick="clearFilter('category')">×</button>
              </div>
          `);
      }
    }

    if ((filters.minPrice || 0) > 0 || (filters.maxPrice || 500000) < 500000) {
      filterTags.push(`
              <div class="filter-tag">
                  ${(filters.minPrice || 0).toLocaleString("en-US")} - ${(
        filters.maxPrice || 500000
      ).toLocaleString("en-US")} FCFA
                  <button class="filter-tag-close" onclick="clearPriceFilter()">×</button>
              </div>
          `);
    }

    if (filters.minRating > 0) {
      filterTags.push(`
              <div class="filter-tag">
                  ${filters.minRating}+ Stars
                  <button class="filter-tag-close" onclick="clearFilter('rating')">×</button>
              </div>
          `);
    }

    activeFiltersContainer.innerHTML =
      filterTags.length > 0
        ? filterTags.join("")
        : '<p style="color: var(--text-secondary);">No filters applied</p>';
  } catch (error) {
    console.error("Render active filters error:", error);
  }
}

// Clear individual filter
function clearFilter(filterType) {
  if (filterType === "category") {
    const checked = document.querySelector(".category-filter input:checked");
    if (checked) checked.checked = false;
  } else if (filterType === "rating") {
    document
      .querySelectorAll(".rating-filter")
      .forEach((r) => (r.checked = false));
  }
  applyFilters();
  renderProductsGrid();
}

// Clear price filter
function clearPriceFilter() {
  document.getElementById("priceMin").value = 0;
  document.getElementById("priceMax").value = 500000;
  document.getElementById("minPrice").textContent = "0";
  document.getElementById("maxPrice").textContent = "500,000";
  applyFilters();
  renderProductsGrid();
}

// Render products grid
function renderProductsGrid() {
  const productsGrid = document.getElementById("productsGrid");

  if (!productsGrid) return;

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML =
      '<div class="empty-state" style="grid-column: 1/-1; padding: 4rem 2rem; text-align: center;"><p>No products found</p></div>';
    document.getElementById("pagination").innerHTML = "";
    return;
  }

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(start, end);

  productsGrid.innerHTML = paginatedProducts
    .map((product) => {
      let badgeHtml = "";
      if (product?.isNew) {
        badgeHtml = '<span class="badge-new">New</span>';
      } else if (product?.salePrice) {
        badgeHtml = `<span class="badge-sale">-${product.discount}%</span>`;
      }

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
                    <span style="font-weight: bold; color: var(--primary);">${product.price.toLocaleString(
                      "en-US"
                    )} FCFA</span>
                </div>
                <!-- Rating removed to simplify card; show availability and cart action -->
                <div class="product-card-availability" style="margin-top:6px; font-size:0.95rem; color:var(--text-secondary);">
                    ${
                      product.stock > 0
                        ? `In stock (${product.stock})`
                        : `<span style="color:#e11d48">Out of stock</span>`
                    }
                </div>
                <div class="product-card-actions">
                    <div class="quantity-selector" style="display:flex; align-items:center; gap:0.5rem; margin-right:0.5rem;">
                        <button type="button" class="quantity-btn" onclick="changeQty(${product.id}, -1)">−</button>
                        <input type="number" id="qty-${product.id}" class="quantity-input" value="1" min="1">
                        <button type="button" class="quantity-btn" onclick="changeQty(${product.id}, 1)">+</button>
                    </div>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-secondary" style="flex: 1;">View</a>
                    <button class="btn btn-primary" onclick="addToCart(${product.id}, parseInt(document.getElementById('qty-${product.id}').value) || 1)">🛒 Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    })
    .join("");

  updateWishlistButtons();
}

// Setup pagination
function setupPagination() {
  const paginationContainer = document.getElementById("pagination");

  if (!paginationContainer) return;

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  if (totalPages <= 1) {
    paginationContainer.innerHTML = "";
    return;
  }

  let paginationHTML = `<p class="pagination-info">Page ${currentPage} of ${totalPages}</p>`;

  // Previous button
  paginationHTML += `<button class="pagination-btn ${
    currentPage === 1 ? "disabled" : ""
  }" ${currentPage === 1 ? "disabled" : ""} onclick="goToPage(${
    currentPage - 1
  })">← Previous</button>`;

  // Page numbers
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  if (startPage > 1) {
    paginationHTML += `<button class="pagination-btn" onclick="goToPage(1)">1</button>`;
    if (startPage > 2) {
      paginationHTML += `<span style="margin: 0 0.5rem;">...</span>`;
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    paginationHTML += `<button class="pagination-btn ${
      i === currentPage ? "active" : ""
    }" onclick="goToPage(${i})">${i}</button>`;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      paginationHTML += `<span style="margin: 0 0.5rem;">...</span>`;
    }
    paginationHTML += `<button class="pagination-btn" onclick="goToPage(${totalPages})">${totalPages}</button>`;
  }

  // Next button
  paginationHTML += `<button class="pagination-btn ${
    currentPage === totalPages ? "disabled" : ""
  }" ${currentPage === totalPages ? "disabled" : ""} onclick="goToPage(${
    currentPage + 1
  })">Next →</button>`;

  paginationContainer.innerHTML = paginationHTML;
}

// Go to page
function goToPage(page) {
  currentPage = page;
  renderProductsGrid();
  setupPagination();
  globalThis.scrollTo({ top: 0, behavior: "smooth" });
}

// Setup filter listeners
function setupFilterListeners() {
  // Category filter
  document.querySelectorAll(".category-filter input").forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      applyFilters();
      renderProductsGrid();
      setupPagination();
    });
  });

  // Price filter
  const priceMin = document.getElementById("priceMin");
  const priceMax = document.getElementById("priceMax");

  if (priceMin && priceMax) {
    [priceMin, priceMax].forEach((input) => {
      input.addEventListener("input", function () {
        document.getElementById("minPrice").textContent = priceMin.value;
        document.getElementById("maxPrice").textContent = priceMax.value;
      });

      input.addEventListener("change", function () {
        applyFilters();
        renderProductsGrid();
        setupPagination();
      });
    });
  }

  // Rating filter
  document.querySelectorAll(".rating-filter").forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      applyFilters();
      renderProductsGrid();
      setupPagination();
    });
  });

  // Sort
  const sortSelect = document.getElementById("sortBy");
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      currentSort = this.value;
      applyFilters();
      renderProductsGrid();
      setupPagination();
    });
  }

  // Clear filters
  const clearFiltersBtn = document.getElementById("clearFilters");
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", function () {
      document
        .querySelectorAll(".category-filter input, .rating-filter")
        .forEach((input) => (input.checked = false));
      document.getElementById("priceMin").value = 0;
      document.getElementById("priceMax").value = 1000;
      document.getElementById("minPrice").textContent = "0";
      document.getElementById("maxPrice").textContent = "1000";
      currentSort = "featured";
      document.getElementById("sortBy").value = "featured";
      applyFilters();
      renderProductsGrid();
      setupPagination();
    });
  }

  // View toggle
  const gridViewBtn = document.getElementById("gridViewBtn");
  const listViewBtn = document.getElementById("listViewBtn");
  const productsGrid = document.getElementById("productsGrid");

  if (gridViewBtn && listViewBtn && productsGrid) {
    gridViewBtn.addEventListener("click", function () {
      gridViewBtn.classList.add("active");
      listViewBtn.classList.remove("active");
      productsGrid.classList.remove("product-list");
      renderProductsGrid();
    });

    listViewBtn.addEventListener("click", function () {
      listViewBtn.classList.add("active");
      gridViewBtn.classList.remove("active");
      productsGrid.classList.add("product-list");
      renderProductsGrid();
    });
  }
}

// Populate category filter
function populateCategoryFilter() {
  const categoryFilter = document.getElementById("categoryFilter");

  if (!categoryFilter) return;

  // Use all products to calculate accurate counts
  try {
    const merged = allProducts || [];

    console.log(
      "📊 populateCategoryFilter - total products:",
      merged?.length || 0
    );

    // Sort categories alphabetically for better UX
    const sorted = (categories || [])
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name));

    // Build category list items directly (no nested structure since categoryFilter is already a ul)
    categoryFilter.innerHTML = sorted
      .map((cat) => {
        const count = (merged || []).filter(
          (p) => p?.categorySlug === cat.slug
        ).length;
        return `
          <li>
            <label>
              <input type="checkbox" class="category-filter" value="${cat.slug}">
              <span>${cat.name}</span>
              <span style="color:var(--text-secondary);font-size:0.9rem;">(${count})</span>
            </label>
          </li>
        `;
      })
      .join("");

    setupFilterListeners();
  } catch (err) {
    console.error("populateCategoryFilter error:", err);
    // fallback to original simple list
    categoryFilter.innerHTML = categories
      .map(
        (cat) => `
        <li>
            <label>
                <input type="checkbox" class="category-filter" value="${cat.slug}">
                ${cat.name} <span style="color: var(--text-secondary);">(${cat.productCount})</span>
            </label>
        </li>
    `
      )
      .join("");
    setupFilterListeners();
  }
}

// Setup all filter listeners
function setupFilterListeners() {
  // Price range listeners
  const priceMin = document.getElementById("priceMin");
  const priceMax = document.getElementById("priceMax");
  const minPriceDisplay = document.getElementById("minPrice");
  const maxPriceDisplay = document.getElementById("maxPrice");

  if (priceMin && priceMax) {
    priceMin.addEventListener("input", function () {
      minPriceDisplay.textContent = Number.parseInt(this.value).toLocaleString(
        "en-US"
      );
      applyFilters();
      renderProductsGrid();
    });

    priceMax.addEventListener("input", function () {
      maxPriceDisplay.textContent = Number.parseInt(this.value).toLocaleString(
        "en-US"
      );
      applyFilters();
      renderProductsGrid();
    });
  }

  // Category filter
  document.querySelectorAll(".category-filter").forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      document
        .querySelectorAll(".category-filter")
        .forEach((cb) => (cb.checked = false));
      if (this.checked) this.checked = true;
      applyFilters();
      renderProductsGrid();
    });
  });

  // Rating filter
  document.querySelectorAll(".rating-filter").forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      applyFilters();
      renderProductsGrid();
    });
  });

  // Special filters
  const onSaleFilter = document.getElementById("onSaleFilter");
  const newFilter = document.getElementById("newFilter");
  const inStockFilter = document.getElementById("inStockFilter");

  if (onSaleFilter) {
    onSaleFilter.addEventListener("change", function () {
      applyFilters();
      renderProductsGrid();
    });
  }

  if (newFilter) {
    newFilter.addEventListener("change", function () {
      applyFilters();
      renderProductsGrid();
    });
  }

  if (inStockFilter) {
    inStockFilter.addEventListener("change", function () {
      applyFilters();
      renderProductsGrid();
    });
  }

  // Sort dropdown
  const sortBy = document.getElementById("sortBy");
  if (sortBy) {
    sortBy.addEventListener("change", function () {
      currentSort = this.value;
      applyFilters();
      renderProductsGrid();
    });
  }

  // Clear filters button
  const clearFiltersBtn = document.getElementById("clearFilters");
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", clearAllFilters);
  }
}

// Clear all filters
function clearAllFilters() {
  document
    .querySelectorAll(".category-filter")
    .forEach((cb) => (cb.checked = false));
  document
    .querySelectorAll(".rating-filter")
    .forEach((cb) => (cb.checked = false));
  document.getElementById("priceMin").value = 0;
  document.getElementById("priceMax").value = 500000;
  document.getElementById("minPrice").textContent = "0";
  document.getElementById("maxPrice").textContent = "500,000";
  document.getElementById("onSaleFilter").checked = false;
  document.getElementById("newFilter").checked = false;
  document.getElementById("inStockFilter").checked = false;
  currentSort = "featured";
  document.getElementById("sortBy").value = "featured";
  applyFilters();
  renderProductsGrid();
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  if (globalThis.location.pathname.includes("products.html")) {
    populateCategoryFilter();
    initializeProductsPage();

    // Check for search query
    const searchQuery = new URLSearchParams(globalThis.location.search).get(
      "search"
    );
    if (searchQuery) {
      const searchInput = document.getElementById("searchInput");
      if (searchInput) {
        searchInput.value = searchQuery;
      }
    }

    // Check for category query
    const categoryQuery = new URLSearchParams(globalThis.location.search).get(
      "category"
    );
    if (categoryQuery) {
      const categoryCheckbox = document.querySelector(
        `.category-filter[value="${categoryQuery}"]`
      );
      if (categoryCheckbox) {
        categoryCheckbox.checked = true;
      }
    }

    applyFilters();
    renderProductsGrid();
    setupPagination();
  }
});

// Listen for product updates from other tabs and refresh the grid
window.addEventListener("products-updated", function () {
  refreshProductsAndRender();
});

// Also listen for storage events (other tabs) to refresh when products change
                  <div class="product-card-content">
                      <h3 class="product-card-title">${product.name}</h3>
                      <div class="product-card-price">
                          ${
                            product.comparePrice
                              ? `<span class="original" style="text-decoration: line-through; color: #999;">${product.comparePrice.toLocaleString("en-US")} FCFA</span>`
                              : ""
                          }
                          <span style="font-weight: bold; color: var(--primary);">${product.price.toLocaleString("en-US")} FCFA</span>
                      </div>
                      <div class="product-card-specs" style="margin-top:8px; font-size:0.95rem; color:var(--text-secondary);">
                          <ul style="list-style:none; padding:0; margin:0;">
                              ${Object.keys(product.specifications || {})
                                .map(
                                  (k) => `<li><strong>${k}:</strong> ${product.specifications[k]}</li>`
                                )
                                .join("")}
                          </ul>
                      </div>
                      <div class="product-card-availability" style="margin-top:6px; font-size:0.95rem; color:var(--text-secondary);">
                          ${product.stock > 0 ? `In stock (${product.stock})` : `<span style="color:#e11d48">Out of stock</span>`}
                      </div>
                      <div class="product-card-actions">
                          <div class="quantity-selector" style="display:flex; align-items:center; gap:0.5rem; margin-right:0.5rem;">
                              <button type="button" class="quantity-btn" onclick="changeQty(${product.id}, -1)">−</button>
                              <input type="number" id="qty-${product.id}" class="quantity-input" value="1" min="1">
                              <button type="button" class="quantity-btn" onclick="changeQty(${product.id}, 1)">+</button>
                          </div>
                          <a href="product-detail.html?id=${product.id}" class="btn btn-secondary" style="flex: 1;">View</a>
                          <button class="btn btn-primary" onclick="addToCart(${product.id}, parseInt(document.getElementById('qty-${product.id}').value) || 1)">🛒 Add to Cart</button>
                      </div>
                  </div>
