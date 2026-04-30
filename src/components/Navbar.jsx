import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Assuming we'll create this

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/home">Petal Co</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/track">Track Order</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;