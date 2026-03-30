/* ============================================
   LOFE CANDLES - EXPRESS API SERVER
   With Razorpay Payment Gateway & Excel Export
   ============================================ */

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { initDatabase } = require('./database');
const { appendOrderToExcel } = require('./excel-export');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'lofe-candles-secret-key-2024';

// ============================================
// RAZORPAY CONFIGURATION
// ============================================
// ⚠️ REPLACE these with your actual Razorpay keys!
// Get them from https://dashboard.razorpay.com/app/keys
// Test keys start with 'rzp_test_', Live keys start with 'rzp_live_'
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_YOUR_KEY_ID';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'YOUR_KEY_SECRET';

let razorpay;
let razorpayEnabled = false;

try {
    if (RAZORPAY_KEY_ID !== 'rzp_test_YOUR_KEY_ID') {
        razorpay = new Razorpay({
            key_id: RAZORPAY_KEY_ID,
            key_secret: RAZORPAY_KEY_SECRET
        });
        razorpayEnabled = true;
    }
} catch (err) {
    console.log('  ⚠️  Razorpay not configured — running in demo mode');
}

// Init database
const db = initDatabase();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ============================================
// AUTH ROUTES
// ============================================

// Sign Up
app.post('/api/auth/signup', (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (existing) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        const hashedPassword = bcrypt.hashSync(password, 10);

        const result = db.prepare(
            'INSERT INTO users (firstName, lastName, email, password) VALUES (?, ?, ?, ?)'
        ).run(firstName, lastName, email, hashedPassword);

        const token = jwt.sign({ userId: result.lastInsertRowid, email }, JWT_SECRET, { expiresIn: '7d' });

        res.json({
            token,
            user: { id: result.lastInsertRowid, firstName, lastName, email }
        });
    } catch (err) {
        console.error('Signup error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Login
app.post('/api/auth/login', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const valid = bcrypt.compareSync(password, user.password);
        if (!valid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ userId: user.id, email }, JWT_SECRET, { expiresIn: '7d' });

        res.json({
            token,
            user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email }
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// ============================================
// ORDER ROUTES
// ============================================

function generateOrderId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = 'LOFE-';
    for (let i = 0; i < 8; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

// ============================================
// RAZORPAY: Create Payment Order
// ============================================
app.post('/api/payment/create-order', async (req, res) => {
    try {
        const { amount, currency, customerInfo, cartItems } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }

        // If Razorpay is configured, create a real order
        if (razorpayEnabled) {
            const options = {
                amount: Math.round(amount * 100), // Razorpay expects paise (INR) or smallest currency unit
                currency: currency || 'INR',
                receipt: 'lofe_' + Date.now(),
                notes: {
                    customerEmail: customerInfo.email,
                    customerName: customerInfo.firstName + ' ' + customerInfo.lastName
                }
            };

            const razorpayOrder = await razorpay.orders.create(options);

            return res.json({
                razorpayEnabled: true,
                orderId: razorpayOrder.id,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                keyId: RAZORPAY_KEY_ID
            });
        }

        // Demo mode: simulate a Razorpay order
        const demoOrderId = 'order_demo_' + Date.now();
        res.json({
            razorpayEnabled: false,
            orderId: demoOrderId,
            amount: Math.round(amount * 100),
            currency: currency || 'INR',
            keyId: 'rzp_test_DEMO',
            demoMode: true
        });

    } catch (err) {
        console.error('Payment create error:', err);
        res.status(500).json({ error: 'Failed to create payment order' });
    }
});

// ============================================
// RAZORPAY: Verify Payment & Place Order
// ============================================
app.post('/api/payment/verify', async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            customer,
            items,
            subtotal,
            shipping,
            total,
            demoMode
        } = req.body;

        let paymentVerified = false;

        if (demoMode) {
            // Demo mode — auto-verify
            paymentVerified = true;
        } else if (razorpayEnabled && razorpay_order_id && razorpay_payment_id && razorpay_signature) {
            // Real Razorpay verification
            const body = razorpay_order_id + '|' + razorpay_payment_id;
            const expectedSignature = crypto
                .createHmac('sha256', RAZORPAY_KEY_SECRET)
                .update(body)
                .digest('hex');

            paymentVerified = (expectedSignature === razorpay_signature);
        }

        if (!paymentVerified) {
            return res.status(400).json({ error: 'Payment verification failed' });
        }

        // Payment verified — now place the order
        const orderId = generateOrderId();

        // Insert order into database
        db.prepare(`
            INSERT INTO orders (orderId, customerFirstName, customerLastName, customerEmail, customerPhone, shippingAddress, shippingCity, shippingPostal, shippingCountry, subtotal, shipping, total, status, paymentId, razorpayOrderId)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            orderId,
            customer.firstName,
            customer.lastName,
            customer.email,
            customer.phone || '',
            customer.address,
            customer.city,
            customer.postalCode,
            customer.country,
            subtotal,
            shipping,
            total,
            'confirmed',
            razorpay_payment_id || 'demo_' + Date.now(),
            razorpay_order_id || ''
        );

        // Insert order items
        const insertItem = db.prepare(
            'INSERT INTO order_items (orderId, productId, productName, price, qty) VALUES (?, ?, ?, ?, ?)'
        );
        for (const item of items) {
            insertItem.run(orderId, item.productId, item.name, item.price, item.qty);
        }

        // Insert timeline
        const insertTimeline = db.prepare(
            'INSERT INTO order_timeline (orderId, status, date, completed, sortOrder) VALUES (?, ?, ?, ?, ?)'
        );
        const now = new Date().toISOString();
        insertTimeline.run(orderId, 'Order Placed', now, 1, 1);
        insertTimeline.run(orderId, 'Payment Confirmed', now, 1, 2);
        insertTimeline.run(orderId, 'Processing', '', 0, 3);
        insertTimeline.run(orderId, 'Shipped', '', 0, 4);
        insertTimeline.run(orderId, 'Delivered', '', 0, 5);

        // ============================================
        // AUTO-EXPORT TO EXCEL
        // ============================================
        try {
            await appendOrderToExcel({
                orderId,
                date: now,
                customerName: customer.firstName + ' ' + customer.lastName,
                email: customer.email,
                phone: customer.phone || '',
                address: `${customer.address}, ${customer.city}, ${customer.postalCode}, ${customer.country}`,
                items: items,
                subtotal,
                shipping,
                total,
                paymentId: razorpay_payment_id || 'demo_' + Date.now(),
                paymentStatus: 'Paid'
            });
            console.log(`  📊 Order ${orderId} exported to Excel`);
        } catch (excelErr) {
            console.error('  ⚠️  Excel export failed:', excelErr.message);
        }

        console.log(`  ✨ Order confirmed: ${orderId} — $${total.toFixed(2)} (Payment: ${razorpay_payment_id || 'demo'})`);

        res.json({
            success: true,
            orderId,
            status: 'confirmed',
            message: 'Payment verified & order placed successfully'
        });
    } catch (err) {
        console.error('Payment verify error:', err);
        res.status(500).json({ error: 'Failed to verify payment' });
    }
});

// ============================================
// LEGACY: Place Order without payment (kept for backwards compat)
// ============================================
app.post('/api/orders', async (req, res) => {
    try {
        const { customer, items, subtotal, shipping, total } = req.body;

        if (!customer || !items || items.length === 0) {
            return res.status(400).json({ error: 'Invalid order data' });
        }

        const orderId = generateOrderId();

        db.prepare(`
            INSERT INTO orders (orderId, customerFirstName, customerLastName, customerEmail, customerPhone, shippingAddress, shippingCity, shippingPostal, shippingCountry, subtotal, shipping, total)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            orderId,
            customer.firstName,
            customer.lastName,
            customer.email,
            customer.phone || '',
            customer.address,
            customer.city,
            customer.postalCode,
            customer.country,
            subtotal,
            shipping,
            total
        );

        const insertItem = db.prepare(
            'INSERT INTO order_items (orderId, productId, productName, price, qty) VALUES (?, ?, ?, ?, ?)'
        );
        for (const item of items) {
            insertItem.run(orderId, item.productId, item.name, item.price, item.qty);
        }

        const insertTimeline = db.prepare(
            'INSERT INTO order_timeline (orderId, status, date, completed, sortOrder) VALUES (?, ?, ?, ?, ?)'
        );
        const now = new Date().toISOString();
        insertTimeline.run(orderId, 'Order Placed', now, 1, 1);
        insertTimeline.run(orderId, 'Processing', '', 0, 2);
        insertTimeline.run(orderId, 'Shipped', '', 0, 3);
        insertTimeline.run(orderId, 'Delivered', '', 0, 4);

        // Auto-export to Excel
        try {
            await appendOrderToExcel({
                orderId, date: now,
                customerName: customer.firstName + ' ' + customer.lastName,
                email: customer.email, phone: customer.phone || '',
                address: `${customer.address}, ${customer.city}, ${customer.postalCode}, ${customer.country}`,
                items, subtotal, shipping, total,
                paymentId: 'N/A', paymentStatus: 'Pending'
            });
        } catch (e) { /* ignore */ }

        console.log(`  ✨ New order placed: ${orderId} — $${total.toFixed(2)}`);

        res.json({ orderId, status: 'confirmed', message: 'Order placed successfully' });
    } catch (err) {
        console.error('Order error:', err);
        res.status(500).json({ error: 'Failed to place order' });
    }
});

// Get Order by ID
app.get('/api/orders/:orderId', (req, res) => {
    try {
        const { orderId } = req.params;

        const order = db.prepare('SELECT * FROM orders WHERE orderId = ?').get(orderId);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        const items = db.prepare('SELECT * FROM order_items WHERE orderId = ?').all(orderId);
        const timeline = db.prepare('SELECT * FROM order_timeline WHERE orderId = ? ORDER BY sortOrder').all(orderId);

        res.json({
            orderId: order.orderId,
            customer: {
                firstName: order.customerFirstName,
                lastName: order.customerLastName,
                email: order.customerEmail,
                phone: order.customerPhone
            },
            items: items.map(i => ({
                productId: i.productId,
                name: i.productName,
                price: i.price,
                qty: i.qty
            })),
            subtotal: order.subtotal,
            shipping: order.shipping,
            total: order.total,
            status: order.status,
            date: order.createdAt,
            paymentId: order.paymentId || '',
            timeline: timeline.map(t => ({
                status: t.status,
                date: t.date || '',
                completed: !!t.completed
            }))
        });
    } catch (err) {
        console.error('Get order error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all orders
app.get('/api/orders', (req, res) => {
    try {
        const { email } = req.query;
        let orders;
        if (email) {
            orders = db.prepare('SELECT * FROM orders WHERE customerEmail = ? ORDER BY createdAt DESC').all(email);
        } else {
            orders = db.prepare('SELECT * FROM orders ORDER BY createdAt DESC LIMIT 50').all();
        }
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// ============================================
// RAZORPAY CONFIG FOR FRONTEND
// ============================================
app.get('/api/payment/config', (req, res) => {
    res.json({
        razorpayEnabled,
        keyId: razorpayEnabled ? RAZORPAY_KEY_ID : 'rzp_test_DEMO',
        demoMode: !razorpayEnabled
    });
});

// ============================================
// CONTACT MESSAGE
// ============================================
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        db.prepare('INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)').run(name, email, subject || 'General', message);
        res.json({ success: true, message: 'Message received' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// ============================================
// NEWSLETTER
// ============================================
app.post('/api/newsletter', (req, res) => {
    try {
        const { email } = req.body;
        db.prepare('INSERT OR IGNORE INTO newsletter (email) VALUES (?)').run(email);
        res.json({ success: true, message: 'Subscribed successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// ============================================
// PRODUCTS
// ============================================
const PRODUCTS = require('./data');

app.get('/api/products', (req, res) => {
    res.json(PRODUCTS);
});

app.get('/api/products/:id', (req, res) => {
    const product = PRODUCTS.find(p => p.id === parseInt(req.params.id));
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ error: 'Product not found' });
    }
});

// ============================================
// SERVE FRONTEND
// ============================================
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res, next) => {
    if (req.path.endsWith('.html')) {
        const filePath = path.join(__dirname, req.path);
        return res.sendFile(filePath, (err) => {
            if (err) next();
        });
    }
    next();
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
    console.log('');
    console.log('  🕯️  Lofe Candles Server');
    console.log('  ───────────────────────');
    console.log(`  ✨ Running at http://localhost:${PORT}`);
    console.log(`  📦 Database: lofe_candles.db`);
    console.log(`  📊 Excel: lofe_orders.xlsx`);
    console.log(`  🔌 API: http://localhost:${PORT}/api`);
    console.log(`  💳 Razorpay: ${razorpayEnabled ? '✅ LIVE' : '⚠️  Demo Mode (set RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET)'}`);
    console.log('');
});
