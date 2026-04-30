// products.js
const router = require('express').Router();

router.get('/', (req, res) => {
  req.db.all('SELECT * FROM products', [], (e, r) => res.json(r));
});

router.post('/', (req, res) => {
  const { name, price, stock } = req.body;
  req.db.run(
    'INSERT INTO products (name, price, stock) VALUES (?, ?, ?)',
    [name, price, stock],
    function () {
      res.json({ id: this.lastID });
    }
  );
});

module.exports = router;