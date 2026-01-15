// ============================================
// PAYMENT CONFIGURATION
// ============================================
// Configure where payments should go here
const paymentConfig = {
    // Stripe: Payments go to your Stripe account → Connected bank account
    // Configure bank account in Stripe Dashboard: Settings → Bank accounts
    stripe: {
        // Your Stripe publishable key (get from Stripe Dashboard)
        publishableKey: 'pk_test_51QEXAMPLE...', // TODO: Replace with your key
        // Note: Bank account is configured in Stripe Dashboard, not in code
    },
    
    // Cryptocurrency: Payments go to these wallet addresses
    crypto: {
        // TODO: Replace with your actual wallet addresses
        BTC: 'YOUR_BITCOIN_WALLET_ADDRESS',
        ETH: 'YOUR_ETHEREUM_WALLET_ADDRESS',
        USDC: 'YOUR_USDC_WALLET_ADDRESS',
        LTC: 'YOUR_LITECOIN_WALLET_ADDRESS',
        BCH: 'YOUR_BITCOIN_CASH_WALLET_ADDRESS'
    },
    
    // M-Pesa: Payments go to your M-Pesa Till/Paybill number
    mpesa: {
        // TODO: Replace with your actual M-Pesa business number
        tillNumber: 'YOUR_TILL_NUMBER', // e.g., '123456'
        paybillNumber: 'YOUR_PAYBILL_NUMBER', // e.g., '123456'
        accountName: 'YOUR_BUSINESS_NAME',
        // Note: Configure in Safaricom Developer Portal and backend
    }
};

// ============================================
// PRODUCT DATA
// ============================================
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 99.99,
        description: "Premium wireless headphones with noise cancellation",
        image: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 249.99,
        description: "Feature-rich smartwatch with health tracking",
        image: "⌚"
    },
    {
        id: 3,
        name: "Laptop Stand",
        category: "accessories",
        price: 49.99,
        description: "Ergonomic aluminum laptop stand",
        image: "💻"
    },
    {
        id: 4,
        name: "Cotton T-Shirt",
        category: "clothing",
        price: 29.99,
        description: "Comfortable 100% cotton t-shirt",
        image: "👕"
    },
    {
        id: 5,
        name: "Denim Jeans",
        category: "clothing",
        price: 79.99,
        description: "Classic fit denim jeans",
        image: "👖"
    },
    {
        id: 6,
        name: "Leather Wallet",
        category: "accessories",
        price: 59.99,
        description: "Genuine leather wallet with RFID protection",
        image: "👛"
    },
    {
        id: 7,
        name: "JavaScript Guide",
        category: "books",
        price: 39.99,
        description: "Complete guide to modern JavaScript",
        image: "📚"
    },
    {
        id: 8,
        name: "Web Design Book",
        category: "books",
        price: 34.99,
        description: "Principles of beautiful web design",
        image: "📖"
    },
    {
        id: 9,
        name: "Wireless Mouse",
        category: "electronics",
        price: 24.99,
        description: "Ergonomic wireless mouse with precision tracking",
        image: "🖱️"
    },
    {
        id: 10,
        name: "Backpack",
        category: "accessories",
        price: 69.99,
        description: "Durable backpack with laptop compartment",
        image: "🎒"
    },
    {
        id: 11,
        name: "Hoodie",
        category: "clothing",
        price: 59.99,
        description: "Warm and comfortable hoodie",
        image: "🧥"
    },
    {
        id: 12,
        name: "Programming Book",
        category: "books",
        price: 44.99,
        description: "Advanced programming techniques",
        image: "📘"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutOverlay = document.getElementById('checkoutOverlay');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutItems = document.getElementById('checkoutItems');
const checkoutTotal = document.getElementById('checkoutTotal');
const successMessage = document.getElementById('successMessage');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize
function init() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
}

