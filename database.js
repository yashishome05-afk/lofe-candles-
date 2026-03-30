/* ============================================
   LOFE CANDLES - DATABASE SETUP (SQLite)
   ============================================ */

const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'lofe_candles.db');

function initDatabase() {
    const db = new Database(DB_PATH);

    // Enable WAL mode for performance
    db.pragma('journal_mode = WAL');

    // Create tables
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            firstName TEXT NOT NULL,
            lastName TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            createdAt TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            orderId TEXT UNIQUE NOT NULL,
            userId INTEGER,
            customerFirstName TEXT,
            customerLastName TEXT,
            customerEmail TEXT NOT NULL,
            customerPhone TEXT,
            shippingAddress TEXT NOT NULL,
            shippingCity TEXT NOT NULL,
            shippingPostal TEXT NOT NULL,
            shippingCountry TEXT NOT NULL,
            subtotal REAL NOT NULL,
            shipping REAL NOT NULL DEFAULT 0,
            total REAL NOT NULL,
            status TEXT DEFAULT 'confirmed',
            paymentId TEXT,
            razorpayOrderId TEXT,
            createdAt TEXT DEFAULT (datetime('now')),
            FOREIGN KEY (userId) REFERENCES users(id)
        );

        -- Migration: Add columns if they don't exist
        -- Note: SQLite ALTER TABLE doesn't support IF NOT EXISTS for columns directly,
        -- so we just try/catch these in JS or trust CREATE TABLE for new DBs.
    `);

    // Migration for existing databases
    try {
        db.prepare("ALTER TABLE orders ADD COLUMN paymentId TEXT").run();
    } catch (e) { /* Column might already exist */ }
    try {
        db.prepare("ALTER TABLE orders ADD COLUMN razorpayOrderId TEXT").run();
    } catch (e) { /* Column might already exist */ }

    db.exec(`
        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            orderId TEXT NOT NULL,
            productId INTEGER NOT NULL,
            productName TEXT NOT NULL,
            price REAL NOT NULL,
            qty INTEGER NOT NULL DEFAULT 1,
            FOREIGN KEY (orderId) REFERENCES orders(orderId)
        );

        CREATE TABLE IF NOT EXISTS order_timeline (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            orderId TEXT NOT NULL,
            status TEXT NOT NULL,
            date TEXT,
            completed INTEGER DEFAULT 0,
            sortOrder INTEGER DEFAULT 0,
            FOREIGN KEY (orderId) REFERENCES orders(orderId)
        );

        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT,
            message TEXT NOT NULL,
            createdAt TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS newsletter (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            createdAt TEXT DEFAULT (datetime('now'))
        );
    `);

    return db;
}

module.exports = { initDatabase, DB_PATH };
