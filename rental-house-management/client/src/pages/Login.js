import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('tenant');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:4000/api/auth/login', { email, password });
      const token = res.data.token;
      localStorage.setItem('rentalToken', token);
      localStorage.setItem('rentalRole', role);
      if (role === 'admin') navigate('/admin');
      else navigate('/tenant');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="page-card">
      <h1>{role === 'admin' ? 'Admin Login' : 'Tenant Login'}</h1>
      <form onSubmit={handleSubmit} className="form-row">
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)} className="select-field">
            <option value="tenant">Tenant</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <label>
          Email
          <input className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button className="button" type="submit">Log In</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default Login;