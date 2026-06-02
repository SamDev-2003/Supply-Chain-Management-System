# SCMS - Supply Chain Management System

## Setup

### 1. Database (MySQL)
Import `SCMS.sql` in phpMyAdmin or run:
```
mysql -u root -p < SCMS.sql
```

### 2. Backend
```
cd backend-project
npm install
npm start
```
Runs on http://localhost:5000

Edit `config/db.js` to set your MySQL password.

### 3. Frontend
```
cd frontend-project
npm install
npm start
```
Runs on http://localhost:3000

### Login
- username: `admin`
- password: `admin123`

## Features
- Supplier / Shipment / Delivery forms (Insert)
- Update + Delete on Shipment and Delivery
- Daily / Weekly / Monthly Reports
- Responsive Tailwind CSS UI
- Login + Logout
