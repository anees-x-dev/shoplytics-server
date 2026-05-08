const express = require('express');
const router  = express.Router();

// GET /api/analytics/traffic?period=W
router.get('/traffic', (req, res) => {
  const { period = 'W' } = req.query;
  const map = {
    D: { labels:['6am','9am','12pm','3pm','6pm','9pm'],
         visitors:[820,2400,3800,3200,2900,1800], conversions:[33,96,152,128,116,72] },
    W: { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
         visitors:[24000,28000,22000,34000,29000,38000,41000],
         conversions:[960,1120,880,1360,1160,1520,1640] },
    M: { labels:['Jan','Feb','Mar','Apr','May','Jun','Jul'],
         visitors:[84000,98000,88000,124000,108000,142000,138000],
         conversions:[3360,3920,3520,4960,4320,5680,5520] },
  };
  res.json(map[period] || map.W);
});

// GET /api/analytics/devices
router.get('/devices', (_req, res) => {
  res.json({ labels:['Mobile','Desktop','Tablet'], data:[58,34,8] });
});

// GET /api/analytics/sources
router.get('/sources', (_req, res) => {
  res.json({ labels:['Organic','Paid Ads','Social','Email','Direct'], data:[42,28,18,8,4] });
});

// GET /api/analytics/summary
router.get('/summary', (_req, res) => {
  res.json({
    avgMonthlyRevenue: 142000,
    avgLoadTime: 68,
    returnRate: 34.2,
    bounceRate: 28.4,
    sessionDuration: '3m 42s',
    pageViews: 284000,
  });
});

module.exports = router;