// Render Products
function renderProducts(category = 'all') {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Products
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        renderProducts(category);
    });
});

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Item added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = total.toFixed(2);
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Stripe Configuration
// IMPORTANT: Replace with your actual Stripe publishable key
// Get it from: https://dashboard.stripe.com/apikeys
// For testing, you can use: pk_test_51QEXAMPLE... (this is a placeholder)
let stripe = null;
let stripeElements = null;
let cardElement = null;
let cardExpiryElement = null;
let cardCvcElement = null;

// Initialize Stripe (with error handling)
try {
    // Replace 'YOUR_STRIPE_PUBLISHABLE_KEY' with your actual key from Stripe Dashboard
    const stripeKey = 'pk_test_51QEXAMPLE...'; // TODO: Replace with your Stripe publishable key
    if (stripeKey && stripeKey !== 'pk_test_51QEXAMPLE...' && typeof Stripe !== 'undefined') {
        stripe = Stripe(stripeKey);
    } else {
        console.warn('Stripe key not configured. Please update script.js with your Stripe publishable key.');
    }
} catch (error) {
    console.error('Error initializing Stripe:', error);
}

// Initialize Stripe Elements
function initStripeElements() {
    if (!stripe || typeof Stripe === 'undefined') {
        console.warn('Stripe not initialized. Card payments will not work.');
        // Show user-friendly message
        const cardErrors = document.getElementById('cardErrors');
        if (cardErrors) {
            cardErrors.textContent = 'Stripe not configured. Please set up your Stripe API key.';
            cardErrors.classList.add('show');
        }
        return;
    }
    
    // Destroy existing elements if they exist
    if (cardElement) {
        try {
            cardElement.unmount();
        } catch (e) {}
    }
    if (cardExpiryElement) {
        try {
            cardExpiryElement.unmount();
        } catch (e) {}
    }
    if (cardCvcElement) {
        try {
            cardCvcElement.unmount();
        } catch (e) {}
    }
    
    stripeElements = stripe.elements();
    
    const style = {
        base: {
            fontSize: '16px',
            color: '#1f2937',
            '::placeholder': {
                color: '#9ca3af',
            },
        },
        invalid: {
            color: '#ef4444',
        },
    };
    
    cardElement = stripeElements.create('cardNumber', { style });
    cardElement.mount('#cardNumber');
    
    cardExpiryElement = stripeElements.create('cardExpiry', { style });
    cardExpiryElement.mount('#cardExpiry');
    
    cardCvcElement = stripeElements.create('cardCvc', { style });
    cardCvcElement.mount('#cardCvc');
    
    // Handle real-time validation errors
    cardElement.on('change', ({error}) => {
        const displayError = document.getElementById('cardErrors');
        if (error) {
            displayError.textContent = error.message;
            displayError.classList.add('show');
        } else {
            displayError.textContent = '';
            displayError.classList.remove('show');
        }
    });
}

// Show Checkout Modal
function showCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.textContent = total.toFixed(2);
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    // Initialize Stripe Elements when checkout opens
    setTimeout(() => {
        initStripeElements();
        updateCryptoAmount();
        updateMpesaAmount();
    }, 100);
    
    checkoutModal.classList.add('active');
    checkoutOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Checkout Modal
function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
    checkoutOverlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Destroy Stripe Elements when closing
    if (cardElement) {
        cardElement.unmount();
        cardElement = null;
    }
    if (cardExpiryElement) {
        cardExpiryElement.unmount();
        cardExpiryElement = null;
    }
    if (cardCvcElement) {
        cardCvcElement.unmount();
        cardCvcElement = null;
    }
}

