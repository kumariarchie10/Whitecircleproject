# WhiteCircle Group - Tax & Compliance

A full-stack MERN web application for tax, compliance, document filing, reminders, role dashboards, chat, analytics, and mock payments.

## Tech Stack

- Frontend: React, React Router, Axios, Recharts, Socket.io Client, Vite
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Multer, Socket.io
- Roles: Client, Admin, Accountant

## Quick Start

1. Copy the backend environment file:

```bash
cp backend/.env.example backend/.env
```

2. Install dependencies:

```bash
npm run install:all
```

3. Seed demo data:

```bash
npm run seed
```

4. Run the app:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## Demo Users

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@whitecircle.group | password123 |
| Accountant | accountant@whitecircle.group | password123 |
| Client | client@whitecircle.group | password123 |

## Main Capabilities

- JWT auth with role-based access control
- Client dashboard with filing status, due dates, uploads, activity, chat, and invoices
- Admin dashboard for users, documents, task assignment, filing status, acknowledgements, and analytics
- Accountant dashboard for assigned filings and client support
- Document upload with month, category, notes, and multiple file support
- Filing history and downloadable proofs
- Mock reminder engine for GST, ITR, and TDS
- Socket.io real-time chat
- Mock Razorpay-style invoice payment flow

