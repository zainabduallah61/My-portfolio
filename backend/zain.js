require('dotenv').config(); // 1. Sab se upar ye line lazmi hai
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 2. MONGO_URI ab .env file se uthayein
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connect Ho Gaya Bhai!"))
    .catch(err => console.log("❌ DB Error:", err));

// Schema (Data Structure)
const messageSchema = new mongoose.Schema({
    name: String,
    email: String,
    subject: String,
    message: String,
    date: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

// Route to handle form submission
app.post('/contact', async (req, res) => {
    try {
        const newMessage = new Message(req.body);
        await newMessage.save();
        res.status(200).json({ success: true, message: "Data saved in DB!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 3. Port ko bhi dynamic rakhein (Deployment ke liye zaroori hai)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend Server running on port ${PORT}`));