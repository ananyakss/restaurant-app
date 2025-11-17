# How to Delete Orders from MongoDB

## Method 1: Delete via Terminal (Quickest)

Open Terminal and run:

### Delete a specific order by ID:
```bash
mongosh restaurant-app --eval "db.orders.deleteOne({_id: ObjectId('ORDER_ID_HERE')})"
```

**Example for your current order:**
```bash
mongosh restaurant-app --eval "db.orders.deleteOne({_id: ObjectId('68fdbf4155cb226b9e9fe3dd')})"
```

### Delete ALL orders:
```bash
mongosh restaurant-app --eval "db.orders.deleteMany({})"
```

### Delete by customer name:
```bash
mongosh restaurant-app --eval "db.orders.deleteMany({customerName: 'anu'})"
```

### Delete only completed orders:
```bash
mongosh restaurant-app --eval "db.orders.deleteMany({status: 'completed'})"
```

---

## Method 2: Using MongoDB Shell (Interactive)

```bash
# Open MongoDB shell
mongosh

# Switch to database
use restaurant-app

# List orders with IDs
db.orders.find({}, {_id: 1, customerName: 1, totalPrice: 1})

# Delete specific order
db.orders.deleteOne({_id: ObjectId("YOUR_ORDER_ID")})

# Or delete all orders
db.orders.deleteMany({})
```

---

## See Order IDs First:

To find the ID of orders you want to delete:

```bash
# Simple view
mongosh restaurant-app --eval "db.orders.find({}, {_id: 1, customerName: 1, totalPrice: 1, status: 1})"

# Full details
mongosh restaurant-app --eval "db.orders.find().pretty()"
```


