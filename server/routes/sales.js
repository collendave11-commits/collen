const express = require('express');
const router = express.Router();

// CHECKOUT
router.post('/checkout', (req, res) => {
  const db = req.db;
  const { customer_id, cart } = req.body;

  if (!cart || cart.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  try {
    const total = cart.reduce((sum, item) => {
      return sum + item.unit_price * item.qty;
    }, 0);

    // 1. INSERT SALE
    const saleStmt = db.prepare(`
      INSERT INTO sales (customer_id, sale_date, total_amount)
      VALUES (?, datetime('now'), ?)
    `);

    const saleResult = saleStmt.run(customer_id, total);
    const saleId = saleResult.lastInsertRowid;

    // 2. INSERT SALE ITEMS + UPDATE STOCK
    const itemStmt = db.prepare(`
      INSERT INTO sale_items (sale_id, product_id, quantity, unit_price)
      VALUES (?, ?, ?, ?)
    `);

    const stockStmt = db.prepare(`
      UPDATE products
      SET stock_qty = stock_qty - ?
      WHERE product_id = ?
    `);

    const movementStmt = db.prepare(`
      INSERT INTO stock_movements (product_id, change_qty, type, date)
      VALUES (?, ?, 'OUT', datetime('now'))
    `);

    cart.forEach(item => {
      itemStmt.run(saleId, item.product_id, item.qty, item.unit_price);
      stockStmt.run(item.qty, item.product_id);
      movementStmt.run(item.product_id, -item.qty);
    });

    res.json({ message: 'Checkout successful', sale_id: saleId });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Checkout failed' });
  }
});

module.exports = router;