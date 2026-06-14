const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const dbFile = path.join(__dirname, 'db.json');

// Initialize JSON database
if (!fs.existsSync(dbFile)) {
    fs.writeFileSync(dbFile, JSON.stringify({ bookings: [], contacts: [] }, null, 2));
}

function readDb() {
    const data = fs.readFileSync(dbFile);
    return JSON.parse(data);
}

function writeDb(data) {
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));
}

// API Routes

// Seat Booking Endpoint
app.post('/api/book-seat', (req, res) => {
    const { name, email, phone, plan, shift, date } = req.body;
    
    if (!name || !email || !phone || !plan || !shift || !date) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const db = readDb();
        const id = db.bookings.length > 0 ? db.bookings[db.bookings.length - 1].id + 1 : 1;
        const newBooking = { id, name, email, phone, plan, shift, date, timestamp: new Date().toISOString() };
        db.bookings.push(newBooking);
        writeDb(db);
        
        res.status(201).json({ message: 'Seat booking request received successfully!', id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to process booking' });
    }
});

// Contact Us Endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const db = readDb();
        const id = db.contacts.length > 0 ? db.contacts[db.contacts.length - 1].id + 1 : 1;
        const newContact = { id, name, email, message, timestamp: new Date().toISOString() };
        db.contacts.push(newContact);
        writeDb(db);
        
        res.status(201).json({ message: 'Message sent successfully!', id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// Fallback for SPA if needed
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
