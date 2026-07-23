import React from 'react';

const officeList = [
  { name: 'Skyline Business Hub', rent: 45000, address: 'MG Road, Bengaluru', image: 'https://via.placeholder.com/150?text=Office+1' },
  { name: 'Cyber Towers', rent: 75000, address: 'Hitech City, Hyderabad', image: 'https://via.placeholder.com/150?text=Office+2' },
  { name: 'Tech Park One', rent: 58000, address: 'Whitefield, Bengaluru', image: 'https://via.placeholder.com/150?text=Office+3' }
];

function App() {
  // Using a JavaScript expression inside JSX
  const heading = 'Office Space Rentals';

  return (
    <div style={{ textAlign: 'center', margin: '20px' }}>
      {/* Element created using JSX to display heading */}
      <h1>{heading}</h1>

      {/* Attribute usage to display an image */}
      <img src={officeList[0].image} alt={officeList[0].name} />

      <h2>Featured Office</h2>
      <p>Name: {officeList[0].name}</p>
      <p>Address: {officeList[0].address}</p>
      <p style={{ color: officeList[0].rent < 60000 ? 'red' : 'green' }}>
        Rent: Rs.{officeList[0].rent}
      </p>

      <h2>All Available Offices</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {officeList.map((office, index) => (
          <li key={index} style={{ marginBottom: '15px' }}>
            <b>{office.name}</b> - {office.address} -{' '}
            <span style={{ color: office.rent < 60000 ? 'red' : 'green' }}>
              Rs.{office.rent}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
