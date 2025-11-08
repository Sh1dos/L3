import React from 'react'
import './Navigation.css'

const Navigation = ({ onLabSelect, currentLab }) => {
  return (
    <nav className="navigation">
      <ul className="nav-links">
        <li 
          className={currentLab === 1 ? 'active' : ''}
          onClick={() => onLabSelect(1)}
        >
          Лаб 2
        </li>
        <li 
          className={currentLab === 2 ? 'active' : ''}
          onClick={() => onLabSelect(2)}
        >
          Лаб 3
        </li>
      </ul>
    </nav>
  )
}

export default Navigation