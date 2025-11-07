import React from 'react';

export default function ProductCard({ product, onAdd }) {
  const imgSrc = product.image || `/images/${(product.name || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`;

  return (
    <div className="product-card" tabIndex="0">
      <div className="card-media">
        <img src={imgSrc} alt={product.name} loading="lazy" />
      </div>

      <div className="card-body">
        <h3 className="product-title">{product.name}</h3>
        {product.description && (
          <p className="product-desc">{product.description}</p>
        )}

        <div className="card-bottom">
          <p className="price">₹{product.price.toFixed(2)}</p>
          <button onClick={() => onAdd(product)} className="btn">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
