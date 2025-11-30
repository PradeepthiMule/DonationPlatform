// Admin Dashboard JavaScript
let currentUser = null;
let donationChart = null;
let userChart = null;

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initializeCharts();
    loadActivities();
    loadCampaigns();
    loadUsers();
    updateRealTimeStats();
});

function checkAuth() {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
        window.location.href = 'index.html';
        return;
    }
    
    currentUser = JSON.parse(userData);
    // For demo, allow any user to access admin dashboard
    document.getElementById('adminWelcome').textContent = `Welcome, ${currentUser.fullName}`;
}

function initializeCharts() {
    // Donation Trends Chart
    const donationCtx = document.getElementById('donationChart').getContext('2d');
    donationChart = new Chart(donationCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Donations (₹)',
                data: [120000, 190000, 300000, 500000, 200000, 300000],
                borderColor: '#e74c3c',
                backgroundColor: 'rgba(231, 76, 60, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + (value / 1000) + 'K';
                        }
                    }
                }
            }
        }
    });

    // User Distribution Chart
    const userCtx = document.getElementById('userChart').getContext('2d');
    userChart = new Chart(userCtx, {
        type: 'doughnut',
        data: {
            labels: ['Donors', 'Recipients', 'Logistics', 'Admins'],
            datasets: [{
                data: [1200, 800, 150, 25],
                backgroundColor: ['#3498db', '#e74c3c', '#f39c12', '#27ae60']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function loadActivities() {
    const activities = [
        {
            id: 1,
            type: 'donation',
            user: 'John Doe',
            action: 'Donated 10 winter jackets',
            time: '2 minutes ago',
            status: 'completed'
        },
        {
            id: 2,
            type: 'campaign',
            user: 'Admin',
            action: 'Created flood relief campaign',
            time: '15 minutes ago',
            status: 'active'
        },
        {
            id: 3,
            type: 'delivery',
            user: 'Logistics Team',
            action: 'Delivered supplies to shelter',
            time: '1 hour ago',
            status: 'completed'
        },
        {
            id: 4,
            type: 'request',
            user: 'Mary Smith',
            action: 'Requested emergency food supplies',
            time: '2 hours ago',
            status: 'pending'
        },
        {
            id: 5,
            type: 'user',
            user: 'System',
            action: 'New user registration',
            time: '3 hours ago',
            status: 'completed'
        }
    ];

    const activitiesTable = document.getElementById('activitiesTable');
    activitiesTable.innerHTML = activities.map(activity => {
        const iconClass = {
            donation: 'fas fa-gift',
            campaign: 'fas fa-bullhorn',
            delivery: 'fas fa-truck',
            request: 'fas fa-hand-paper',
            user: 'fas fa-user-plus'
        }[activity.type];

        const statusColor = {
            completed: '#27ae60',
            active: '#3498db',
            pending: '#f39c12'
        }[activity.status];

        return `
            <div class="table-row">
                <div style="display: flex; align-items: center;">
                    <i class="${iconClass}" style="margin-right: 0.5rem; color: ${statusColor};"></i>
                    ${activity.action}
                </div>
                <div>${activity.user}</div>
                <div>${activity.time}</div>
                <div>
                    <span style="color: ${statusColor}; font-weight: 600;">
                        ${activity.status.toUpperCase()}
                    </span>
                </div>
                <div>
                    <button class="btn-secondary" style="padding: 0.25rem 0.5rem; font-size: 0.8rem;">
                        View
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function loadCampaigns() {
    const campaigns = [
        {
            id: 1,
            title: "Flood Relief - Kerala",
            description: "Emergency supplies for flood victims",
            image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=200&fit=crop",
            target: 100000,
            raised: 65000,
            status: "active",
            urgency: "high",
            endDate: "2024-02-15"
        },
        {
            id: 2,
            title: "Winter Clothing Drive",
            description: "Warm clothes for homeless shelters",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
            target: 50000,
            raised: 32000,
            status: "active",
            urgency: "medium",
            endDate: "2024-03-01"
        },
        {
            id: 3,
            title: "School Supplies Drive",
            description: "Educational materials for rural schools",
            image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=300&h=200&fit=crop",
            target: 75000,
            raised: 75000,
            status: "completed",
            urgency: "low",
            endDate: "2024-01-30"
        }
    ];

    const campaignsContainer = document.getElementById('adminCampaigns');
    campaignsContainer.innerHTML = campaigns.map(campaign => {
        const progressPercentage = (campaign.raised / campaign.target) * 100;
        const urgencyColor = {
            high: '#e74c3c',
            medium: '#f39c12',
            low: '#27ae60'
        }[campaign.urgency];

        const statusColor = {
            active: '#3498db',
            completed: '#27ae60',
            paused: '#f39c12'
        }[campaign.status];

        return `
            <div class="campaign-card fade-in">
                <img src="${campaign.image}" alt="${campaign.title}" class="campaign-image">
                <div class="campaign-content">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                        <h3 class="campaign-title">${campaign.title}</h3>
                        <span style="background: ${statusColor}; color: white; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.7rem; font-weight: 600;">
                            ${campaign.status.toUpperCase()}
                        </span>
                    </div>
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
                    <div style="margin: 1rem 0;">
                        <span style="color: ${urgencyColor}; font-weight: bold; font-size: 0.8rem;">
                            ${campaign.urgency.toUpperCase()} PRIORITY
                        </span>
                        <span style="color: #666; font-size: 0.8rem; margin-left: 1rem;">
                            Ends: ${new Date(campaign.endDate).toLocaleDateString()}
                        </span>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn-primary" style="flex: 1;" onclick="editCampaign(${campaign.id})">
                            Edit
                        </button>
                        <button class="btn-secondary" style="flex: 1;" onclick="viewCampaignDetails(${campaign.id})">
                            Details
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function loadUsers() {
    const users = [
        {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            type: 'donor',
            joinDate: '2024-01-15',
            donations: 12,
            status: 'active'
        },
        {
            id: 2,
            name: 'Mary Smith',
            email: 'mary@example.com',
            type: 'recipient',
            joinDate: '2024-01-10',
            requests: 3,
            status: 'active'
        },
        {
            id: 3,
            name: 'Mike Johnson',
            email: 'mike@example.com',
            type: 'logistics',
            joinDate: '2024-01-05',
            deliveries: 45,
            status: 'active'
        },
        {
            id: 4,
            name: 'Sarah Wilson',
            email: 'sarah@example.com',
            type: 'donor',
            joinDate: '2024-01-20',
            donations: 8,
            status: 'inactive'
        }
    ];

    const usersTable = document.getElementById('usersTable');
    usersTable.innerHTML = users.map(user => {
        const typeColor = {
            donor: '#3498db',
            recipient: '#e74c3c',
            logistics: '#f39c12',
            admin: '#27ae60'
        }[user.type];

        const statusColor = user.status === 'active' ? '#27ae60' : '#95a5a6';

        return `
            <div class="table-row">
                <div>
                    <div style="font-weight: 600;">${user.name}</div>
                    <div style="font-size: 0.8rem; color: #666;">${user.email}</div>
                </div>
                <div>
                    <span style="background: ${typeColor}; color: white; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.7rem; font-weight: 600;">
                        ${user.type.toUpperCase()}
                    </span>
                </div>
                <div>${new Date(user.joinDate).toLocaleDateString()}</div>
                <div>${user.donations || user.requests || user.deliveries || 0}</div>
                <div>
                    <span style="color: ${statusColor}; font-weight: 600;">
                        ${user.status.toUpperCase()}
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

function updateRealTimeStats() {
    // Simulate real-time updates
    setInterval(() => {
        const statValues = document.querySelectorAll('.stat-value');
        
        // Update random stats slightly
        const currentUsers = parseInt(statValues[0].textContent.replace(',', ''));
        const currentDonations = parseInt(statValues[1].textContent.replace(',', ''));
        const currentDeliveries = parseInt(statValues[3].textContent);
        
        if (Math.random() > 0.7) {
            statValues[0].textContent = (currentUsers + Math.floor(Math.random() * 3)).toLocaleString();
        }
        
        if (Math.random() > 0.8) {
            statValues[1].textContent = (currentDonations + Math.floor(Math.random() * 5)).toLocaleString();
        }
        
        if (Math.random() > 0.9) {
            statValues[3].textContent = currentDeliveries + Math.floor(Math.random() * 2);
        }
    }, 5000);
}

function createCampaign() {
    document.getElementById('campaignModal').style.display = 'block';
}

function closeCampaignModal() {
    document.getElementById('campaignModal').style.display = 'none';
}

function handleCampaignCreation(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const campaignData = {
        title: formData.get('campaignTitle'),
        type: formData.get('campaignType'),
        description: formData.get('campaignDescription'),
        targetAmount: formData.get('targetAmount'),
        endDate: formData.get('endDate'),
        location: formData.get('location'),
        urgency: formData.get('urgency'),
        image: formData.get('campaignImage')
    };

    // Simulate campaign creation
    setTimeout(() => {
        alert('Campaign created successfully!');
        closeCampaignModal();
        loadCampaigns(); // Refresh campaigns
    }, 1000);
}

function editCampaign(campaignId) {
    alert(`Editing campaign ${campaignId}`);
    // Open edit modal with pre-filled data
}

function viewCampaignDetails(campaignId) {
    alert(`Viewing details for campaign ${campaignId}`);
    // Show detailed campaign analytics
}

function manageUsers() {
    alert('Opening user management panel...');
    // Could open a detailed user management interface
}

function viewReports() {
    // Generate and show comprehensive reports
    const reportData = {
        totalDonations: '₹2.4M',
        totalUsers: '2,847',
        successRate: '94.2%',
        avgDeliveryTime: '2.3 days'
    };

    const reportHTML = `
        <div class="modal" style="display: block;">
            <div class="modal-content large-modal">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2>Platform Reports</h2>
                <div class="admin-stats">
                    <div class="stat-card">
                        <div class="stat-value">${reportData.totalDonations}</div>
                        <div class="stat-label">Total Donations Value</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${reportData.totalUsers}</div>
                        <div class="stat-label">Total Users</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${reportData.successRate}</div>
                        <div class="stat-label">Success Rate</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${reportData.avgDeliveryTime}</div>
                        <div class="stat-label">Avg Delivery Time</div>
                    </div>
                </div>
                <div style="margin-top: 2rem;">
                    <button class="btn-primary">Download Full Report</button>
                    <button class="btn-secondary">Export Data</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', reportHTML);
}

function emergencyAlert() {
    const alertHTML = `
        <div class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2 style="color: #e74c3c;">Emergency Alert System</h2>
                <form onsubmit="sendEmergencyAlert(event)">
                    <div class="form-group">
                        <label for="alertTitle">Alert Title</label>
                        <input type="text" id="alertTitle" name="alertTitle" required>
                    </div>
                    <div class="form-group">
                        <label for="alertMessage">Alert Message</label>
                        <textarea id="alertMessage" name="alertMessage" rows="4" required></textarea>
                    </div>
                    <div class="form-group">
                        <label for="alertType">Alert Type</label>
                        <select id="alertType" name="alertType" required>
                            <option value="natural-disaster">Natural Disaster</option>
                            <option value="emergency-need">Emergency Need</option>
                            <option value="urgent-request">Urgent Request</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="targetUsers">Target Users</label>
                        <select id="targetUsers" name="targetUsers" required>
                            <option value="all">All Users</option>
                            <option value="donors">Donors Only</option>
                            <option value="logistics">Logistics Only</option>
                            <option value="nearby">Nearby Users</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-primary btn-large" style="background: #e74c3c;">
                        Send Emergency Alert
                    </button>
                </form>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', alertHTML);
}

function sendEmergencyAlert(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const alertData = {
        title: formData.get('alertTitle'),
        message: formData.get('alertMessage'),
        type: formData.get('alertType'),
        targetUsers: formData.get('targetUsers')
    };

    // Simulate sending alert
    setTimeout(() => {
        alert('Emergency alert sent successfully to all targeted users!');
        event.target.closest('.modal').remove();
    }, 1000);
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}