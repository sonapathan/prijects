// src/Components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/products" className="nav-link">Products</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className='nav-link'>Contact</Link>
      </div>

      <div className="navbar-right">
        <input type="text" placeholder="Search..." className="search-bar" />
        <span className="nav-name">Sona's Grocery</span>
      </div>
    </nav>
  );
};

export default Navbar;
