# Payment Integration Setup Guide

This e-commerce website supports multiple payment methods:
- **Stripe** (Credit/Debit Cards: Visa, Mastercard, Amex, etc.)
- **Cryptocurrency** (Bitcoin, Ethereum, USDC, Litecoin, Bitcoin Cash)
- **M-Pesa** (Mobile Money - Popular in Kenya and East Africa)

## 🔧 Setup Instructions

### 1. Stripe Setup (Required for Card Payments)

#### Step 1: Create a Stripe Account
1. Go to https://stripe.com and sign up for a free account
2. Complete your account setup

#### Step 2: Get Your API Keys
1. Log into your Stripe Dashboard
2. Go to **Developers** → **API keys**
3. Copy your **Publishable key** (starts with `pk_test_` for test mode)

#### Step 3: Update Your Code
1. Open `script.js`
2. Find this line (around line 240):
   ```javascript
   const stripe = Stripe('pk_test_51QEXAMPLE...');
   ```
3. Replace `'pk_test_51QEXAMPLE...'` with your actual Stripe publishable key:
   ```javascript
   const stripe = Stripe('pk_test_YOUR_ACTUAL_KEY_HERE');
   ```

#### Step 4: Backend Setup (Required for Production)
For **test mode**, the current implementation will simulate payments. For **production**, you need to:

1. **Create a backend server** (Node.js, Python, etc.) with these endpoints:
   - `POST /api/create-payment-intent` - Creates a Stripe PaymentIntent
   - `POST /api/confirm-payment` - Confirms the payment

2. **Example backend code** (Node.js with Express):
   ```javascript
   const stripe = require('stripe')('sk_test_YOUR_SECRET_KEY');
   
   app.post('/api/create-payment-intent', async (req, res) => {
     const { amount } = req.body;
     
     const paymentIntent = await stripe.paymentIntents.create({
       amount: Math.round(amount * 100), // Convert to cents
       currency: 'usd',
     });
     
     res.json({ clientSecret: paymentIntent.client_secret });
   });
   ```

3. **Update `processStripePayment()` function** in `script.js` to call your backend API instead of simulating.

### 2. Cryptocurrency Setup (Optional)

#### Option A: Coinbase Commerce (Recommended)
1. Sign up at https://commerce.coinbase.com
2. Create an API key
3. Update the `processCryptoPayment()` function to use Coinbase Commerce API

#### Option B: BitPay
1. Sign up at https://bitpay.com
2. Get your API credentials
3. Integrate BitPay API into `processCryptoPayment()`

#### Option C: Custom Implementation
For demo purposes, the current implementation shows crypto addresses. For production:
- Generate real payment addresses from your wallet
- Monitor blockchain for payments
- Update order status when payment is confirmed

### 3. Testing

#### Test Stripe Payments
Use Stripe's test card numbers:
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **3D Secure**: `4000 0025 0000 3155`
- Use any future expiry date (e.g., 12/25)
- Use any 3-digit CVV

#### Test Crypto Payments
Currently in demo mode. For production, use testnet addresses for testing.

## 🔒 Security Notes

1. **Never commit your secret keys** to version control
2. Use environment variables for sensitive data
3. Always use HTTPS in production
4. Implement proper server-side validation
5. Use Stripe's webhooks to verify payments

## 📝 Current Implementation Status

- ✅ **Frontend UI**: Complete with payment method selection
- ✅ **Stripe Elements**: Integrated for secure card input
- ✅ **Crypto UI**: Complete with address generation
- ✅ **M-Pesa UI**: Complete with phone input and status display
- ⚠️ **Backend Required**: For production payments, you need a backend server
- ⚠️ **Demo Mode**: Currently simulates payments for testing
- ✅ **M-Pesa Features**: 
  - Phone number input with validation
  - Amount conversion (USD to KES)
  - Transaction fee calculation
  - STK Push simulation
  - Payment status display

## 🚀 Going to Production

1. Replace test API keys with live keys
2. Set up your backend server
3. Implement real payment processing
4. Add webhook handlers for payment confirmation
5. Set up SSL/HTTPS
6. Test thoroughly before going live

## 📞 Support

- Stripe Documentation: https://stripe.com/docs
- Coinbase Commerce: https://commerce.coinbase.com/docs
- M-Pesa API Documentation: https://developer.safaricom.co.ke/docs
- Safaricom Developer Portal: https://developer.safaricom.co.ke
- For issues, check the browser console for error messages

## 💡 M-Pesa Integration Notes

- **Currency Conversion**: Currently uses 1 USD = 130 KES (update rate in `updateMpesaAmount()` function)
- **Transaction Fees**: Fees are calculated based on amount tiers (update in `updateMpesaAmount()` function)
- **Phone Format**: Users enter 9-digit number (without country code), system adds +254 prefix
- **STK Push**: Requires backend integration with Safaricom M-Pesa API
- **Callbacks**: Set up webhook endpoint to receive payment confirmations from M-Pesa

