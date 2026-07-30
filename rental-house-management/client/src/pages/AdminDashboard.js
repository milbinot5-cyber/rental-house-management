import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const token = localStorage.getItem('rentalToken');

  useEffect(() => {
    if (!token) return;
    axios.get('http://localhost:4000/api/admin/summary', { headers: { Authorization: `Bearer ${token}` } }).then((res) => setSummary(res.data));
  }, [token]);

  return (
    <div className="page-card">
      <h1>Admin Dashboard</h1>
      <p>Monthly Income: ₱{summary?.income || 0}</p>
      <Link className="button" to="/admin/settings">Settings</Link>
      <h2>Tenants</h2>
      <div className="card-grid">
        {summary?.tenants?.map((tenant) => (
          <div key={tenant.id} className="room-card">
            <div className="room-card-body">
              <h3>{tenant.name}</h3>
              <p>{tenant.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;