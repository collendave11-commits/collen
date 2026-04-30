const express = require('express');
const router = express.Router();

// GET all
router.get('/', (req, res) => {
  res.json({ message: 'Get all ITEMS' });
});

// GET by ID
router.get('/:id', (req, res) => {
  res.json({ message: `Get ITEM ${req.params.id}` });
});

// CREATE
router.post('/', (req, res) => {
  res.json({ message: 'Create ITEM', data: req.body });
});

// UPDATE
router.put('/:id', (req, res) => {
  res.json({ message: `Update ITEM ${req.params.id}`, data: req.body });
});

// DELETE
router.delete('/:id', (req, res) => {
  res.json({ message: `Delete ITEM ${req.params.id}` });
});

module.exports = router;