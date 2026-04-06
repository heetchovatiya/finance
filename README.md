# Finance Data Processing and Access Control Backend

A robust, enterprise-grade backend system designed for financial data management with granular Role-Based Access Control (RBAC). Built with **Node.js**, **Express**, and **MongoDB**, this project serves as a comprehensive solution for managing financial records, user roles, and real-time dashboard analytics.

---

## 🎯 Project Objective

This project implements a secure and scalable finance dashboard backend. It focuses on:
- **Data Integrity**: Precise handling of financial transactions.
- **Security**: Strict enforcement of role-based permissions.
- **Performance**: Optimized MongoDB aggregations for dashboard insights.
- **Clarity**: Maintainable architecture with clean separation of concerns.

## 🚀 Key Features

### 1. User & Role Management
- **Granular RBAC**: Three distinct roles implemented:
  - `Admin`: Full management access (Users & Records).
  - `Analyst`: View records and access advanced dashboard insights.
  - `Viewer`: Read-only access to dashboard summaries.
- **Account Status**: Support for `active` and `inactive` user states to instantly revoke access.

### 2. Financial Records System
- **Full CRUD**: Comprehensive management of income and expenses.
- **Advanced Filtering**: Filter by date range, category, and transaction type.
- **Data Persistence**: Soft-delete functionality ensures data auditability while keeping the UI clean.

### 3. Dashboard Analytics (Aggregations)
Specialized endpoints for high-performance data retrieval:
- **Financial Summary**: Net balance, total income, and total expenses.
- **Category Breakdown**: Distribution of spending across different categories.
- **Trend Analysis**: Monthly income/expense trends using MongoDB aggregation pipelines.
- **Recent Activity**: Quickly fetch the latest transactions.

### 4. Enterprise-Grade Security & Validation
- **JWT Authentication**: Secure stateless sessions with token-based auth.
- **Input Validation**: Strict schema enforcement using **Zod**.
- **Security Headers**: Protected by **Helmet** and **CORS** configurations.
- **Rate Limiting**: Built-in protection against brute-force and DoS attacks.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | Node.js (v18+) |
| **Framework** | Express.js |
| **Database** | MongoDB with Mongoose ODM |
| **Validation** | Zod |
| **Security** | JWT, bcryptjs, Helmet, Express-Rate-Limit |
| **Logging** | Morgan |

---

## 📂 Project Structure

```text
├── src/
│   ├── config/             # Database & environment configurations
│   ├── controllers/        # Request handlers (logic orchestration)
│   ├── middleware/         # Auth, RBAC, Validation & Error handlers
│   ├── models/             # Mongoose schemas (Data Models)
│   ├── routes/             # API route definitions
│   ├── schemas/            # Zod validation schemas
│   ├── services/           # Business logic & Database interactions
│   ├── utils/              # Helpers (AppError, Response formatters)
│   └── app.js              # Express application setup
├── seed.js                 # Initial database seeder
├── .env.example            # Environment template
└── server.js               # Entry point
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (Local instance or Atlas Cluster)

### 1. Clone & Install
```bash
git clone <repo-url>
cd finance-dashboard-api
npm install
```

### 2. Configure Environment
Create a `.env` file based on the example:
```bash
cp .env.example .env
```
Update your `MONGODB_URI` and `JWT_SECRET` in the `.env` file.

### 3. Seed Data (Optional but Recommended)
Populate the database with sample users (including an admin) and financial records:
```bash
npm run seed
```

### 4. Start Development Server
```bash
npm run dev
```
The API will be live at `http://localhost:5000`.

---

## 🚦 API Documentation

### Authentication
| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user (Default: Viewer) |
| POST | `/api/auth/login` | Authenticate and receive a JWT |
| GET | `/api/auth/me` | Get current user details |

### Records (RBAC Applied)
| Method | Route | Allowed Roles |
|---|---|---|
| GET | `/api/records` | Admin, Analyst, Viewer |
| POST | `/api/records` | Admin |
| GET | `/api/records/:id` | Admin, Analyst, Viewer |
| PUT | `/api/records/:id` | Admin |
| DELETE | `/api/records/:id` | Admin (Soft Delete) |

### Dashboard
| Method | Route | Description |
|---|---|---|
| GET | `/api/dashboard/summary` | Totals and net balance |
| GET | `/api/dashboard/category-breakdown` | Totals grouped by category |
| GET | `/api/dashboard/trends` | Monthly volume trends |
| GET | `/api/dashboard/recent-activity` | Latest N entries |

---

## ✅ Implementation Checklist (Assignment Compliance)

- [x] **User/Role Management**: Fully implemented with `Admin`, `Analyst`, and `Viewer`.
- [x] **Financial Records**: Managed via service layer with filtering and pagination.
- [x] **Dashboard APIs**: High-level summaries and trend analytics included.
- [x] **Access Control**: Dynamic RBAC middleware enforcing permissions.
- [x] **Validation**: Schema-level validation for all incoming requests.
- [x] **Data Persistence**: MongoDB persistence with proper indexing.
- [x] **Enhancements**: JWT, Soft Delete, Rate Limiting, and Automated Seeding.

---

## 📜 License

This project is licensed under the ISC License.

