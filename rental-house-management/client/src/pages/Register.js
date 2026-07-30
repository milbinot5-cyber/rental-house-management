import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/api/auth/register', { name, email, password });
      setSuccess('Registered successfully. Please log in.');
      setError('');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
      setSuccess('');
    }
  };

  return (
    <div className="page-card">
      <h1>Tenant Registration</h1>
      <form onSubmit={handleSubmit} className="form-row">
        <label>
          Name
          <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button className="button" type="submit">Register</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}
    </div>
  );
}

export default Register;