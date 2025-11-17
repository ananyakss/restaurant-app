# How to Access MongoDB Locally

## 📍 Where Your Data is Stored

**Location:** `/opt/homebrew/var/mongodb`

This is where MongoDB stores all your database files locally on your Mac.

---

## 🖥️ How to Access the Database

### Option 1: MongoDB Shell (mongosh) - Recommended

Open Terminal and run:

```bash
mongosh
```

Then use these commands:

```bash
# List all databases
show dbs

# Switch to your restaurant app database
use restaurant-app

# Show all collections
show collections

# View all orders
db.orders.find().pretty()

# View all admins
db.admins.find().pretty()

# Count orders
db.orders.countDocuments()

# Find specific order
db.orders.findOne({customerName: "anu"})

# Find today's orders
db.orders.find({
  timestamp: {
    $gte: ISODate(new Date().setHours(0,0,0,0))
  }
})
```

### Option 2: One-line Commands

```bash
# View all orders
mongosh restaurant-app --eval "db.orders.find().pretty()"

# View all admins
mongosh restaurant-app --eval "db.admins.find().pretty()"

# Count orders
mongosh restaurant-app --eval "db.orders.countDocuments()"
```

---

## 📊 Current Database Status

**Collections in `restaurant-app` database:**
- ✅ `orders` - All customer orders
- ✅ `admins` - Admin user credentials

---

## 🔍 Useful Queries

### View all orders sorted by date (newest first):
```javascript
db.orders.find().sort({timestamp: -1}).pretty()
```

### View only pending orders:
```javascript
db.orders.find({status: "pending"}).pretty()
```

### View only completed orders:
```javascript
db.orders.find({status: "completed"}).pretty()
```

### Count orders by payment method:
```javascript
db.orders.aggregate([
  {$group: {_id: "$paymentMethod", count: {$sum: 1}}}
])
```

### Find orders by customer:
```javascript
db.orders.find({customerName: "anu"}).pretty()
```

### Delete all orders:
```javascript
db.orders.deleteMany({})
```

### Delete specific order:
```javascript
db.orders.deleteOne({_id: ObjectId("YOUR_ID_HERE")})
```

---

## 🎨 GUI Tools (Optional)

If you prefer a visual interface, try these tools:

### MongoDB Compass (Official GUI)
- Download: https://www.mongodb.com/try/download/compass
- Free and official
- Connect to: `mongodb://localhost:27017`

### Studio 3T
- Download: https://studio3t.com/
- Free version available
- Feature-rich MongoDB GUI

---

## 🔧 Quick Access

**To start MongoDB:**
```bash
brew services start mongodb-community
```

**To stop MongoDB:**
```bash
brew services stop mongodb-community
```

**To check status:**
```bash
brew services list | grep mongodb
```

**To restart MongoDB:**
```bash
brew services restart mongodb-community
```

---

## 📝 Notes

- All data is stored locally in `/opt/homebrew/var/mongodb`
- No cloud account needed
- Data persists even after restarting MongoDB
- To backup, just copy the entire `mongodb` folder


