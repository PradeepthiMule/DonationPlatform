// Global variables
let currentUser = null;
let map = null;
let campaigns = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    loadCampaigns();
    checkAuthStatus();
});

// Authentication functions
function showAuthModal(type) {
    const modal = document.getElementById('authModal');
    const authContent = document.getElementById('authContent');
    
    if (type === 'login') {
        authContent.innerHTML = createLoginForm();
    } else if (type === 'signup') {
        authContent.innerHTML = createSignupForm();
    }
    
    modal.style.display = 'block';
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

function createLoginForm() {
    return `
        <div class="auth-form">
            <h2>Login to DonateConnect</h2>
            <form onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <div class="form-group">
                    <label for="loginUserType">Login as</label>
                    <select id="loginUserType" name="loginUserType" required>
                        <option value="">Select user type</option>
                        <option value="admin">Admin</option>
                        <option value="donor">Donor</option>
                        <option value="recipient">Recipient</option>
                        <option value="logistics">Logistics Coordinator</option>
                    </select>
                </div>
                <button type="submit" class="btn-primary" style="width: 100%;">Login</button>
            </form>
            <div class="auth-switch">
                <p>Don't have an account? <a href="#" onclick="showAuthModal('signup')">Sign up</a></p>
            </div>
        </div>
    `;
}

function createSignupForm() {
    return `
        <div class="auth-form">
            <h2>Join DonateConnect</h2>
            <form onsubmit="handleSignup(event)">
                <div class="form-group">
                    <label for="fullName">Full Name</label>
                    <input type="text" id="fullName" name="fullName" required>
                </div>
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" required>
                </div>
                <div class="form-group">
                    <label for="userType">I want to</label>
                    <select id="userType" name="userType" required>
                        <option value="">Select an option</option>
                        <option value="donor">Donate Items</option>
                        <option value="recipient">Request Help</option>
                        <option value="logistics">Coordinate Logistics</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <button type="submit" class="btn-primary" style="width: 100%;">Sign Up</button>
            </form>
            <div class="auth-switch">
                <p>Already have an account? <a href="#" onclick="showAuthModal('login')">Login</a></p>
            </div>
        </div>
    `;
}

async function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const loginData = {
        email: formData.get('email'),
        password: formData.get('password'),
        userType: formData.get('loginUserType')
    };

    // Simulate login for demo
    currentUser = {
        id: 1,
        fullName: "Demo User",
        email: loginData.email,
        userType: loginData.userType
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    closeAuthModal();
    redirectToDashboard(currentUser.userType);
}

async function handleSignup(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const signupData = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        userType: formData.get('userType'),
        password: formData.get('password')
    };

    // Simulate signup for demo
    alert('Account created successfully! Please login.');
    showAuthModal('login');
}

function redirectToDashboard(userType) {
    switch(userType) {
        case 'admin':
            window.location.href = 'admin-dashboard.html';
            break;
        case 'donor':
            window.location.href = 'donor-dashboard.html';
            break;
        case 'recipient':
            window.location.href = 'recipient-dashboard.html';
            break;
        case 'logistics':
            window.location.href = 'logistics-dashboard.html';
            break;
        default:
            console.error('Unknown user type:', userType);
    }
}

function checkAuthStatus() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateNavForLoggedInUser();
    }
}

function updateNavForLoggedInUser() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.innerHTML = `
        <a href="#home" class="nav-link">Home</a>
        <a href="#campaigns" class="nav-link">Campaigns</a>
        <a href="#about" class="nav-link">About</a>
        <span class="nav-link">Welcome, ${currentUser.fullName}</span>
        <button class="btn-primary" onclick="redirectToDashboard('${currentUser.userType}')">Dashboard</button>
        <button class="btn-secondary" onclick="logout()">Logout</button>
    `;
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.reload();
}

// Map initialization
function initializeMap() {
    map = L.map('map').setView([28.6139, 77.2090], 10);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const donationLocations = [
        { lat: 28.6139, lng: 77.2090, title: "Central Delhi Relief Center", type: "Food & Clothing" },
        { lat: 28.5355, lng: 77.3910, title: "Noida Distribution Point", type: "Emergency Supplies" },
        { lat: 28.4595, lng: 77.0266, title: "Gurgaon Aid Station", type: "Medical Supplies" }
    ];

    donationLocations.forEach(location => {
        const marker = L.marker([location.lat, location.lng]).addTo(map);
        marker.bindPopup(`<b>${location.title}</b><br>${location.type}`);
    });
}

function loadCampaigns() {
    campaigns = [
        {
            id: 1,
            title: "Flood Relief - Kerala",
            description: "Emergency supplies needed for flood victims in Kerala",
            image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=200&fit=crop",
            target: 100000,
            raised: 65000,
            location: "Kerala, India",
            urgency: "high"
        },
        {
            id: 2,
            title: "Winter Clothing Drive",
            description: "Warm clothes needed for homeless shelters",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop",
            target: 50000,
            raised: 32000,
            location: "Delhi, India",
            urgency: "medium"
        },
        {
            id: 3,
            title: "School Supplies for Rural Areas",
            description: "Books and stationery for underprivileged children",
            image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=200&fit=crop",
            target: 75000,
            raised: 45000,
            location: "Rajasthan, India",
            urgency: "low"
        }
    ];
    displayCampaigns();
}

function displayCampaigns() {
    const campaignsList = document.getElementById('campaignsList');
    
    campaignsList.innerHTML = campaigns.map(campaign => {
        const progressPercentage = (campaign.raised / campaign.target) * 100;
        const urgencyColor = campaign.urgency === 'high' ? '#e74c3c' : 
                           campaign.urgency === 'medium' ? '#f39c12' : '#27ae60';
        
        return `
            <div class="campaign-card fade-in">
                <img src="${campaign.image}" alt="${campaign.title}" class="campaign-image">
                <div class="campaign-content">
                    <h3 class="campaign-title">${campaign.title}</h3>
                    <p class="campaign-description">${campaign.description}</p>
                    <div class="campaign-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                        </div>
                    </div>
                    <div class="campaign-stats">
                        <span>₹${campaign.raised.toLocaleString()} raised</span>
                        <span>₹${campaign.target.toLocaleString()} goal</span>
                    </div>
                    <div style="margin-top: 1rem;">
                        <span style="color: ${urgencyColor}; font-weight: bold;">
                            ${campaign.urgency.toUpperCase()} PRIORITY
                        </span>
                    </div>
                    <button class="btn-primary" style="width: 100%; margin-top: 1rem;" 
                            onclick="donateToCampaign(${campaign.id})">
                        Donate Now
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function donateToCampaign(campaignId) {
    if (!currentUser) {
        showAuthModal('login');
        return;
    }
    
    window.location.href = `donate.html?campaign=${campaignId}`;
}

// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('authModal');
    if (event.target === modal) {
        closeAuthModal();
    }
}