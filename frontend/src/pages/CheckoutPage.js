import React, { useEffect, useState } from "react";
import { fetchCart, checkout } from "../services/api";
import ReceiptModal from "../components/ReceiptModal";
import "./CheckoutPage.css"; // 👈 Add this line

export default function CheckoutPage() {
  const [cartInfo, setCartInfo] = useState({ cart: [], total: 0 });
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await fetchCart();
      setCartInfo(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleCheckout() {
    if (!form.name || !form.email)
      return alert("Please enter name and email!");

    const items = cartInfo.cart.map(ci => ({
      product: ci.product,
      qty: ci.qty,
    }));

    const res = await checkout(items, form.name, form.email);

    if (res.success) {
      setReceipt(res.receipt);
    } else {
      alert("Checkout failed");
    }
  }

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">🧾 Checkout</h2>

      {cartInfo.cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty 😕</p>
      ) : (
        <div className="checkout-box">
          <div className="order-summary">
            <h3>Order Summary</h3>
            {cartInfo.cart.map(ci => (
              <div key={ci.id} className="summary-item">
                <span>{ci.product.name}</span>
                <span>× {ci.qty}</span>
                <span>₹{ci.lineTotal.toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-total">
              <strong>Total</strong>
              <strong>₹{cartInfo.total.toFixed(2)}</strong>
            </div>
          </div>

          <div className="checkout-form">
            <h3>Enter Your Details</h3>
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <button className="checkout-btn" onClick={handleCheckout}>
              ✅ Submit & Confirm Order
            </button>
          </div>
        </div>
      )}

      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
    </div>
  );
}
