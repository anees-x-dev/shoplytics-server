const express = require('express');
const router  = express.Router();
const { customers } = require('../data/store');

let store = [...customers];

// GET /api/customers?status=&search=
router.get('/', (req, res) => {
  const { status, search } = req.query;
  let result = [...store];
  if (status) result = result.filter(c => c.status === status);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
  }
  res.json({ customers: result, total: result.length });
});

// GET /api/customers/growth
router.get('/growth', (_req, res) => {
  res.json({
    labels: ['Jul','Aug','Sep','Oct','Nov','Dec','Jan'],
    data:   [820,940,880,1120,980,1340,1180],
  });
});

// GET /api/customers/segments
router.get('/segments', (_req, res) => {
  res.json({
    labels: ['VIP','Regular','New','Inactive'],
    data:   [18,52,24,6],
  });
});

// GET /api/customers/:id
router.get('/:id', (req, res) => {
  const c = store.find(c => c.id === req.params.id);
  if (!c) return res.status(404).json({ error: 'Customer not found' });
  res.json(c);
});

// POST /api/customers
router.post('/', (req, res) => {
  const { name, email, status = 'new', color = '#2563eb' } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name and email are required' });
  const newCustomer = {
    id: `CUST-${String(store.length + 1).padStart(3,'0')}`,
    name, email, color, status, orders: 0, spent: 0,
    joined: new Date().toISOString().split('T')[0],
  };
  store.push(newCustomer);
  res.status(201).json(newCustomer);
});

// PATCH /api/customers/:id
router.patch('/:id', (req, res) => {
  const idx = store.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Customer not found' });
  store[idx] = { ...store[idx], ...req.body };
  res.json(store[idx]);
});

// DELETE /api/customers/:id
router.delete('/:id', (req, res) => {
  const idx = store.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Customer not found' });
  store.splice(idx, 1);
  res.json({ message: 'Customer deleted successfully' });
});

module.exports = router;
