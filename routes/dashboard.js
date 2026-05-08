const express = require('express');
const router  = express.Router();
const { orders, products, customers } = require('../data/store');

// GET /api/dashboard/metrics
router.get('/metrics', (_req, res) => {
  const revenue    = orders.reduce((s, o) => s + o.amount, 0);
  const totalOrders = orders.length;
  const totalCustomers = customers.length;
  res.json({
    revenue:    { value: revenue.toFixed(2), trend: +18.2 },
    orders:     { value: totalOrders,        trend: +12.5 },
    customers:  { value: totalCustomers,     trend: +8.1  },
    conversion: { value: 4.2,               trend: -0.3  },
  });
});

// GET /api/dashboard/recent-orders
router.get('/recent-orders', (_req, res) => {
  res.json(orders.slice(0, 5));
});

// GET /api/dashboard/revenue-chart?period=W
router.get('/revenue-chart', (req, res) => {
  const { period = 'W' } = req.query;
  const map = {
    D: { labels:['8am','10am','12pm','2pm','4pm','6pm','8pm'],
         revenue:[1200,2400,1800,3200,2600,4100,2800],
         ordersCount:[6,12,9,16,13,21,14] },
    W: { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
         revenue:[8200,11400,9800,14200,12800,16900,13400],
         ordersCount:[42,58,50,72,65,88,69] },
    M: { labels:['Jan','Feb','Mar','Apr','May','Jun','Jul'],
         revenue:[98000,112000,95000,134000,118000,152000,141000],
         ordersCount:[480,540,460,640,580,720,690] },
  };
  res.json(map[period] || map.W);
});

// GET /api/dashboard/order-status
router.get('/order-status', (_req, res) => {
  const counts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});
  res.json({
    labels: ['Delivered','Processing','Pending','Cancelled'],
    data:   [counts.delivered||0, counts.processing||0, counts.pending||0, counts.cancelled||0],
  });
});

// GET /api/dashboard/categories
router.get('/categories', (_req, res) => {
  res.json({
    labels: ['Electronics','Fashion','Home','Sports','Accessories'],
    data:   [45200,31800,18400,12600,9800],
  });
});

module.exports = router;
