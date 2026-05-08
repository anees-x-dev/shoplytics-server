const express = require('express');
const router  = express.Router();
const { products } = require('../data/store');

let store = [...products];

const autoStatus = (stock) => {
  if (stock === 0) return 'out_of_stock';
  if (stock < 5)  return 'low_stock';
  return 'active';
};

// GET /api/products?category=&status=&search=
router.get('/', (req, res) => {
  const { category, status, search } = req.query;
  let result = [...store];
  if (category) result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
  if (status)   result = result.filter(p => p.status === status);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
  }
  res.json({ products: result, total: result.length });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const p = store.find(p => p.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  res.json(p);
});

// POST /api/products
router.post('/', (req, res) => {
  const { name, category = 'General', price, stock = 0, sku, emoji = '📦' } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'name and price are required' });
  const newProduct = {
    id: `PRD-${String(store.length + 1).padStart(3,'0')}`,
    emoji, name, category,
    price: parseFloat(price),
    stock: parseInt(stock),
    sku: sku || `GEN-${Date.now()}`,
    status: autoStatus(parseInt(stock)),
    sales: 0,
  };
  store.push(newProduct);
  res.status(201).json(newProduct);
});

// PATCH /api/products/:id
router.patch('/:id', (req, res) => {
  const idx = store.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  store[idx] = { ...store[idx], ...req.body };
  if (req.body.stock !== undefined) store[idx].status = autoStatus(store[idx].stock);
  res.json(store[idx]);
});

// DELETE /api/products/:id
router.delete('/:id', (req, res) => {
  const idx = store.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  store.splice(idx, 1);
  res.json({ message: 'Product deleted successfully' });
});

module.exports = router;
