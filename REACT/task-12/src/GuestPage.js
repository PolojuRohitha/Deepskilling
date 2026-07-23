import React from 'react';

function GuestPage({ onLogin }) {
  return (
    <div>
      <h2>Available Flights</h2>
      <ul>
        <li>Air India AI-202 - Delhi to Mumbai - Rs.4500</li>
        <li>IndiGo 6E-345 - Bengaluru to Chennai - Rs.2800</li>
        <li>Vistara UK-812 - Hyderabad to Delhi - Rs.5200</li>
      </ul>
      <p>Please login to book a ticket.</p>
      <button onClick={onLogin}>Login</button>
    </div>
  );
}

export default GuestPage;
