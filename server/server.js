const express = require('express');
const app = express();

app.use(express.json());

// Routes
app.use('/api/categories', require('./routes/categories'));
app.use('/api/suppliers', require('./routes/suppliers'));
app.use('/api/customers', require('./routes/customers'));
app.use('/api/discounts', require('./routes/discounts'));
app.use('/api/products', require('./routes/products'));
app.use('/api/sales', require('./routes/sales'));
app.use('/api/stock-movements', require('./routes/stockMovements'));
app.use('/api/purchase-orders', require('./routes/purchaseOrders'));

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});