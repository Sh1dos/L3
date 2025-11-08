import React from 'react'
import './header.css'
import Navigation from './Navigation'

const Header = ({ onLabSelect, currentLab }) => {
  return (
    <header className="header">
      <div className="nav-brand">Web Development Labs</div>
      <Navigation onLabSelect={onLabSelect} currentLab={currentLab}/>
    </header>
  )
}

export default Header