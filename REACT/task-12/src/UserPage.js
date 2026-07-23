import React from 'react';

function UserPage({ onLogout }) {
  return (
    <div>
      <h2>Welcome back!</h2>
      <p>You are logged in. You can now book your flight tickets.</p>
      <button>Book Ticket</button>
      <button onClick={onLogout} style={{ marginLeft: '10px' }}>Logout</button>
    </div>
  );
}

export default UserPage;
