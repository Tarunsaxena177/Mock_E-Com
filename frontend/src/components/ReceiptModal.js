import React from "react";
import "./ReceiptModal.css"; // 👈 ADD THIS

export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div className="receipt-overlay">
      <div className="receipt-box animate-in">
        <span className="close-btn" onClick={onClose}>✖</span>

        <div className="success-icon">✅</div>

        <h2 className="receipt-title">Order Successful!</h2>
        <p className="receipt-sub">Thank you for your purchase 🎉</p>

        <div className="receipt-details">
          <p><strong>Order ID:</strong> {receipt.id}</p>
          <p><strong>Total Amount:</strong> ₹{receipt.total.toFixed(2)}</p>
          <p><strong>Date:</strong> {new Date(receipt.createdAt).toLocaleString()}</p>
          {receipt.name && <p><strong>Name:</strong> {receipt.name}</p>}
          {receipt.email && <p><strong>Email:</strong> {receipt.email}</p>}
        </div>

        <button className="close-receipt-btn" onClick={onClose}>
          Close Receipt
        </button>
      </div>
    </div>
  );
}
