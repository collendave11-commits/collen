import React from 'react';
import { useParams, Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  const { orderNum } = useParams();

  return (
    <div className="order-success-page">
      <h1>Order Placed Successfully!</h1>
      <p>Your order number is: {orderNum}</p>
      <Link to="/track">Track Your Order</Link>
    </div>
  );
};

export default OrderSuccessPage;