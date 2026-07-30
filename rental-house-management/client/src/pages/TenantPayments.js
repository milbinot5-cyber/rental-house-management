import React, { useState } from 'react';
import axios from 'axios';

function TenantPayments() {
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [paymentType, setPaymentType] = useState('gcash');
  const [receiptUrl, setReceiptUrl] = useState('');
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('rentalToken');

  const submitPayment = async (e) => {
    e.preventDefault();
    await axios.post(
      'http://localhost:4000/api/tenant/payments',
      { amount, paymentType, reference, receiptUrl },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setMessage('Payment request sent.');
  };

  return (
    <div className="page-card">
      <h1>Make a Payment</h1>
      <form className="form-row" onSubmit={submitPayment}>
        <label>
          Amount
          <input className="input-field" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>
          Payment Type
          <select className="select-field" value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
            <option value="gcash">GCash</option>
            <option value="paymaya">PayMaya</option>
            <option value="bank_transfer">Bank Transfer</option>
          </select>
        </label>
        <label>
          Reference Number
          <input className="input-field" value={reference} onChange={(e) => setReference(e.target.value)} />
        </label>
        <label>
          Receipt URL
          <input className="input-field" value={receiptUrl} onChange={(e) => setReceiptUrl(e.target.value)} />
        </label>
        <button className="button" type="submit">Submit Payment</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default TenantPayments;