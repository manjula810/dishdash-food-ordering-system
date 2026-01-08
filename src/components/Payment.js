// src/components/Payment.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Payment() {
  const navigate = useNavigate();

  // Get bill from localStorage (in real app: from API or context)
  const billData = JSON.parse(localStorage.getItem('currentBill')) || {
    total: 0,
    items: []
  };

  const handlePayment = (method) => {
    console.log("Payment method:", method);
    alert(`✅ Payment of ₹${billData.total}successful via ${method}!`);
    localStorage.removeItem('currentBill');
    navigate('/'); // Go to home after payment
  };

  return (
    <div className="payment-page">
      <div className="payment-header">
        <h1>Pay Your Bill</h1>
        <p>Table #5 • Order #8429</p>
      </div>

      <div className="bill-summary">
        <div className="bill-row">
          <span>Subtotal</span>
          <span>₹{billData.total - 20}</span>
        </div>
        <div className="bill-row delivery">
          <span>Service Fee</span>
          <span>₹20</span>
        </div>
        <div className="bill-row total">
          <span>Total Amount</span>
          <span>₹{billData.total}</span>
        </div>
      </div>

      <div className="payment-methods">
        <h3>Select Payment Method</h3>
        
        <button 
          className="payment-option" 
          onClick={() => handlePayment('UPI')}
        >
          <i className="fab fa-google-wallet"></i>
          <span>Pay via UPI</span>
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        <button 
          className="payment-option" 
          onClick={() => handlePayment('Credit/Debit Card')}
        >
          <i className="fa-solid fa-credit-card"></i>
          <span>Credit/Debit Card</span>
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        <button 
          className="payment-option" 
          onClick={() => handlePayment('Cash')}
        >
          <i className="fa-solid fa-money-bill-wave"></i>
          <span>Pay by Cash</span>
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>

      <div className="payment-footer">
        <p>Your payment is secure. No card data is stored.</p>
      </div>
    </div>
  );
}