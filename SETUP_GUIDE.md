# Quick Setup Guide

Follow these steps to get your restaurant app up and running.

## 📋 Prerequisites

Make sure you have these installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)

## 🚀 Quick Start (3 Steps)

### Step 1: Start MongoDB

Choose one option:

**Option A - Using Homebrew (macOS/Linux):**
```bash
brew services start mongodb-community
```

**Option B - Using Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**Option C - MongoDB Atlas (Cloud - No installation needed):**
1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/restaurant-app`)
4. Update `backend/.env` with your MongoDB URI

### Step 2: Start Backend

```bash
cd backend
npm install  # Already done!
npm start
```

Backend will run on `http://localhost:5000` ✅

### Step 3: Start Frontend

Open a **new terminal** and run:

```bash
cd frontend
npm start
```

Frontend will run on `http://localhost:3000` ✅

That's it! Open your browser to `http://localhost:3000`

## 🎯 How to Use

### As a Customer:
1. Go to `http://localhost:3000`
2. Click "Menu" in navbar
3. Add items to cart (click + button)
4. Click "Checkout"
5. Fill in your name and phone
6. Choose payment method (UPI or Cash)
7. Click "Place Order"

### As an Admin:
1. Go to `http://localhost:3000/admin`
2. Login with:
   - Username: `admin`
   - Password: `admin123`
3. View all today's orders
4. Mark orders as completed when ready

## 🔧 Troubleshooting

### MongoDB connection error?
- Make sure MongoDB is running: `mongosh`
- Check if port 27017 is available
- For Atlas, check your IP whitelist

### Backend won't start?
- Check if port 5000 is available
- Verify `.env` file exists in `backend/`
- Check MongoDB is running

### Frontend won't start?
- Run `npm install` in frontend folder
- Clear cache: `npm start -- --reset-cache`

### Orders not showing in admin?
- Check browser console for errors
- Verify backend is running on port 5000
- Make sure you're logged in

## 📝 Default Admin Credentials

**Important:** Change these in production!

- Username: `admin`
- Password: `admin123`

To change, edit `backend/.env` and restart the backend.

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Admin Login:** http://localhost:3000/admin
- **Admin Dashboard:** http://localhost:3000/admin/dashboard

## 🎨 What's Next?

Your app is now ready! You can:
- Customize the menu items
- Add UPI QR code in `/public`
- Deploy to Vercel (frontend) and Render (backend)
- Add more features as needed

Enjoy! 🎉


