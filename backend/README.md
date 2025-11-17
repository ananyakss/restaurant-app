# Restaurant App - Backend

Backend for the restaurant ordering system built with Node.js, Express, and MongoDB.

## Features

- Order management (create, view, complete)
- Admin authentication with JWT
- MongoDB database integration
- RESTful API endpoints

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant-app
JWT_SECRET=your-super-secret-jwt-key-change-in-production
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

3. Start MongoDB (if running locally):
```bash
# macOS/Linux
brew services start mongodb-community

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

4. Start the server:
```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Orders
- `POST /api/orders` - Create a new order
- `GET /api/orders/today` - Get today's orders (Admin only)
- `PUT /api/orders/:orderId/complete` - Mark order as completed (Admin only)

### Admin
- `POST /api/admin/login` - Admin login

### Health
- `GET /api/health` - Check server status

## Database Schema

### Orders Collection
- customerName (String)
- customerPhone (String)
- items (Array)
- totalPrice (Number)
- paymentMethod (String: 'UPI' or 'Cash')
- status (String: 'pending' or 'completed')
- timestamp (Date)

### Admin Collection
- username (String)
- password (String - hashed)
- role (String)

## Default Admin Credentials

- Username: `admin`
- Password: `admin123`

**⚠️ Important:** Change these credentials in production!


