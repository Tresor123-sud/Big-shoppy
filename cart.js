// Cart Management - server-backed
let cart = []; // local cache of server cart (items: { id, name, price, image, quantity, category })

// Local cart fallback helpers (used when the API is unavailable)
function loadLocalCart() {
  try {
    const raw = localStorage.getItem("cart");
    const parsed = raw ? JSON.parse(raw) : [];
    cart = Array.isArray(parsed) ? parsed : [];
    updateCartCount();
    updateMiniCart();
    return cart;
  } catch (e) {
    console.warn("loadLocalCart error", e);
    cart = [];
    return cart;
  }
}

function addToLocalCart(productId, quantity) {
  const pid = Number(productId);
  const qty = Math.max(1, Number(quantity) || 1);
  const p = getProductById(pid) || {};
  const existing = (cart || []).find((item) => item.id === pid);
  if (existing) {
    existing.quantity = (existing.quantity || 0) + qty;
  } else {
    cart.push({
      id: pid,
      name: p.name || "Product",
      price: p.price || 0,
      image: p.image || "images/placeholder.jpg",
      quantity: qty,
      category: p.category || "Uncategorized",
    });
  }
  saveCart();
  updateCartCount();
  updateMiniCart();
}

async function loadServerCart() {
  try {
    const res = await fetch("/api/cart", { credentials: "include" });
    if (!res.ok) throw new Error("Failed to fetch server cart");
    const serverCart = await res.json(); // [{productId, qty}]
    cart = (serverCart || []).map((it) => {
      const pid = Number(it.productId);
      const p = getProductById(pid) || {};
      return {
        id: pid,
        name: p.name || "Product",
        price: p.price || 0,
        image: p.image || "images/placeholder.jpg",
        quantity: Number(it.qty) || 0,
        category: p.category || "Uncategorized",
      };
    });
    saveCart();
    updateCartCount();
    updateMiniCart();
    return cart;
  } catch (e) {
    console.warn("loadServerCart error, using local cart", e);
    return loadLocalCart();
  }
}

// Safe get function
const SAFE_GET = (id) => {
  try {
    return document.getElementById(id) || null;
  } catch (e) {
    return null;
  }
};

function openMiniCart() {
  const miniCart = SAFE_GET("miniCart");
  if (miniCart) miniCart.classList.add("open");
}

// Add to cart with validation
async function addToCart(productId, quantity = 1) {
  try {
    if (!productId || quantity < 1) {
      showToast("Invalid product or quantity", "error");
      return;
    }
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: Number(productId),
          qty: Number(quantity),
        }),
      });
      if (!res.ok) throw new Error("Server add failed");
      await loadServerCart();
    } catch (err) {
      console.warn("Server add failed, falling back to local cart", err);
      addToLocalCart(productId, quantity);
    }
    const prod = getProductById(productId) || {};
    showToast(`${prod.name || "Item"} added to cart!`, "success");
    openMiniCart();
  } catch (error) {
    console.error("Add to cart error:", error);
    showToast("Error adding product to cart", "error");
  }
}

// Remove from cart
function removeFromCart(productId) {
  (async function () {
    try {
      try {
        await fetch("/api/cart/" + Number(productId), {
          method: "DELETE",
          credentials: "include",
        });
        await loadServerCart();
      } catch (err) {
        // local fallback
        cart = (cart || []).filter((item) => item.id !== Number(productId));
        saveCart();
        updateCartCount();
        updateMiniCart();
      }
      showToast("Item removed from cart", "info");
    } catch (error) {
      console.error("Remove from cart error:", error);
      showToast("Error removing item from cart", "error");
    }
  })();
}

// Update quantity
function updateCartQuantity(productId, quantity) {
  (async function () {
    try {
      try {
        if (quantity <= 0) {
          await fetch("/api/cart/" + Number(productId), {
            method: "DELETE",
            credentials: "include",
          });
        } else {
          await fetch("/api/cart", {
            method: "PUT",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              productId: Number(productId),
              qty: Number(quantity),
            }),
          });
        }
        await loadServerCart();
      } catch (err) {
        console.warn("Update quantity via API failed, using local cart fallback", err);
        // local fallback
        const idx = (cart || []).findIndex((c) => c.id === Number(productId));
        if (idx >= 0) {
          if (quantity <= 0) {
            cart.splice(idx, 1);
          } else {
            cart[idx].quantity = Number(quantity);
          }
        }
        saveCart();
        updateCartCount();
        updateMiniCart();
      }
    } catch (error) {
      console.error("Update quantity error:", error);
      showToast("Error updating cart", "error");
    }
  })();
}

// Clear cart
function clearCart() {
  (async function () {
    try {
      try {
        await fetch("/api/cart/clear", {
          method: "POST",
          credentials: "include",
        });
        await loadServerCart();
      } catch (err) {
        cart = [];
        saveCart();
        updateCartCount();
        updateMiniCart();
      }
      showToast("Cart cleared", "info");
    } catch (error) {
      console.error("Clear cart error:", error);
      showToast("Error clearing cart", "error");
    }
  })();
}

