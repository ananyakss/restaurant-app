# UPI Payment Integration Guide

## ✅ What's Already Implemented

The payment page now shows:
- UPI payment option with QR code placeholder
- Payment instructions for customers
- UPI ID display (click to copy)
- Clear instructions on how to pay

---

## 🔧 How to Add a Real QR Code

### Option 1: Add Your Own QR Code Image

1. Generate a QR code with your UPI details using:
   - [UPI QR Code Generator](https://www.qr-code-generator.com/)
   - [UPI QR Maker](https://www.upiqrcode.com/)

2. Your UPI QR should contain:
   ```
   UPI ID: jollyskitchen@paytm
   ```

3. Save the QR code image as `upiqrcode.png` in `frontend/public/`

4. Update `Payment.js` to show the actual QR code:

Replace this section in `Payment.js` (around line 392-406):
```javascript
// Before (placeholder):
<div style={{...}}>
  📱
</div>

// After (real QR code):
<img 
  src="/upiqrcode.png" 
  alt="UPI QR Code"
  style={{
    width: '200px',
    height: '200px',
    margin: '0 auto 16px',
    border: '2px solid #e5e7eb',
    borderRadius: '8px'
  }}
/>
```

---

## 🚀 Option 2: Integrate Razorpay for Real-Time Payment Processing

For actual payment processing, you can integrate Razorpay.

### Installation:

```bash
cd frontend
npm install razorpay
```

### Backend Setup:

1. Sign up at [Razorpay](https://razorpay.com/)
2. Get your API keys from Dashboard
3. Add to `backend/.env`:
```
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

### Install Razorpay in Backend:

```bash
cd backend
npm install razorpay
```

### Example Integration:

Create `backend/controllers/paymentController.js`:
```javascript
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

const createOrder = async (req, res) => {
  try {
    const options = {
      amount: req.body.amount * 100, // Amount in paise
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);
    
    res.json({
      id: order.id,
      currency: order.currency,
      amount: order.amount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const verifyPayment = async (req, res) => {
  // Verify payment signature
  const crypto = require('crypto');
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;

  const text = `${razorpay_order_id}|${razorpay_payment_id}`;
  const signature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(text)
    .digest('hex');

  if (signature === razorpay_signature) {
    // Payment successful - create order in database
    res.json({ success: true });
  } else {
    res.status(400).json({ success: false });
  }
};

module.exports = { createOrder, verifyPayment };
```

### Frontend Integration:

Update `Payment.js`:
```javascript
// Add Razorpay script to index.html
// Add in frontend/public/index.html:
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>

// In Payment.js, add payment handler:
const handleUPIPayment = async () => {
  // Create order on backend
  const orderResponse = await axios.post(`${API_BASE_URL}/payment/create-order`, {
    amount: totalAmount
  });
  
  const options = {
    key: process.env.REACT_APP_RAZORPAY_KEY_ID,
    amount: orderResponse.data.amount,
    currency: 'INR',
    name: "Jolly's Kitchen",
    description: 'Food Order',
    order_id: orderResponse.data.id,
    handler: async function (response) {
      // Verify payment on backend
      await axios.post(`${API_BASE_URL}/payment/verify`, {
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature
      });
      
      // Place order
      await handleSubmit();
    },
    theme: {
      color: '#111827'
    }
  };
  
  const razorpay = new window.Razorpay(options);
  razorpay.open();
};
```

---

## 🎯 Quick Setup for Testing

### For Now (Development):
1. Add a QR code image to `frontend/public/upiqrcode.png`
2. Replace the placeholder in `Payment.js`
3. Customers can scan and pay

### For Production:
1. Integrate Razorpay for automatic payment processing
2. This gives you:
   - Real-time payment confirmation
   - Automatic order creation
   - Payment history
   - Refund capability
   - Security features

---

## 📝 Current UPI Features

✅ Payment method selection  
✅ QR code display (placeholder)  
✅ UPI ID copy feature  
✅ Payment instructions  
✅ Manual entry option  

---

## 🔗 Helpful Links

- [Razorpay Documentation](https://razorpay.com/docs/)
- [UPI QR Code Generator](https://www.upiqrcode.com/)
- [Razorpay Integration Guide](https://razorpay.com/docs/payment-gateway/web-integration/standard/)

---

## 💡 Notes

- **Current Setup:** Shows QR code and instructions for manual payment
- **Razorpay Option:** Provides real-time payment processing
- **Cost:** Razorpay charges ~2% transaction fee
- **Recommended:** Start with QR code, upgrade to Razorpay later


