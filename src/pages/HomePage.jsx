import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Welcome to Petal Co</h1>
      <p>Your one-stop shop for beautiful flowers and plants.</p>
      <Link to="/shop">Start Shopping</Link>
    </div>
  );
};

export default HomePage;