// Save cart to localStorage
function saveCart() {
  try {
    // keep a local copy for quick access (not authoritative)
    localStorage.setItem("cart", JSON.stringify(cart || []));
  } catch (error) {
    console.error("Save cart error:", error);
  }
}

// Get cart total
function getCartTotal() {
  try {
    return (cart || []).reduce((total, item) => {
      return total + (item?.price || 0) * (item?.quantity || item?.qty || 0);
    }, 0);
  } catch (error) {
    console.error("Get cart total error:", error);
    return 0;
  }
}

// Get cart item count
function getCartItemCount() {
  try {
    return (cart || []).reduce(
      (total, item) => total + (item?.quantity || item?.qty || 0),
      0
    );
  } catch (error) {
    console.error("Get cart count error:", error);
    return 0;
  }
}

// Update cart count in header
function updateCartCount() {
  try {
    const cartCountElement = SAFE_GET("cartCount");
    const count = getCartItemCount();

    if (cartCountElement) {
      cartCountElement.textContent = count;
      if (count > 0) {
        cartCountElement.classList.add("animate-pulse");
        setTimeout(
          () => cartCountElement.classList.remove("animate-pulse"),
          500
        );
      }
    }
  } catch (error) {
    console.error("Update cart count error:", error);
  }
}

// Update mini cart
function updateMiniCart() {
  const miniCartItems = document.getElementById("miniCartItems");
  const miniCartTotal = document.getElementById("miniCartTotal");

  if (!miniCartItems) return;
  if (!cart || cart.length === 0) {
    miniCartItems.innerHTML =
      '<div style="padding: 2rem; text-align: center; color: var(--text-secondary);">Your cart is empty</div>';
  } else {
    miniCartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="mini-cart-item">
                <img src="${item.image}" alt="${
          item.name
        }" class="mini-cart-item-image" onerror="this.src='images/placeholder.jpg'">
                <div class="mini-cart-item-info">
                    <div class="mini-cart-item-name">${item.name}</div>
                    <div class="mini-cart-item-price">${item.price.toLocaleString(
                      "en-US"
                    )} FCFA</div>
                    <div class="mini-cart-item-quantity">Qty: ${
                      item.quantity
                    }</div>
                </div>
                <button class="mini-cart-item-remove" onclick="removeFromCart(${
                  item.id
                })">×</button>
            </div>
        `
      )
      .join("");
  }

  if (miniCartTotal) {
    miniCartTotal.textContent =
      getCartTotal().toLocaleString("en-US") + " FCFA";
  }
}

// Change quantity helper used by product cards
function changeQty(productId, delta) {
  try {
    const el = document.getElementById(`qty-${productId}`);
    if (!el) return;
    const cur = Number.parseInt(el.value, 10) || 1;
    const next = Math.max(1, cur + delta);
    el.value = next;
  } catch (e) {
    console.error("changeQty error", e);
  }
}

// Render cart items
function renderCartItems() {
  const cartItemsContainer = document.getElementById("cartItems");

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    document.getElementById("emptyCart").style.display = "block";
    cartItemsContainer.style.display = "none";
    return;
  }

  cartItemsContainer.style.display = "block";
  document.getElementById("emptyCart").style.display = "none";

  // Group cart items by category
  const groupedByCategory = {};
  cart.forEach((item) => {
    const categoryName = item.category || "Uncategorized";
    if (!groupedByCategory[categoryName]) {
      groupedByCategory[categoryName] = [];
    }
    groupedByCategory[categoryName].push(item);
  });

  // Generate HTML for grouped categories
  let html = "";
  for (const [categoryName, items] of Object.entries(groupedByCategory)) {
    const categorySubtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    html += `<div class="category-group">`;
    html += `<div class="category-header">`;
    html += `<h3>${categoryName}</h3>`;
    html += `<span class="item-count">${items.length} item${
      items.length !== 1 ? "s" : ""
    }</span>`;
    html += `</div>`;
    html += `<div class="category-items">`;

    items.forEach((item) => {
      const product = getProductById(item.id);
      html += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${
        item.name
      }" onerror="this.src='images/placeholder.jpg'">
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>SKU: ${product ? product.sku : "N/A"}</p>
                </div>
                <div class="cart-item-price">${item.price.toLocaleString(
                  "en-US"
                )} FCFA</div>
                <div class="cart-item-quantity">
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="updateCartQuantity(${
                          item.id
                        }, ${item.quantity - 1})">−</button>
                        <input type="number" class="quantity-input" value="${
                          item.quantity
                        }" onchange="updateCartQuantity(${
        item.id
      }, parseInt(this.value))">
                        <button class="quantity-btn" onclick="updateCartQuantity(${
                          item.id
                        }, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="cart-item-subtotal">${(
                  item.price * item.quantity
                ).toLocaleString("en-US")} FCFA</div>
                <button class="btn btn-danger btn-sm" onclick="removeFromCart(${
                  item.id
                })">Remove</button>
            </div>
        `;
    });

    html += `</div>`;
    html += `<div class="category-subtotal">`;
    html += `<strong>Category Subtotal: ${categorySubtotal.toLocaleString(
      "en-US"
    )} FCFA</strong>`;
    html += `</div>`;
    html += `</div>`;
  }

  cartItemsContainer.innerHTML = html;

  updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
  const subtotal = getCartTotal();
  const shipping = subtotal > 500000 ? 0 : 5000;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const elements = {
    summarySubtotal: subtotal,
    summaryShipping: shipping,
    summaryTax: tax,
    summaryTotal: total,
    checkoutSubtotal: subtotal,
    checkoutShipping: shipping,
    checkoutTax: tax,
    checkoutTotal: total,
  };

  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value.toLocaleString("en-US") + " FCFA";
    }
  });
}

