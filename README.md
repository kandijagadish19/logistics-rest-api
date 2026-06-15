# 🌐 Logistics REST API

A production-ready RESTful API suite for supply chain logistics operations. Powers web dashboards and mobile applications with shipment tracking, inventory management, route data, and fleet operations.

## ✨ Features

- 📦 Shipment lifecycle management (create → track → deliver)
- 🏭 Inventory management with stock level tracking
- 🚛 Vehicle/fleet management with live location support
- 📱 Mobile-ready API endpoints with optimised payloads
- 🔐 JWT authentication on all protected routes
- 📊 Reporting endpoints for dashboards
- 🧪 Fully tested with Postman collections

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + SQL (MySQL)
- **Auth:** JWT
- **Testing:** Postman
- **DevOps:** Docker, Jenkins, GitHub

## 📁 Project Structure

```
logistics-rest-api/
├── routes/
│   ├── shipment.js       # Shipment CRUD + status updates
│   ├── inventory.js      # Stock management
│   ├── vehicle.js        # Fleet tracking + location
│   └── reports.js        # Dashboard data endpoints
├── controllers/
├── models/
├── middleware/
│   └── auth.js
├── config/
│   └── db.js
├── Dockerfile
└── server.js
```

## 🚀 Getting Started

```bash
git clone https://github.com/kandijagadish19/logistics-rest-api.git
cd logistics-rest-api
npm install
cp .env.example .env
# Edit .env — add MONGO_URI, JWT_SECRET, PORT
npm run dev
```

## 🔗 API Reference

### Shipments
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/shipments` | List all shipments (paginated) |
| GET | `/api/shipments/:id` | Get shipment details + status |
| POST | `/api/shipments` | Create new shipment |
| PUT | `/api/shipments/:id/status` | Update shipment status |
| DELETE | `/api/shipments/:id` | Cancel shipment |

### Inventory
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/inventory` | List all stock items |
| POST | `/api/inventory` | Add stock item |
| PUT | `/api/inventory/:id` | Update stock levels |

### Vehicles / Fleet
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/vehicles` | List all vehicles |
| GET | `/api/vehicles/:id/location` | Get live location (mobile) |
| PUT | `/api/vehicles/:id/location` | Update vehicle location |

### Reports (Dashboard)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports/summary` | Live counter data for dashboard |
| GET | `/api/reports/shipments` | Shipment analytics |
