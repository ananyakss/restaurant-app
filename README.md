# Restaurant App

A full-stack restaurant ordering system built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

### Customer Features
- **Homepage** - View restaurant information and slideshow
- **Menu Page** - Browse menu items with images and prices
- **Shopping Cart** - Add/remove items from cart
- **Checkout** - Place orders with customer details
- **Payment Options** - Choose between UPI or Cash payment

### Admin Features
- **Login** - Secure admin authentication
- **Dashboard** - View today's orders in real-time
- **Order Management** - Mark orders as completed
- **24-Hour Reset** - Only shows today's orders

## Project Structure

```
restaurant-app/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── pages/    # Page components
│   │   └── App.js    # Main app with routes
│   └── package.json
│
└── backend/           # Node.js/Express backend
    ├── config/       # Database configuration
    ├── controllers/  # Route controllers
    ├── models/       # MongoDB models
    ├── middleware/   # Auth middleware
    ├── routes/       # API routes
    └── server.js     # Express server
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install

# Create .env file with:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/restaurant-app
# JWT_SECRET=your-secret-key
# ADMIN_USERNAME=admin
# ADMIN_PASSWORD=admin123

npm start
```

Backend will run on `http://localhost:5000`

### MongoDB Setup

**Option 1: Local MongoDB**
```bash
# macOS
brew services start mongodb-community

# Check if running
mongosh
```

**Option 2: MongoDB Atlas (Cloud)**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get connection string
- Update `MONGODB_URI` in backend/.env

## Usage

### For Customers
1. Visit `http://localhost:3000`
2. Browse menu and add items to cart
3. Click "Checkout"
4. Enter customer details
5. Select payment method (UPI or Cash)
6. Place order

### For Admin
1. Visit `http://localhost:3000/admin`
2. Login with admin credentials (default: admin/admin123)
3. View today's orders in real-time
4. Mark orders as completed when ready

## Tech Stack

- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Styling:** Inline styles (React)

## Database Collections

### Orders
Stores all customer orders with details, payment method, and status.

### Admin
Stores admin credentials for authentication.

## Important Notes

- Admin dashboard only shows today's orders (24-hour window)
- Orders reset daily for the admin view
- Password-protected admin section
- Default admin credentials should be changed in production

## Future Enhancements

- [ ] UPI integration with QR code scanner
- [ ] Order history page
- [ ] Email notifications
- [ ] Admin can edit menu items
- [ ] Customer order tracking
- [ ] Multiple admin users
- [ ] Order analytics and reports


