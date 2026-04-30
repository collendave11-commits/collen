import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TrackPage = () => {
  const [orderNum, setOrderNum] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate tracking
    navigate('/delivered');
  };

  return (
    <div className="track-page">
      <h1>Track Your Order</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Order Number"
          value={orderNum}
          onChange={(e) => setOrderNum(e.target.value)}
          required
        />
        <button type="submit">Track</button>
      </form>
    </div>
  );
};

export default TrackPage;