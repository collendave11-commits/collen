const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

// REGISTER
router.post('/register', async (req, res) => {
  const db = req.db;
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const hashed = await bcrypt.hash(password, 10);

  db.run(
    `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`,
    [name, email, hashed],
    function (err) {
      if (err) {
        return res.status(400).json({ error: 'Email already exists' });
      }
      res.json({ message: 'User registered', userId: this.lastID });
    }
  );
});

// LOGIN
router.post('/login', (req, res) => {
  const db = req.db;
  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email = ?`,
    [email],
    async (err, user) => {
      if (err || !user) {
        return res.status(400).json({ error: 'User not found' });
      }

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(400).json({ error: 'Invalid password' });
      }

      res.json({ message: 'Login success', user });
    }
  );
});

// ✅ THIS LINE IS CRITICAL
module.exports = router;