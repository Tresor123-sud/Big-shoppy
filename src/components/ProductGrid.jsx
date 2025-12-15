import React from "react";
import ProductCard from "./ProductCard";
import products from "../data/products";
import "./products.css";

export default function ProductGrid() {
  return (
    <div className="product-grid-container">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