// Handle Payment Method Change
function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const stripeForm = document.getElementById('stripePaymentForm');
    const cryptoForm = document.getElementById('cryptoPaymentForm');
    const mpesaForm = document.getElementById('mpesaPaymentForm');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', (e) => {
            // Hide all forms first
            stripeForm.style.display = 'none';
            cryptoForm.style.display = 'none';
            mpesaForm.style.display = 'none';
            
            if (e.target.value === 'stripe') {
                stripeForm.style.display = 'block';
                // Reinitialize Stripe Elements
                setTimeout(() => {
                    if (!cardElement) {
                        initStripeElements();
                    }
                }, 100);
            } else if (e.target.value === 'crypto') {
                cryptoForm.style.display = 'block';
                updateCryptoAmount();
            } else if (e.target.value === 'mpesa') {
                mpesaForm.style.display = 'block';
                updateMpesaAmount();
            }
        });
    });
}

// Update Crypto Amount
function updateCryptoAmount() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cryptoCurrency = document.getElementById('cryptoCurrency');
    const cryptoAmount = document.getElementById('cryptoAmount');
    
    if (!cryptoCurrency || !cryptoAmount) return;
    
    // Simulate crypto conversion (in production, use real-time rates from an API)
    const cryptoRates = {
        'BTC': 0.000023, // Example: 1 USD = 0.000023 BTC
        'ETH': 0.00038,
        'USDC': 1.0,
        'LTC': 0.0034,
        'BCH': 0.0012
    };
    
    const rate = cryptoRates[cryptoCurrency.value] || 1;
    const cryptoValue = (total * rate).toFixed(8);
    
    cryptoAmount.textContent = `${cryptoValue} ${cryptoCurrency.value}`;
    
    // Generate crypto address (in production, this would come from your backend)
    generateCryptoAddress();
}

// Generate Crypto Address (Demo - In production, use Coinbase Commerce or similar API)
function generateCryptoAddress() {
    const cryptoCurrency = document.getElementById('cryptoCurrency');
    const cryptoAddress = document.getElementById('cryptoAddress');
    const cryptoAddressSection = document.getElementById('cryptoAddressSection');
    
    if (!cryptoCurrency || !cryptoAddress) return;
    
    // Demo addresses (in production, get from payment gateway API)
    const demoAddresses = {
        'BTC': 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
        'ETH': '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        'USDC': '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        'LTC': 'ltc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
        'BCH': 'bitcoincash:qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'
    };
    
    // Use configured addresses or fallback to demo addresses
    const configuredAddress = paymentConfig.crypto[cryptoCurrency.value];
    const address = configuredAddress && configuredAddress.startsWith('YOUR_') 
        ? demoAddresses[cryptoCurrency.value] 
        : (configuredAddress || demoAddresses[cryptoCurrency.value]);
    
    cryptoAddress.textContent = address || 'Generating address...';
    cryptoAddressSection.style.display = 'block';
}

// Copy Crypto Address
function copyCryptoAddress() {
    const cryptoAddress = document.getElementById('cryptoAddress');
    if (cryptoAddress) {
        navigator.clipboard.writeText(cryptoAddress.textContent).then(() => {
            showNotification('Address copied to clipboard!');
        });
    }
}

// Update M-Pesa Amount
function updateMpesaAmount() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const mpesaAmount = document.getElementById('mpesaAmount');
    const mpesaFee = document.getElementById('mpesaFee');
    const mpesaTotal = document.getElementById('mpesaTotal');
    
    if (!mpesaAmount || !mpesaFee || !mpesaTotal) return;
    
    // Convert USD to KES (Kenyan Shillings)
    // Current rate: 1 USD ≈ 130 KES (update as needed)
    const usdToKesRate = 130;
    const amountInKes = total * usdToKesRate;
    
    // M-Pesa transaction fees (approximate)
    // Fees vary by amount, this is a simplified calculation
    let fee = 0;
    if (amountInKes <= 100) {
        fee = 0;
    } else if (amountInKes <= 1000) {
        fee = 10;
    } else if (amountInKes <= 5000) {
        fee = 25;
    } else if (amountInKes <= 15000) {
        fee = 50;
    } else {
        fee = 100;
    }
    
    const totalWithFee = amountInKes + fee;
    
    mpesaAmount.textContent = `KES ${amountInKes.toFixed(2)}`;
    mpesaFee.textContent = `KES ${fee.toFixed(2)}`;
    mpesaTotal.textContent = `KES ${totalWithFee.toFixed(2)}`;
}

