import React from "react";

function formatPrice(price, currency = "XAF") {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  } catch (e) {
    return `${price.toLocaleString()} ${currency}`;
  }
}

export default function ProductCard({ product }) {
  return (
    <article className="product-card" tabIndex={0}>
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          onError={(e) => (e.currentTarget.src = "/images/placeholder.jpg")}
        />
      </div>
      <div className="product-body">
        <h3 className="product-title">{product.name}</h3>
        <div className="product-price">
          {formatPrice(product.price, product.currency)}
        </div>
        <ul className="product-specs">
          {(product.characteristics || []).slice(0, 5).map((c, i) => (
            <li key={i} className="spec-item">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
