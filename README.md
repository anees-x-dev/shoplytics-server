# Shoplytics — Server (Backend)

Node.js + Express REST API for Shoplytics E-Commerce Analytics Dashboard.

---

## 📁 Folder Structure

```
server/
├── index.js              ← Main entry point
├── package.json
├── .env                  ← Environment variables
├── .env.example
├── data/
│   └── store.js          ← Mock in-memory data (replace with DB later)
└── routes/
    ├── dashboard.js      ← GET metrics, charts, recent-orders
    ├── orders.js         ← Full CRUD for orders
    ├── products.js       ← Full CRUD for products
    ├── customers.js      ← Full CRUD + chart data
    └── analytics.js      ← Traffic, devices, sources, summary
```

---

## 📦 Packages Install karen

```bash
npm install
```

### Dependencies (auto install honge):
| Package              | Purpose                          |
|----------------------|----------------------------------|
| express              | Web framework                    |
| cors                 | Cross-Origin Resource Sharing    |
| dotenv               | Environment variables (.env)     |
| helmet               | Security headers                 |
| morgan               | HTTP request logger              |
| express-rate-limit   | API rate limiting                |
| uuid                 | Generate unique IDs              |

### DevDependencies:
| Package   | Purpose                     |
|-----------|-----------------------------|
| nodemon   | Auto-restart on file change |

---

## 🚀 Run karne ka tarika

### Development mode (auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

Server runs at: **http://localhost:5000**

---

## 🌐 API Endpoints

### Health Check
```
GET  /api/health
```

### Dashboard
```
GET  /api/dashboard/metrics
GET  /api/dashboard/recent-orders
GET  /api/dashboard/revenue-chart?period=W   (D/W/M)
GET  /api/dashboard/order-status
GET  /api/dashboard/categories
```

### Orders
```
GET    /api/orders              ?status=&search=
GET    /api/orders/:id
POST   /api/orders              { customer, amount, items, payment }
PATCH  /api/orders/:id          { status, ... }
DELETE /api/orders/:id
```

### Products
```
GET    /api/products            ?category=&status=&search=
GET    /api/products/:id
POST   /api/products            { name, category, price, stock, sku, emoji }
PATCH  /api/products/:id
DELETE /api/products/:id
```

### Customers
```
GET    /api/customers           ?status=&search=
GET    /api/customers/growth
GET    /api/customers/segments
GET    /api/customers/:id
POST   /api/customers           { name, email }
PATCH  /api/customers/:id
DELETE /api/customers/:id
```

### Analytics
```
GET  /api/analytics/traffic?period=W   (D/W/M)
GET  /api/analytics/devices
GET  /api/analytics/sources
GET  /api/analytics/summary
```

---

## ⚙️ Environment Variables (.env)

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

---

## 💡 Database Add karna (Optional)

Abhi `data/store.js` mein in-memory mock data hai.
Real database ke liye:

**MongoDB (Mongoose):**
```bash
npm install mongoose
```

**PostgreSQL (Prisma):**
```bash
npm install prisma @prisma/client
```

Phir `routes/*.js` mein mock data ki jagah DB queries likh dein.
