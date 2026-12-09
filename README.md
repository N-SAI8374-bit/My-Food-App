# 🍔 FlavorFleet - Full-Stack Gourmet Food Delivery App

A modern full-stack food ordering and delivery web application with a **Vite + React** frontend and a **Node.js + Express.js** backend organized into separate `frontend/` and `backend/` folders.

---

## 📁 Project Structure

```
Project 1/
├── frontend/                  # Vite (vite@latest) + React + React Router
│   ├── public/
│   ├── src/
│   │   ├── components/        # UI components, drawers, and modals
│   │   ├── context/           # FoodContext global state management
│   │   ├── data/              # Fallback food catalog & coupon definitions
│   │   ├── pages/             # HomePage.jsx and LoginPage.jsx
│   │   ├── App.jsx            # React Router setup (/ and /login)
│   │   ├── index.css          # Master responsive CSS & theme styles
│   │   └── main.jsx           # Vite React entry point
│   ├── index.html
│   ├── jsconfig.json
│   ├── package.json
│   └── vite.config.js         # @ alias & /api proxy to Express backend
├── backend/                   # Node.js + Express.js REST API
│   ├── config/
│   │   └── database.js        # MySQL connection pool (mysql2/promise)
│   ├── controllers/           # Route business logic
│   │   ├── authController.js
│   │   ├── categoryController.js
│   │   ├── couponController.js
│   │   ├── foodController.js
│   │   └── orderController.js
│   ├── data/
│   │   └── foodData.js        # Menu dataset, categories, coupons
│   ├── middleware/
│   │   └── errorHandler.js    # 404 & centralized error middleware
│   ├── routes/                # Express routers (/api/*)
│   │   ├── authRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── couponRoutes.js
│   │   ├── foodRoutes.js
│   │   ├── orderRoutes.js
│   │   └── index.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js              # Express server entry point
└── package.json               # Root scripts to run frontend & backend together
```

---

## 🚀 Quick Start Guide

### 1. Install Dependencies (if needed)
```bash
npm run install:all
```

### 2. Start Both Frontend & Backend
```bash
npm run dev
```
- **Frontend (Vite + React)**: [http://localhost:5173](http://localhost:5173)
- **Backend (Express.js API)**: [http://localhost:5000](http://localhost:5000) (proxied automatically via `/api` from Vite)

### 3. Run Separately
```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

### 4. Build Frontend for Production
```bash
npm run build
```

---

## 🔌 Backend API Endpoints

- `GET /api/health` — API health check
- `POST /api/auth` — Sign in, sign up, forgot password, and demo login
- `GET /api/categories` — Food categories with dynamic item counts
- `GET /api/foods` — Food catalog (`category`, `diet`, `search`, `sort` query params)
- `POST /api/coupons` — Validate coupon codes (`FEAST20`, `TASTY50`, `WELCOME10`, `FREESHIP`)
- `GET /api/orders` & `GET /api/orders/:id` — Fetch order history or single order
- `POST /api/orders` — Submit a new order