// Show M-Pesa Status
function showMpesaStatus(status, message) {
    const mpesaStatus = document.getElementById('mpesaStatus');
    const mpesaStatusText = document.getElementById('mpesaStatusText');
    
    if (!mpesaStatus || !mpesaStatusText) return;
    
    mpesaStatus.style.display = 'block';
    mpesaStatus.className = `mpesa-status ${status}`;
    
    const icon = status === 'processing' ? 'fa-spinner fa-spin' : 
                 status === 'success' ? 'fa-check-circle' : 
                 'fa-exclamation-circle';
    
    mpesaStatusText.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
}

// Hide M-Pesa Status
function hideMpesaStatus() {
    const mpesaStatus = document.getElementById('mpesaStatus');
    if (mpesaStatus) {
        mpesaStatus.style.display = 'none';
    }
}

// Process M-Pesa Payment
async function processMpesaPayment() {
    const phoneNumber = document.getElementById('mpesaPhoneNumber').value;
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const usdToKesRate = 130;
    const amountInKes = total * usdToKesRate;
    
    // Validate phone number
    if (!phoneNumber || phoneNumber.length !== 9) {
        showNotification('Please enter a valid 9-digit M-Pesa phone number');
        return { success: false, error: 'Invalid phone number' };
    }
    
    // Format phone number (add country code)
    const formattedPhone = `254${phoneNumber}`;
    
    try {
        // Show processing status
        showMpesaStatus('processing', 'Sending STK Push request...');
        
        // In production, this would call your backend API which then calls M-Pesa API
        // Example backend endpoint: POST /api/mpesa/stk-push
        /*
        const response = await fetch('/api/mpesa/stk-push', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                phoneNumber: formattedPhone,
                amount: amountInKes,
                accountReference: `ORDER-${Date.now()}`,
                transactionDesc: 'ShopHub Purchase',
                tillNumber: paymentConfig.mpesa.tillNumber,
                accountName: paymentConfig.mpesa.accountName
            })
        });
        
        const result = await response.json();
        */
        
        // Simulate STK Push for demo
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        showMpesaStatus('processing', 'STK Push sent! Check your phone and enter your M-Pesa PIN...');
        
        // Simulate waiting for payment confirmation
        // In production, you would poll your backend or use webhooks to check payment status
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Simulate successful payment
        // In production, verify payment status from M-Pesa callback/webhook
        showMpesaStatus('success', 'Payment received successfully!');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        return { success: true };
        
    } catch (error) {
        console.error('M-Pesa payment error:', error);
        showMpesaStatus('error', 'Payment failed. Please try again.');
        return { success: false, error: error.message };
    }
}

// Process Stripe Payment
async function processStripePayment() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    try {
        // In production, create a PaymentIntent on your backend first
        // For demo purposes, we'll simulate the process
        
        // Step 1: Create PaymentIntent on backend (you need to implement this)
        // const response = await fetch('/api/create-payment-intent', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ amount: total * 100 }) // Amount in cents
        // });
        // const { clientSecret } = await response.json();
        
        // For demo: Simulate payment confirmation
        showNotification('Processing payment...');
        
        // Step 2: Confirm payment with Stripe
        // const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        //     payment_method: {
        //         card: cardElement,
        //         billing_details: {
        //             name: document.getElementById('fullName').value,
        //             email: document.getElementById('email').value,
        //         },
        //     },
        // });
        
        // Simulate successful payment for demo
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        return { success: true };
        
    } catch (error) {
        console.error('Payment error:', error);
        showNotification('Payment failed. Please try again.');
        return { success: false, error: error.message };
    }
}

