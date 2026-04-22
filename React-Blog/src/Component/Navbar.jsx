import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const location = useLocation()

  return (
    <div className="navbar">
      <div className="nav-container">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to="/bollywood" className={location.pathname === '/bollywood' ? 'active' : ''}>Bollywood</Link>
        <Link to="/hollywood" className={location.pathname === '/hollywood' ? 'active' : ''}>Hollywood</Link>
        <Link to="/technology" className={location.pathname === '/technology' ? 'active' : ''}>Technology</Link>
        <Link to="/fitness" className={location.pathname === '/fitness' ? 'active' : ''}>Fitness</Link>
        <Link to="/food" className={location.pathname === '/food' ? 'active' : ''}>Food</Link>
      </div>
    </div>
  )
}

export default Navbar