// Render checkout order items
function renderCheckoutOrderItems() {
  const orderItemsContainer = document.getElementById("orderItems");

  if (!orderItemsContainer) return;

  orderItemsContainer.innerHTML = cart
    .map(
      (item) => `
        <div class="order-item">
            <div class="order-item-info">
                <span>${item.name}</span>
                <span>x${item.quantity}</span>
            </div>
            <span class="order-item-price">$${(
              item.price * item.quantity
            ).toFixed(2)}</span>
        </div>
    `
    )
    .join("");

  updateCartSummary();
}

// Handle checkout billing address checkbox
function setupCheckoutBillingToggle() {
  const billingSameCheckbox = document.getElementById("billingSame");
  const billingSection = document.getElementById("billingSection");

  if (billingSameCheckbox) {
    billingSameCheckbox.addEventListener("change", function () {
      if (billingSection) {
        billingSection.style.display = this.checked ? "none" : "block";
        // Clear billing inputs if checked
        if (this.checked) {
          document.getElementById("billFirstName").value = "";
          document.getElementById("billLastName").value = "";
          document.getElementById("billAddress").value = "";
          document.getElementById("billCity").value = "";
          document.getElementById("billState").value = "";
          document.getElementById("billZipcode").value = "";
          document.getElementById("billCountry").value = "";
        }
      }
    });
  }
}

// Apply coupon (demo)
function applyCoupon() {
  const couponCode = document.getElementById("couponCode")?.value;

  if (!couponCode) {
    showToast("Please enter a coupon code", "warning");
    return;
  }

  // Demo coupon codes
  const coupons = {
    SAVE10: 0.1,
    SAVE20: 0.2,
    WELCOME: 0.15,
  };

  if (coupons[couponCode.toUpperCase()]) {
    const discount = coupons[couponCode.toUpperCase()];
    showToast(
      `Coupon applied! ${(discount * 100).toFixed(0)}% discount`,
      "success"
    );
    // Simple demo: store discount for display only
    localStorage.setItem("appliedCouponDiscount", String(discount));
    updateCartSummary();
  } else {
    showToast("Invalid coupon code", "error");
  }
}

// Initialize cart-related event listeners
document.addEventListener("DOMContentLoaded", function () {
  const applyCouponBtn = document.getElementById("applyCoupon");
  if (applyCouponBtn) {
    applyCouponBtn.addEventListener("click", applyCoupon);
  }

  const cartBtn = document.getElementById("cartBtn");
  if (cartBtn) {
    cartBtn.addEventListener("click", function () {
      const miniCart = document.getElementById("miniCart");
      if (miniCart) {
        miniCart.classList.toggle("open");
      }
    });
  }

  const closeMiniCartBtn = document.getElementById("closeMiniCart");
  if (closeMiniCartBtn) {
    closeMiniCartBtn.addEventListener("click", function () {
      const miniCart = document.getElementById("miniCart");
      if (miniCart) {
        miniCart.classList.remove("open");
      }
    });
  }

  setupCheckoutBillingToggle();
  // initialize cart from server
  loadServerCart().catch((e) => console.warn("Could not load server cart", e));
});

// Styles for cart item
const cartItemStyles = `
    .cart-item {
        display: grid;
        grid-template-columns: 100px 1fr 100px 150px 120px 100px;
        gap: 1rem;
        align-items: center;
        padding: 1.5rem;
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        margin-bottom: 1rem;
    }

    .cart-item-image img {
        width: 100%;
        height: auto;
        border-radius: 4px;
    }

    .cart-item-details h3 {
        margin: 0 0 0.5rem 0;
    }

    @media (max-width: 768px) {
        .cart-item {
            grid-template-columns: 1fr;
            gap: 1rem;
        }
    }
`;

// Order item styles
const orderItemStyles = `
    .order-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 0;
        border-bottom: 1px solid var(--border);
    }

    .order-item-info {
        display: flex;
        justify-content: space-between;
        flex: 1;
    }

    .order-item-price {
        font-weight: 600;
        color: var(--primary);
    }
`;
