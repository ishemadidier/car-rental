# Car Rental Management System

Full-stack car rental management system built with **React.js**, **Node.js**, **Express**, and **MongoDB**.

## Features

- Authentication system (login/register with JWT)
- CRUD for Cars, Customers, Rentals, and Payments
- Dashboard with real-time statistics
- Reports and analytics with revenue tracking
- Bill generation and printing
- Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: React.js, React Router, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Auth**: JWT, bcrypt

## Project Structure

```
CAR RENTAL/
├── backend/
│   ├── config/database.js
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Car.js
│   │   ├── Customer.js
│   │   ├── Rental.js
│   │   └── Payment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── cars.js
│   │   ├── customers.js
│   │   ├── rentals.js
│   │   ├── payments.js
│   │   └── reports.js
│   ├── seed.js
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
└── database/
    ├── ERD.md
    └── schema.sql
```

## Quick Start

### Prerequisites

- Node.js
- MongoDB running locally

### 1. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Build Frontend

```bash
cd frontend
npm run build
```

### 3. Seed Database

```bash
cd backend
npm run seed
```

### 4. Start Server (Single port: 5000)

```bash
cd backend
npm start
```

**Access the app**: http://localhost:5000

## Development Mode

Run backend and frontend separately during development:

```bash
# Terminal 1 - Backend (port 5000)
cd backend
npm run dev

# Terminal 2 - Frontend (port 3000, proxies API to 5000)
cd frontend
npm run dev
```

## Default Login

- **Email**: admin@carrental.com
- **Password**: admin123

## ERD

```
User 1 ── Manages ── Cars, Customers, Rentals, Payments
Customer 1 ── N ── Rentals
Car 1 ── N ── Rentals
Rental 1 ── N ── Payments
```
