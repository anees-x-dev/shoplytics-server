// ─────────────────────────────────────────────────────────────
// data/store.js  —  In-memory data store (mock database)
// Replace these arrays with real DB calls (MongoDB / PostgreSQL)
// when you're ready to add a database.
// ─────────────────────────────────────────────────────────────

const orders = [
  { id:'#ORD-4821', customer:'Sarah Mitchell', items:3, amount:289.99, payment:'Credit Card',  status:'delivered',  date:'2025-01-15' },
  { id:'#ORD-4820', customer:'John Doe',        items:1, amount:149.00, payment:'PayPal',       status:'processing', date:'2025-01-15' },
  { id:'#ORD-4819', customer:'Emily Chen',      items:2, amount:99.50,  payment:'Bank Transfer',status:'pending',    date:'2025-01-14' },
  { id:'#ORD-4818', customer:'Ali Hassan',      items:5, amount:450.00, payment:'Credit Card',  status:'delivered',  date:'2025-01-14' },
  { id:'#ORD-4817', customer:'Marie Dupont',    items:1, amount:72.00,  payment:'PayPal',       status:'cancelled',  date:'2025-01-13' },
  { id:'#ORD-4816', customer:'Bob Johnson',     items:4, amount:321.00, payment:'Credit Card',  status:'delivered',  date:'2025-01-13' },
  { id:'#ORD-4815', customer:'Zara Ahmed',      items:2, amount:185.00, payment:'PayPal',       status:'processing', date:'2025-01-12' },
  { id:'#ORD-4814', customer:'Tom Wilson',      items:1, amount:64.99,  payment:'Credit Card',  status:'delivered',  date:'2025-01-12' },
  { id:'#ORD-4813', customer:'Fatima Malik',    items:3, amount:210.00, payment:'Bank Transfer',status:'delivered',  date:'2025-01-11' },
  { id:'#ORD-4812', customer:'Carlos Rivera',   items:2, amount:140.00, payment:'Credit Card',  status:'pending',    date:'2025-01-11' },
  { id:'#ORD-4811', customer:'Priya Sharma',    items:1, amount:89.99,  payment:'PayPal',       status:'delivered',  date:'2025-01-10' },
  { id:'#ORD-4810', customer:'Liam O\'Brien',   items:4, amount:376.00, payment:'Credit Card',  status:'processing', date:'2025-01-10' },
];

const products = [
  { id:'PRD-001', emoji:'🎧', name:'Premium Headphones', category:'Electronics', price:149.99, stock:45, sku:'ELEC-001', status:'active',       sales:320 },
  { id:'PRD-002', emoji:'⌚', name:'Smart Watch Pro',    category:'Electronics', price:299.99, stock:12, sku:'ELEC-002', status:'active',       sales:180 },
  { id:'PRD-003', emoji:'💻', name:'Laptop Stand',       category:'Accessories', price:49.99,  stock:88, sku:'ACC-001',  status:'active',       sales:540 },
  { id:'PRD-004', emoji:'📱', name:'Phone Case Ultra',   category:'Accessories', price:24.99,  stock:3,  sku:'ACC-002',  status:'low_stock',    sales:890 },
  { id:'PRD-005', emoji:'🎮', name:'Gaming Controller',  category:'Electronics', price:69.99,  stock:0,  sku:'ELEC-003', status:'out_of_stock', sales:210 },
  { id:'PRD-006', emoji:'👟', name:'Running Shoes X',    category:'Fashion',     price:119.99, stock:32, sku:'FASH-001', status:'active',       sales:420 },
  { id:'PRD-007', emoji:'🏠', name:'Smart Home Hub',     category:'Home',        price:89.99,  stock:19, sku:'HOME-001', status:'active',       sales:150 },
  { id:'PRD-008', emoji:'🎒', name:'Travel Backpack',    category:'Fashion',     price:79.99,  stock:56, sku:'FASH-002', status:'active',       sales:310 },
];

const customers = [
  { id:'CUST-001', name:'Sarah Mitchell', email:'sarah.m@email.com',  orders:12, spent:1840, joined:'2024-12-01', status:'vip',     color:'#2563eb' },
  { id:'CUST-002', name:'John Doe',       email:'john.doe@email.com', orders:5,  spent:620,  joined:'2024-11-15', status:'regular', color:'#10b981' },
  { id:'CUST-003', name:'Emily Chen',     email:'emily.c@email.com',  orders:8,  spent:950,  joined:'2024-10-20', status:'regular', color:'#8b5cf6' },
  { id:'CUST-004', name:'Ali Hassan',     email:'ali.h@email.com',    orders:3,  spent:420,  joined:'2025-01-05', status:'new',     color:'#f59e0b' },
  { id:'CUST-005', name:'Marie Dupont',   email:'marie.d@email.com',  orders:15, spent:2100, joined:'2024-09-10', status:'vip',     color:'#ef4444' },
  { id:'CUST-006', name:'Bob Johnson',    email:'bob.j@email.com',    orders:7,  spent:890,  joined:'2024-12-18', status:'regular', color:'#06b6d4' },
  { id:'CUST-007', name:'Zara Ahmed',     email:'zara.a@email.com',   orders:2,  spent:240,  joined:'2025-01-10', status:'new',     color:'#ec4899' },
];

module.exports = { orders, products, customers };
