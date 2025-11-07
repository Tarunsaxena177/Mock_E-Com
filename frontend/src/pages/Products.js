import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { fetchProducts, addToCart } from "../services/api";
import "./Products.css"; // 👈 we'll create this next

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState("db");

  useEffect(() => {
    load();
  }, [source]);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchProducts(source === "fakestore" ? "fakestore" : undefined);
      setProducts(data.products || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

 async function handleAdd(product) {
  if (!product._id) {
    alert("❗ Product missing _id — make sure products come from MongoDB, not FakeStore.");
    return;
  }
  await addToCart(product._id, 1); // ✅ Always use MongoDB _id
  alert("✅ Added to cart");
}


  return (
    <div className="products-page">
      <div className="toolbar">
        <h2 className="page-title">🛍️ Shop the Collection</h2>
        <div className="filter-box">
          <label htmlFor="source">Source:</label>
          <select
            id="source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          >
            <option value="db">Local DB</option>
            <option value="fakestore">Fake Store API</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loader">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p._id || p.id} product={p} onAdd={handleAdd} />
          ))}
        </div>
      )}
    </div>
  );
}