// Process Crypto Payment
async function processCryptoPayment() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cryptoCurrency = document.getElementById('cryptoCurrency').value;
    
    try {
        // In production, create a charge/invoice with Coinbase Commerce or similar
        // For demo purposes, we'll simulate the process
        
        showNotification('Generating crypto payment...');
        
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // In production, you would:
        // 1. Create a charge with Coinbase Commerce API
        // 2. Get the payment address and amount
        // 3. Monitor the blockchain for payment confirmation
        // 4. Update order status when payment is confirmed
        
        return { success: true };
        
    } catch (error) {
        console.error('Crypto payment error:', error);
        showNotification('Crypto payment failed. Please try again.');
        return { success: false, error: error.message };
    }
}

// Handle Checkout Form Submission
checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const submitButton = checkoutForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Disable submit button
    submitButton.disabled = true;
    submitButton.textContent = 'Processing...';
    
    let paymentResult;
    
    if (paymentMethod === 'stripe') {
        // Validate Stripe card
        if (!cardElement) {
            showNotification('Please wait for payment form to load...');
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            return;
        }
        
        paymentResult = await processStripePayment();
    } else if (paymentMethod === 'crypto') {
        paymentResult = await processCryptoPayment();
    } else if (paymentMethod === 'mpesa') {
        // Validate M-Pesa phone number
        const phoneNumber = document.getElementById('mpesaPhoneNumber').value;
        if (!phoneNumber || phoneNumber.length !== 9) {
            showNotification('Please enter a valid 9-digit M-Pesa phone number');
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            return;
        }
        
        paymentResult = await processMpesaPayment();
    }
    
    // Re-enable submit button
    submitButton.disabled = false;
    submitButton.textContent = originalText;
    
    if (paymentResult && paymentResult.success) {
        // Clear cart and show success
        hideMpesaStatus();
        closeCheckoutModal();
        closeCartSidebar();
        cart = [];
        saveCart();
        updateCartUI();
        showSuccessMessage();
        checkoutForm.reset();
    } else {
        if (paymentMethod !== 'mpesa') {
            showNotification(paymentResult?.error || 'Payment failed. Please try again.');
        }
        // M-Pesa errors are already shown in the status box
    }
});

// Show Success Message
function showSuccessMessage() {
    successMessage.classList.add('active');
    setTimeout(() => {
        successMessage.classList.remove('active');
    }, 3000);
}

// Show Notification
function showNotification(message) {
    // Simple notification (you can enhance this with a toast library)
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideInRight 0.3s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Cart Sidebar Functions
function openCartSidebar() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Event Listeners
function setupEventListeners() {
    cartBtn.addEventListener('click', openCartSidebar);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    checkoutBtn.addEventListener('click', showCheckout);
    closeCheckout.addEventListener('click', closeCheckoutModal);
    checkoutOverlay.addEventListener('click', closeCheckoutModal);
    
    // Setup payment method toggle
    setupPaymentMethodToggle();
    
    // Update crypto amount when currency changes
    const cryptoCurrency = document.getElementById('cryptoCurrency');
    if (cryptoCurrency) {
        cryptoCurrency.addEventListener('change', updateCryptoAmount);
    }
    
    // Format M-Pesa phone number input (only numbers, max 9 digits)
    const mpesaPhoneNumber = document.getElementById('mpesaPhoneNumber');
    if (mpesaPhoneNumber) {
        mpesaPhoneNumber.addEventListener('input', (e) => {
            // Remove any non-numeric characters
            e.target.value = e.target.value.replace(/\D/g, '');
            // Limit to 9 digits
            if (e.target.value.length > 9) {
                e.target.value = e.target.value.slice(0, 9);
            }
        });
        
        // Update M-Pesa amount when cart changes
        mpesaPhoneNumber.addEventListener('focus', updateMpesaAmount);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--bg-white);
            box-shadow: var(--shadow);
            padding: 1rem;
            gap: 0;
        }
        
        .nav-menu.active li {
            padding: 0.75rem 0;
            border-bottom: 1px solid var(--border-color);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(style);

// Initialize on page load
init();
