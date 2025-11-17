const Order = require('../models/orderModel');

const createOrder = async (req, res) => {
  try {
    const { customerName, customerPhone, items, totalPrice, paymentMethod } = req.body;

    // Validate input
    if (!customerName || !customerPhone || !items || !totalPrice || !paymentMethod) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Items array cannot be empty' });
    }

    // Create order
    const order = new Order({
      customerName,
      customerPhone,
      items,
      totalPrice,
      paymentMethod
    });

    await order.save();

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getTodayOrders = async (req, res) => {
  try {
    // Get today's date range (start of today to end of today)
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    const orders = await Order.find({
      timestamp: {
        $gte: startOfToday,
        $lt: endOfToday
      }
    }).sort({ timestamp: -1 }); // Sort by newest first

    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const markOrderComplete = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = 'completed';
    await order.save();

    res.json(order);
  } catch (error) {
    console.error('Mark complete error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await Order.findByIdAndDelete(orderId);
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    console.error('Delete order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createOrder,
  getTodayOrders,
  markOrderComplete,
  deleteOrder
};

