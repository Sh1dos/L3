import React from 'react';
import './menu.css';

const Menu = ({ onLabSelect, currentLab }) => {
  const labs = [
    { id: 1, title: 'Lab 1: Hello World & Components' },
    { id: 2, title: 'Lab 2: Page Layout' },
  ];

  return (
    <nav className="menu">
      <h3>Laboratory Works</h3>
      <ul>
        {labs.map(lab => (
          <li 
            key={lab.id}
            className={currentLab === lab.id ? 'active' : ''}
            onClick={() => onLabSelect(lab.id)}
          >
            {lab.title}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;