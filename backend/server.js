const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// In-memory data storage (replace with database in production)
let users = [];
let donations = [];
let campaigns = [];
let requests = [];

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Auth routes
app.post('/api/auth/signup', (req, res) => {
    const { fullName, email, phone, userType, password } = req.body;
    
    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    
    const newUser = {
        id: users.length + 1,
        fullName,
        email,
        phone,
        userType,
        password, // In production, hash this password
        createdAt: new Date()
    };
    
    users.push(newUser);
    res.status(201).json({ message: 'User created successfully', userId: newUser.id });
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // In production, generate JWT token
    const token = `token_${user.id}_${Date.now()}`;
    
    res.json({
        message: 'Login successful',
        token,
        user: {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            userType: user.userType
        }
    });
});

// Campaign routes
app.get('/api/campaigns', (req, res) => {
    res.json(campaigns);
});

app.post('/api/campaigns', (req, res) => {
    const { title, description, targetAmount, location, urgency, type } = req.body;
    
    const newCampaign = {
        id: campaigns.length + 1,
        title,
        description,
        targetAmount,
        raisedAmount: 0,
        location,
        urgency,
        type,
        status: 'active',
        createdAt: new Date()
    };
    
    campaigns.push(newCampaign);
    res.status(201).json({ message: 'Campaign created successfully', campaign: newCampaign });
});

// Donation routes
app.post('/api/donations', (req, res) => {
    const { itemCategory, itemName, quantity, condition, description, pickupLocation, donorId } = req.body;
    
    const newDonation = {
        id: donations.length + 1,
        itemCategory,
        itemName,
        quantity,
        condition,
        description,
        pickupLocation,
        donorId,
        status: 'pending',
        createdAt: new Date()
    };
    
    donations.push(newDonation);
    res.status(201).json({ message: 'Donation submitted successfully', donation: newDonation });
});

app.get('/api/donations', (req, res) => {
    res.json(donations);
});

// Request routes
app.post('/api/requests', (req, res) => {
    const { itemCategory, itemName, quantity, urgency, reason, deliveryLocation, recipientId } = req.body;
    
    const newRequest = {
        id: requests.length + 1,
        itemCategory,
        itemName,
        quantity,
        urgency,
        reason,
        deliveryLocation,
        recipientId,
        status: 'pending',
        createdAt: new Date()
    };
    
    requests.push(newRequest);
    res.status(201).json({ message: 'Request submitted successfully', request: newRequest });
});

app.get('/api/requests', (req, res) => {
    res.json(requests);
});

// Statistics routes
app.get('/api/stats', (req, res) => {
    const stats = {
        totalUsers: users.length,
        totalDonations: donations.length,
        totalCampaigns: campaigns.length,
        totalRequests: requests.length,
        activeDeliveries: Math.floor(Math.random() * 20) + 5
    };
    
    res.json(stats);
});

// Emergency alert route
app.post('/api/emergency-alert', (req, res) => {
    const { title, message, type, targetUsers } = req.body;
    
    // In production, send notifications to users
    console.log(`Emergency Alert: ${title} - ${message}`);
    
    res.json({ message: 'Emergency alert sent successfully' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Frontend available at: http://localhost:${PORT}`);
});

module.exports = app;