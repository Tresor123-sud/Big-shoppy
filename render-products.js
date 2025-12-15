// Simple renderer for products (reads window.products)
(function () {
  function formatPriceFCFA(amount) {
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "XAF",
        maximumFractionDigits: 0,
      }).format(amount);
    } catch (e) {
      return amount + " XAF";
    }
  }

  function createCard(product) {
    var div = document.createElement("div");
    div.className = "product-card-simple";

    var imgWrap = document.createElement("div");
    imgWrap.className = "product-media";
    var img = document.createElement("img");
    img.className = "product-image";
    img.src = product.image;
    img.alt = product.name || product.slug || "product";
    img.onerror = function () {
      this.src = "images/placeholder.jpg";
    };
    imgWrap.appendChild(img);
    div.appendChild(imgWrap);

    var body = document.createElement("div");
    body.className = "product-body";

    var h3 = document.createElement("h3");
    h3.className = "product-title";
    h3.textContent = product.name || "Product";
    body.appendChild(h3);

    var price = document.createElement("div");
    price.className = "product-price";
    price.textContent = formatPriceFCFA(product.price || 0);
    body.appendChild(price);

    var ul = document.createElement("ul");
    ul.className = "product-specs";
    var specs = product.specifications || product.characteristics || {};
    if (Array.isArray(specs)) {
      specs.slice(0, 5).forEach(function (s) {
        var li = document.createElement("li");
        li.className = "spec-item";
        li.textContent = s;
        ul.appendChild(li);
      });
    } else {
      Object.keys(specs)
        .slice(0, 5)
        .forEach(function (k) {
          var li = document.createElement("li");
          li.className = "spec-item";
          li.textContent = k + ": " + specs[k];
          ul.appendChild(li);
        });
    }
    body.appendChild(ul);

    // Actions: qty + add to cart
    var actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "8px";
    actions.style.alignItems = "center";

    var qty = document.createElement("input");
    qty.type = "number";
    qty.min = 1;
    qty.value = 1;
    qty.className = "qty-input";
    qty.style.width = "60px";
    actions.appendChild(qty);

    var btn = document.createElement("button");
    btn.className = "btn btn-primary";
    btn.textContent = "Add to cart";
    btn.onclick = function () {
      var q = parseInt(qty.value, 10) || 1;
      if (typeof window.addToCart === "function") {
        window.addToCart(product.id, q);
      } else if (typeof addToCartApi === "function") {
        addToCartApi(product.id, q);
      } else {
        alert("Add to cart not available");
      }
    };
    actions.appendChild(btn);

    body.appendChild(actions);
    div.appendChild(body);

    return div;
  }

  async function fetchProducts() {
    try {
      var res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      return await res.json();
    } catch (e) {
      console.error("fetchProducts error", e);
      // fallback to in-page data if the API is unreachable
      return (globalThis.products || []).map(function (p) {
        return {
          ...p,
          image: p.image?.replace(/^\//, "") || "images/placeholder.jpg",
        };
      });
    }
  }

  async function addToCartApi(productId, qty) {
    // Prefer the shared cart.js handler if available
    if (typeof window.addToCart === "function") {
      return window.addToCart(productId, qty);
    }
    try {
      var res = await fetch("/api/cart", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: Number(productId), qty: Number(qty) }),
      });
      if (!res.ok) throw new Error("Add to cart failed");
      if (typeof loadServerCart === "function") {
        await loadServerCart();
      } else if (typeof refreshMiniCart === "function") {
        await refreshMiniCart();
      }
      if (typeof showToast === "function")
        showToast("Added to cart", "success");
      var mini = document.getElementById("miniCart");
      if (mini && !mini.classList.contains("open")) mini.classList.add("open");
      return await res.json();
    } catch (e) {
      console.error("addToCartApi error", e);
      // Graceful local fallback if API is unavailable
      try {
        var raw = localStorage.getItem("cart");
        var localCart = raw ? JSON.parse(raw) : [];
        var pid = Number(productId);
        var existing = (localCart || []).find(function (c) {
          return c.id === pid;
        });
        if (existing) {
          existing.quantity = (existing.quantity || existing.qty || 0) + (Number(qty) || 1);
        } else {
          localCart.push({
            id: pid,
            name: "Product",
            price: 0,
            image: "images/placeholder.jpg",
            quantity: Number(qty) || 1,
          });
        }
        localStorage.setItem("cart", JSON.stringify(localCart));
        if (typeof showToast === "function")
          showToast("Added to cart (offline mode)", "success");
        var mini = document.getElementById("miniCart");
        if (mini && !mini.classList.contains("open")) mini.classList.add("open");
        var countEl = document.getElementById("cartCount");
        if (countEl) {
          var count = localCart.reduce(function (s, it) {
            return s + (it.quantity || it.qty || 0);
          }, 0);
          countEl.textContent = count;
        }
      } catch (fallbackErr) {
        console.error("Local addToCart fallback failed", fallbackErr);
        if (typeof showToast === "function")
          showToast("Could not add to cart", "error");
        else alert("Could not add to cart");
      }
    }
  }

  // Expose as fallback for other scripts if cart.js wasn't loaded first
  if (typeof window.addToCart !== "function") {
    window.addToCart = addToCartApi;
  }

  // Fetch server cart (array of { productId, qty })
  async function getServerCart() {
    try {
      var res = await fetch("/api/cart", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch cart");
      return await res.json();
    } catch (e) {
      console.error("getServerCart error", e);
      return [];
    }
  }

  // Build and render the mini cart using server cart and product list
  async function refreshMiniCart() {
    var miniCartItems = document.getElementById("miniCartItems");
    var miniCartTotal = document.getElementById("miniCartTotal");
    var cartCountEl = document.getElementById("cartCount");
    if (!miniCartItems) return;

    var serverCart = await getServerCart();
    var products = await fetchProducts();

    if (!serverCart || serverCart.length === 0) {
      miniCartItems.innerHTML =
        '<div style="padding: 2rem; text-align: center; color: var(--text-secondary);">Your cart is empty</div>';
      if (miniCartTotal) miniCartTotal.textContent = "0 FCFA";
      if (cartCountEl) cartCountEl.textContent = "0";
      return;
    }

    // Map server cart items to product details
    var html = serverCart
      .map(function (it) {
        var prod = products.find(function (p) {
          return p.id === it.productId || p.id === Number(it.productId);
        }) || { name: "Product", price: 0, image: "images/placeholder.jpg" };
        return `
            <div class="mini-cart-item">
                <img src="${
                  prod.image
                }" alt="${prod.name}" class="mini-cart-item-image" onerror="this.src='images/placeholder.jpg'">
                <div class="mini-cart-item-info">
                    <div class="mini-cart-item-name">${prod.name}</div>
                    <div class="mini-cart-item-price">${(
                      prod.price || 0
                    ).toLocaleString("en-US")} FCFA</div>
                    <div class="mini-cart-item-quantity">Qty: ${it.qty}</div>
                </div>
                <button class="mini-cart-item-remove" data-id="${
                  prod.id
                }">×</button>
            </div>
        `;
      })
      .join("");

    miniCartItems.innerHTML = html;

    // wire remove buttons
    Array.from(
      miniCartItems.querySelectorAll(".mini-cart-item-remove")
    ).forEach(function (b) {
      b.addEventListener("click", async function (ev) {
        var id = this.getAttribute("data-id");
        try {
          await fetch("/api/cart/" + id, {
            method: "DELETE",
            credentials: "include",
          });
          await refreshMiniCart();
          if (typeof showToast === "function")
            showToast("Removed from cart", "info");
        } catch (e) {
          console.error("remove from server cart failed", e);
        }
      });
    });

    // update totals
    var total = serverCart.reduce(function (sum, it) {
      var prod = products.find(function (p) {
        return p.id === it.productId || p.id === Number(it.productId);
      });
      return sum + ((prod && prod.price) || 0) * (it.qty || 0);
    }, 0);
    if (miniCartTotal)
      miniCartTotal.textContent = total.toLocaleString("en-US") + " FCFA";
    if (cartCountEl)
      cartCountEl.textContent = serverCart.reduce(function (s, it) {
        return s + (it.qty || 0);
      }, 0);
  }

  async function renderAll() {
    var grid = document.getElementById("productsGrid");
    if (!grid) return;
    var list = await fetchProducts();
    grid.innerHTML = "";
    list.forEach(function (p) {
      var card = createCard(p);
      // wire button to API
      var btn = card.querySelector(".btn-primary");
      var qtyInput = card.querySelector(".qty-input");
      if (btn) {
        btn.onclick = function () {
          var q = parseInt(qtyInput.value, 10) || 1;
          addToCartApi(p.id, q);
        };
      }
      grid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    // refresh mini cart from server on page load
    refreshMiniCart().catch(function (e) {
      console.warn("Initial mini cart refresh failed", e);
    });
  });
})();
