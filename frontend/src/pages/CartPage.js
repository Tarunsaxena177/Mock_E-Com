import React, { useEffect, useState } from 'react';
import { fetchCart, deleteCartItem, updateCartItem } from '../services/api';
import { Link } from 'react-router-dom';
import "./CartPage.css";

export default function CartPage() {
  const [cartInfo, setCartInfo] = useState({ cart: [], total: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const data = await fetchCart();
    setCartInfo(data);
    setLoading(false);
  }

  async function handleRemove(id) {
    await deleteCartItem(id);
    load();
  }

  async function handleQtyChange(id, qty) {
    if (qty < 1) return;
    await updateCartItem(id, qty);
    load();
  }

  return (
    <div className="cart-page">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {loading ? <div className="cart-loading">Loading...</div> : (
        cartInfo.cart.length === 0 ? (
          <p className="empty">Your cart is empty 😕</p>
        ) : (
          <>
            <div className="cart-list">
              {cartInfo.cart.map(ci => (
                <div key={ci.id} className="cart-item">
                  <img src={ci.product.image} alt={ci.product.name} className="cart-img" />

                  <div className="cart-info">
                    <h3>{ci.product.name}</h3>
                    <p className="cart-desc">{ci.product.description}</p>
                    <p className="cart-price">₹{ci.product.price.toFixed(2)}</p>

                    <div className="qty-box">
                      <label>Qty:</label>
                      <input
                        type="number"
                        value={ci.qty}
                        min="1"
                        onChange={(e) => handleQtyChange(ci.id, parseInt(e.target.value) || 1)}
                      />
                    </div>
                  </div>

                  <div className="cart-actions">
                    <p className="line-total">₹{ci.lineTotal.toFixed(2)}</p>
                    <button className="remove-btn" onClick={() => handleRemove(ci.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <p>Total:</p>
              <h2>₹{cartInfo.total.toFixed(2)}</h2>

              <Link to="/checkout">
                <button className="checkout-btn">Proceed to Checkout →</button>
              </Link>
            </div>
          </>
        )
      )}
    </div>
  );
}
