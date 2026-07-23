import React, { useContext } from 'react';
import ThemeContext from './ThemeContext';

function EmployeeCard({ employee }) {
  const theme = useContext(ThemeContext);

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '8px' }}>
      <h3>{employee.name}</h3>
      <p>{employee.designation}</p>
      <button className={theme}>{theme === 'light' ? 'Light Button' : 'Dark Button'}</button>
    </div>
  );
}

export default EmployeeCard;
