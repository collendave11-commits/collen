const router = require('express').Router();

// GET all
router.get('/', (req, res) => {
  req.db.all('SELECT * FROM customers', [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// CREATE
router.post('/', (req, res) => {
  const { name, email } = req.body;

  req.db.run(
    'INSERT INTO customers (name, email) VALUES (?, ?)',
    [name, email],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

module.exports = router;