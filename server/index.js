const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// ROOT ROUTE (fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.send('API is running...');
});

// attach DB
app.use((req, res, next) => {
  req.db = db;
  next();
});

// ROUTES
app.use('/api/customers', require('./routes/customers'));
app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/suppliers', require('./routes/suppliers'));
app.use('/api/discounts', require('./routes/discounts'));
app.use('/api/sales', require('./routes/sales'));
app.use('/api/stock-movements', require('./routes/stockMovements'));
app.use('/api/purchase-orders', require('./routes/purchaseOrders'));

app.use('/api/auth', require('./routes/auth')); // ✅ keep ONLY this

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});