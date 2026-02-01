# 🚀 Startup Benefits Platform

A full-stack web application where users can explore startup deals, claim benefits, and view their claimed deals on a personalized dashboard.

This project is built with a **Next.js frontend** and a **Node.js + Express backend**, using **MongoDB** for data storage and **JWT authentication**.

---

## 📌 Features

### 👤 User Features
- User registration & login (JWT based authentication)
- View all available startup deals
- View detailed deal information
- Claim unlocked deals
- View claimed deals on dashboard
- Protected routes using JWT
- Verification-based locked deals





## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv

---

## 📁 Project Structure
startup-project1/
│
├── frontend/
│ ├── app/
│ ├── components/
│ ├── public/
│ ├── package.json
│ └── ...
│
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── config/
│ ├── server.js
│ ├── package.json
│ └── .env
│
├── .gitignore
└── README.md



How to Run the Project Locally
1- Clone the Repository
git clone https://github.com/your-username/startup-benefits-platform.git
cd startup-project1

2- Backend Setup
cd backend
npm install
npm start


Backend will run on:

http://localhost:5000

3- Frontend Setup

Open a new terminal:

cd frontend
npm install
npm run dev


Frontend will run on:

http://localhost:3000

 Authentication Flow

User logs in → JWT token generated

Token stored in frontend (localStorage)

Token sent via Authorization: Bearer <token>

Backend verifies token using middleware

Protected APIs accessed securely

 API Endpoints (Sample)
Auth

POST /api/auth/register

POST /api/auth/login

Deals

GET /api/deals

GET /api/deals/:id

Claims

POST /api/claims (Protected)

GET /api/claims/my (Protected)

 Common Issues & Fixes
 401 Unauthorized

 Ensure JWT token is valid
 Check token expiry
 Confirm JWT_SECRET matches

Claims not showing

 User must be logged in
 Token must be sent in headers
 Claims API must be protected

