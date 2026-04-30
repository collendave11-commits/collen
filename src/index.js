import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // optional (if you have it)
import App from './App';
import { CartProvider } from './store/CartContext'; // ✅ correct path

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);