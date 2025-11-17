const express = require('express');
const router = express.Router();
const {
  createOrder,
  getTodayOrders,
  markOrderComplete,
  deleteOrder
} = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST /api/orders
// @desc    Create new order
// @access  Public
router.post('/', createOrder);

// @route   GET /api/orders/today
// @desc    Get today's orders
// @access  Private (Admin only)
router.get('/today', authMiddleware, getTodayOrders);

// @route   PUT /api/orders/:orderId/complete
// @desc    Mark order as completed
// @access  Private (Admin only)
router.put('/:orderId/complete', authMiddleware, markOrderComplete);

// @route   DELETE /api/orders/:orderId
// @desc    Delete an order
// @access  Private (Admin only)
router.delete('/:orderId', authMiddleware, deleteOrder);

module.exports = router;

