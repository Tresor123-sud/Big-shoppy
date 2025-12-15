// Product Filtering and Display
function setupFilters() {
  const priceMin = document.getElementById("priceMin");
  const priceMax = document.getElementById("priceMax");

  if (priceMin && priceMax) {
    // Sync price inputs
    priceMin.addEventListener("input", function () {
      if (parseInt(this.value) > parseInt(priceMax.value)) {
        this.value = priceMax.value;
      }
      document.getElementById("minPrice").textContent = this.value;
    });

    priceMax.addEventListener("input", function () {
      if (parseInt(this.value) < parseInt(priceMin.value)) {
        this.value = priceMin.value;
      }
      document.getElementById("maxPrice").textContent = this.value;
    });
  }
}

// Filter by category
function filterByCategory(category) {
  const filtered =
    category === "all"
      ? [...products]
      : products.filter((p) => p.categorySlug === category);
  return filtered;
}

// Filter by price range
function filterByPrice(products, minPrice, maxPrice) {
  return products.filter((p) => p.price >= minPrice && p.price <= maxPrice);
}

// Filter by rating
function filterByRating(products, minRating) {
  return products.filter((p) => p.rating >= minRating);
}

// Combine all filters
function applyAllFilters(category, minPrice, maxPrice, minRating) {
  let filtered = filterByCategory(category);
  filtered = filterByPrice(filtered, minPrice, maxPrice);
  if (minRating > 0) {
    filtered = filterByRating(filtered, minRating);
  }
  return filtered;
}

// Initialize filters on page load
document.addEventListener("DOMContentLoaded", setupFilters);
