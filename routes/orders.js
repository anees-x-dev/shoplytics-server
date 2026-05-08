const express = require('express');
const router  = express.Router();
const { orders } = require('../data/store');

// mutable copy
let store = [...orders];

// GET /api/orders?status=&search=
router.get('/', (req, res) => {
  const { status, search } = req.query;
  let result = [...store];
  if (status && status !== 'all') result = result.filter(o => o.status === status);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(o => o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q));
  }
  res.json({ orders: result, total: result.length });
});

// GET /api/orders/:id
router.get('/:id', (req, res) => {
  const order = store.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

// POST /api/orders
router.post('/', (req, res) => {
  const { customer, items = 1, amount, payment = 'Credit Card', status = 'pending' } = req.body;
  if (!customer || !amount) return res.status(400).json({ error: 'customer and amount are required' });
  const newOrder = {
    id: `#ORD-${4900 + Math.floor(Math.random() * 100)}`,
    customer, items: Number(items), amount: parseFloat(amount),
    payment, status, date: new Date().toISOString().split('T')[0],
  };
  store.unshift(newOrder);
  res.status(201).json(newOrder);
});

// PATCH /api/orders/:id
router.patch('/:id', (req, res) => {
  const idx = store.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  store[idx] = { ...store[idx], ...req.body };
  res.json(store[idx]);
});

// DELETE /api/orders/:id
router.delete('/:id', (req, res) => {
  const idx = store.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  store.splice(idx, 1);
  res.json({ message: 'Order deleted successfully' });
});

module.exports = router;
