# How to Change UPI ID

## File to Edit: `frontend/src/pages/Payment.js`

## Location: Lines 455 and 459

### Current Code:
```javascript
// Line 455 - in the onClick handler
onClick={() => {
  navigator.clipboard.writeText('jollyskitchen@paytm');
  alert('UPI ID copied to clipboard!');
}}

// Line 459 - the displayed text
jollyskitchen@paytm
```

### How to Change:

**Option 1: Quick Find & Replace**
1. Open `frontend/src/pages/Payment.js`
2. Press `Cmd+F` (Mac) or `Ctrl+F` (Windows)
3. Search for: `jollyskitchen@paytm`
4. Replace ALL occurrences with your UPI ID
5. Save the file

**Option 2: Edit Manually**
1. Open `frontend/src/pages/Payment.js`
2. Go to **line 455** - Change inside quotes:
```javascript
navigator.clipboard.writeText('your-upi-id@paytm');  // ← Change this
```

3. Go to **line 459** - Change the displayed text:
```javascript
your-upi-id@paytm  // ← Change this
```

## Example with Different UPI ID:

If your UPI ID is `restaurant@phonepe`, you would change:

**Line 455:**
```javascript
navigator.clipboard.writeText('restaurant@phonepe');
```

**Line 459:**
```javascript
restaurant@phonepe
```

---

## Common UPI ID Formats:
- `yourname@paytm`
- `yourname@ybl` (PhonePe)
- `yourname@upi`
- `yourname@payumoney`
- `yourname@oksbi`

---

## Quick Reference:
- **File:** `frontend/src/pages/Payment.js`
- **Lines:** 455 and 459
- **What:** Replace `'jollyskitchen@paytm'` with your UPI ID
- **Total Changes:** 2 lines (replace both occurrences)


