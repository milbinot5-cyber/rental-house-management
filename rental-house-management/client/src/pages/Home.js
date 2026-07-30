import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Home() {
  const [rooms, setRooms] = useState([]);
  const [settings, setSettings] = useState({ visitorFooter: '', visitorBackground: '' });

  useEffect(() => {
    axios.get('http://localhost:4000/api/visitor/rooms').then((res) => setRooms(res.data));
    axios.get('http://localhost:4000/api/visitor/settings').then((res) => setSettings(res.data));
  }, []);

  return (
    <div className="page-card" style={{ backgroundImage: settings.visitorBackground ? `url(${settings.visitorBackground})` : 'none', backgroundSize: 'cover' }}>
      <h1>Available Rooms</h1>
      <div className="card-grid">
        {rooms.map((room) => (
          <div className="room-card" key={room.id}>
            <img src={room.images?.length ? JSON.parse(room.images)[0] : 'https://via.placeholder.com/400x240'} alt={room.name} />
            <div className="room-card-body">
              <h3>{room.name}</h3>
              <p>{room.description}</p>
              <p>Rent: ₱{room.rent}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '24px' }}>
        <button className="button">Inquire</button>
        <Link to="/register">
          <button className="button secondary" style={{ marginLeft: '12px' }}>Register</button>
        </Link>
      </div>
      <p style={{ marginTop: '24px', color: '#475569' }}>{settings.visitorFooter}</p>
    </div>
  );
}

export default Home;