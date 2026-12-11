# SAMPRAKSHI E-Commerce App

A simple full-stack e-commerce web application built with React, Vite, Tailwind CSS, Express, and MongoDB.

## Project Structure

```
samprakshi_assessment/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        ├── pages/
        └── services/
```

## Features

- User signup and login with JWT authentication
- Role-based access (`user` and `admin`)
- Public product catalog on the home page
- Add to Cart and My Cart page for logged-in users (with quantity controls, item removal, and checkout confirmation)
- Admin Dashboard to view, add, and delete products

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS, Axios, Framer Motion, Lucide Icons
- **Backend:** Node.js, Express, MongoDB, Mongoose, JSON Web Token, bcryptjs

## Setup and Run

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
node server.js
```

Or with nodemon:

```bash
npx nodemon server.js
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on Vite's default port (`http://localhost:5173`) and connects to the backend at `http://localhost:5000/api`.

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and receive a JWT token

### Products
- `GET /api/products` - Get all products (public)
- `GET /api/products/:id` - Get a single product by ID (public)
- `POST /api/products` - Add a product (admin only)
- `PUT /api/products/:id` - Update a product (admin only)
- `DELETE /api/products/:id` - Delete a product (admin only)
