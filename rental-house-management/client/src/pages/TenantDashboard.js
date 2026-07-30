import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function TenantDashboard() {
  const [profile, setProfile] = useState(null);
  const [payments, setPayments] = useState([]);
  const token = localStorage.getItem('rentalToken');

  useEffect(() => {
    if (!token) return;
    axios.get('http://localhost:4000/api/tenant/dashboard', { headers: { Authorization: `Bearer ${token}` } }).then((res) => setProfile(res.data));
    axios.get('http://localhost:4000/api/tenant/payments', { headers: { Authorization: `Bearer ${token}` } }).then((res) => setPayments(res.data));
  }, [token]);

  return (
    <div className="page-card">
      <h1>Tenant Dashboard</h1>
      <p>Welcome back, {profile?.tenant?.name}</p>
      <p>{profile?.timestamp && new Date(profile.timestamp).toLocaleString()}</p>
      <div className="form-row">
        <div className="card-grid">
          <div className="room-card">
            <div className="room-card-body">
              <h3>Due Date Info</h3>
              <p>Water Bill: ₱0.00</p>
              <p>Electric Bill: ₱0.00</p>
              <p>House Rent: ₱0.00</p>
              <Link to="/tenant/payments">
                <button className="button">Pay Now</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <h2>Payment History</h2>
      <div>
        {payments.map((payment) => (
          <div key={payment.id} className="room-card" style={{ marginBottom: '12px' }}>
            <div className="room-card-body">
              <p>{payment.paymentType}</p>
              <p>Amount: ₱{payment.amount}</p>
              <p>Status: {payment.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TenantDashboard;