const express = require("express");
const path = require("path");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "..");
const PRODUCTS_FILE = path.join(__dirname, "products.json");
const CART_FILE = path.join(__dirname, "cart.json");

app.use(cors());
app.use(bodyParser.json());
// serve static site files from project root (tresors-app)
app.use(express.static(ROOT));

// carts: mapping cartId -> [ { productId, qty } ] persisted to disk
let carts = {};
try {
  if (fs.existsSync(CART_FILE)) {
    const raw = fs.readFileSync(CART_FILE, "utf8");
    carts = JSON.parse(raw) || {};
  }
} catch (e) {
  console.warn("Could not load carts from disk", e);
  carts = {};
}

function persistCart() {
  try {
    fs.writeFile(CART_FILE, JSON.stringify(carts, null, 2), (err) => {
      if (err) console.error("Error saving carts to disk", err);
    });
  } catch (e) {
    console.error("persistCart error", e);
  }
}

function parseCookies(req) {
  const header = req.headers && req.headers.cookie;
  if (!header) return {};
  return header.split(';').map(c => c.trim()).reduce((acc, cur) => {
    const parts = cur.split('=');
    acc[parts[0]] = parts.slice(1).join('=');
    return acc;
  }, {});
}

function getOrCreateCartId(req, res) {
  const cookies = parseCookies(req);
  let id = cookies.cartId;
  if (!id) {
    id = String(Date.now()) + '-' + Math.floor(Math.random() * 100000);
    // set cookie (session cookie)
    res.setHeader('Set-Cookie', `cartId=${id}; Path=/; HttpOnly`);
    if (!carts[id]) carts[id] = [];
  } else {
    if (!carts[id]) carts[id] = [];
  }
  return id;
}

app.get("/api/products", (req, res) => {
  fs.readFile(PRODUCTS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Could not read products" });
    try {
      const products = JSON.parse(data);
      res.json(products);
    } catch (e) {
      res.status(500).json({ error: "Invalid products file" });
    }
  });
});

app.get("/api/cart", (req, res) => {
  const cid = getOrCreateCartId(req, res);
  res.json(carts[cid] || []);
});

app.post("/api/cart", (req, res) => {
  const cid = getOrCreateCartId(req, res);
  const { productId, qty } = req.body;
  if (!productId) return res.status(400).json({ error: "productId required" });
  const pid = Number(productId);
  const quantity = parseInt(qty, 10) || 1;
  const cart = carts[cid] || [];
  const existing = cart.find((c) => Number(c.productId) === pid);
  if (existing) {
    existing.qty = Number(existing.qty || 0) + quantity;
  } else {
    cart.push({ productId: pid, qty: quantity });
  }
  carts[cid] = cart;
  persistCart();
  res.json({ success: true, cart });
});

app.put("/api/cart", (req, res) => {
  const cid = getOrCreateCartId(req, res);
  const { productId, qty } = req.body;
  if (!productId) return res.status(400).json({ error: "productId required" });
  const pid = Number(productId);
  const cart = carts[cid] || [];
  const existing = cart.find((c) => Number(c.productId) === pid);
  if (!existing) return res.status(404).json({ error: "not in cart" });
  existing.qty = parseInt(qty, 10) || existing.qty;
  carts[cid] = cart;
  persistCart();
  res.json({ success: true, cart });
});

app.delete("/api/cart/:productId", (req, res) => {
  const cid = getOrCreateCartId(req, res);
  const id = Number(req.params.productId);
  const cart = (carts[cid] || []).filter((c) => Number(c.productId) !== id);
  carts[cid] = cart;
  persistCart();
  res.json({ success: true, cart });
});

app.post("/api/cart/clear", (req, res) => {
  const cid = getOrCreateCartId(req, res);
  carts[cid] = [];
  persistCart();
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
