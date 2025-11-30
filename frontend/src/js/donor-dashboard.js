// Donor Dashboard JavaScript
let donorMap = null;
let currentUser = null;

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initializeDonorDashboard();
    loadDonations();
    loadActiveCampaigns();
    initializeDonationMap();
});

function checkAuth() {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
        window.location.href = 'index.html';
        return;
    }
    
    currentUser = JSON.parse(userData);
    document.getElementById('userWelcome').textContent = `Welcome, ${currentUser.fullName}`;
}

function initializeDonorDashboard() {
    // Initialize dashboard with user-specific data
    updateDashboardStats();
}

function updateDashboardStats() {
    // Simulate real-time stats updates
    const stats = {
        totalDonations: Math.floor(Math.random() * 50) + 20,
        peopleHelped: Math.floor(Math.random() * 200) + 100,
        impactScore: (Math.random() * 2 + 3).toFixed(1)
    };
    
    document.querySelector('.stat-number').textContent = stats.totalDonations;
    document.querySelectorAll('.stat-number')[1].textContent = stats.peopleHelped;
    document.querySelectorAll('.stat-number')[2].textContent = stats.impactScore;
}

function loadDonations() {
    const donations = [
        {
            id: 1,
            itemName: "Winter Jackets",
            category: "clothing",
            quantity: 5,
            status: "delivered",
            date: "2024-01-15",
            recipient: "Delhi Shelter Home",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=80&h=80&fit=crop"
        },
        {
            id: 2,
            itemName: "Rice Bags",
            category: "food",
            quantity: 10,
            status: "collected",
            date: "2024-01-18",
            recipient: "Community Kitchen",
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=80&h=80&fit=crop"
        },
        {
            id: 3,
            itemName: "School Books",
            category: "educational",
            quantity: 20,
            status: "pending",
            date: "2024-01-20",
            recipient: "Rural School Project",
            image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=80&h=80&fit=crop"
        }
    ];

    const donationsList = document.getElementById('donationsList');
    donationsList.innerHTML = donations.map(donation => `
        <div class="donation-item fade-in">
            <img src="${donation.image}" alt="${donation.itemName}" class="donation-image">
            <div class="donation-details">
                <div class="donation-title">${donation.itemName}</div>
                <div class="donation-meta">
                    Quantity: ${donation.quantity} | Date: ${new Date(donation.date).toLocaleDateString()}
                    <br>Recipient: ${donation.recipient}
                </div>
            </div>
            <div class="donation-status status-${donation.status}">
                ${donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
            </div>
            <button class="btn-secondary" onclick="trackDonation(${donation.id})" style="margin-left: 1rem; padding: 0.5rem 1rem;">
                <i class="fas fa-map-marker-alt"></i> Track
            </button>
        </div>
    `).join('');
}

function loadActiveCampaigns() {
    const campaigns = [
        {
            id: 1,
            title: "Flood Relief - Kerala",
            description: "Emergency supplies needed for flood victims",
            image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=200&fit=crop",
            progress: 65,
            target: 100000,
            raised: 65000,
            urgency: "high"
        },
        {
            id: 2,
            title: "Winter Clothing Drive",
            description: "Warm clothes for homeless shelters",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
            progress: 45,
            target: 50000,
            raised: 22500,
            urgency: "medium"
        }
    ];

    const campaignsContainer = document.getElementById('activeCampaigns');
    campaignsContainer.innerHTML = campaigns.map(campaign => `
        <div class="campaign-card fade-in">
            <img src="${campaign.image}" alt="${campaign.title}" class="campaign-image">
            <div class="campaign-content">
                <h3 class="campaign-title">${campaign.title}</h3>
                <p class="campaign-description">${campaign.description}</p>
                <div class="campaign-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${campaign.progress}%"></div>
                    </div>
                </div>
                <div class="campaign-stats">
                    <span>₹${campaign.raised.toLocaleString()} raised</span>
                    <span>₹${campaign.target.toLocaleString()} goal</span>
                </div>
                <button class="btn-primary" style="width: 100%; margin-top: 1rem;" 
                        onclick="donateToCampaign(${campaign.id})">
                    Contribute
                </button>
            </div>
        </div>
    `).join('');
}

function initializeDonationMap() {
    donorMap = L.map('donationMap').setView([28.6139, 77.2090], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(donorMap);

    // Add donation locations
    const donationPoints = [
        { lat: 28.6139, lng: 77.2090, title: "Your Donation", type: "Winter Jackets", status: "delivered" },
        { lat: 28.5355, lng: 77.3910, title: "Pickup Point", type: "Rice Bags", status: "collected" },
        { lat: 28.4595, lng: 77.0266, title: "Distribution Center", type: "School Books", status: "pending" }
    ];

    donationPoints.forEach(point => {
        const color = point.status === 'delivered' ? 'green' : 
                     point.status === 'collected' ? 'orange' : 'red';
        
        const marker = L.circleMarker([point.lat, point.lng], {
            color: color,
            fillColor: color,
            fillOpacity: 0.7,
            radius: 8
        }).addTo(donorMap);
        
        marker.bindPopup(`<b>${point.title}</b><br>${point.type}<br>Status: ${point.status}`);
    });
}

function showDonateModal() {
    document.getElementById('donateModal').style.display = 'block';
}

function closeDonateModal() {
    document.getElementById('donateModal').style.display = 'none';
}

function handleDonation(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const donationData = {
        itemCategory: formData.get('itemCategory'),
        itemName: formData.get('itemName'),
        quantity: formData.get('quantity'),
        condition: formData.get('condition'),
        description: formData.get('description'),
        donationReason: formData.get('donationReason'),
        pickupLocation: formData.get('pickupLocation'),
        availability: formData.get('availability'),
        images: formData.getAll('itemImages')
    };

    // Simulate donation submission
    setTimeout(() => {
        alert('Donation submitted successfully! We will contact you soon for pickup.');
        closeDonateModal();
        loadDonations(); // Refresh donations list
        updateDashboardStats(); // Update stats
    }, 1000);
}

function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            
            // Reverse geocoding (simplified)
            document.getElementById('pickupLocation').value = `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
        }, function(error) {
            alert('Unable to get your location. Please enter manually.');
        });
    } else {
        alert('Geolocation is not supported by this browser.');
    }
}

function showEmergencyDonation() {
    showDonateModal();
    // Pre-fill form for emergency donation
    document.getElementById('itemCategory').value = 'food';
    document.getElementById('availability').value = 'anytime';
    document.getElementById('donationReason').value = 'Emergency relief donation';
}

function viewNearbyRequests() {
    // Show nearby requests modal or redirect to requests page
    const requests = [
        {
            id: 1,
            title: "Urgent: Food for Flood Victims",
            description: "Need immediate food supplies for 50 families affected by recent floods",
            location: "2.5 km away",
            urgency: "high",
            images: ["https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=60&h=60&fit=crop"],
            requester: "Relief Committee"
        },
        {
            id: 2,
            title: "Winter Clothes Needed",
            description: "Warm clothing required for homeless shelter residents",
            location: "4.1 km away",
            urgency: "medium",
            images: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=60&h=60&fit=crop"],
            requester: "City Shelter"
        }
    ];

    const requestsHTML = requests.map(request => `
        <div class="request-card">
            <div class="request-header">
                <div>
                    <div class="request-title">${request.title}</div>
                    <div class="urgency-badge urgency-${request.urgency}">
                        ${request.urgency.toUpperCase()} PRIORITY
                    </div>
                </div>
            </div>
            <div class="request-description">${request.description}</div>
            <div class="request-images">
                ${request.images.map(img => `<img src="${img}" class="request-image">`).join('')}
            </div>
            <div class="request-location">
                <i class="fas fa-map-marker-alt"></i>
                ${request.location} | By: ${request.requester}
            </div>
            <div class="request-actions">
                <button class="btn-primary" onclick="respondToRequest(${request.id})">Donate to This</button>
                <button class="btn-secondary" onclick="viewRequestDetails(${request.id})">View Details</button>
            </div>
        </div>
    `).join('');

    // Create and show requests modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content large-modal">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2>Nearby Requests</h2>
            <div style="max-height: 500px; overflow-y: auto;">
                ${requestsHTML}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function respondToRequest(requestId) {
    showDonateModal();
    // Pre-fill some fields based on request
    document.getElementById('donationReason').value = `Responding to request #${requestId}`;
}

function viewRequestDetails(requestId) {
    alert(`Viewing details for request #${requestId}`);
}

function donateToCampaign(campaignId) {
    showDonateModal();
    document.getElementById('donationReason').value = `Contributing to campaign #${campaignId}`;
}

function trackDonation(donationId) {
    const trackingData = {
        1: {
            itemName: "Winter Jackets",
            currentLocation: "Delhi Distribution Center",
            status: "Delivered",
            timeline: [
                { time: "2024-01-15 10:00 AM", event: "Item picked up from donor", location: "Donor's Home", lat: 28.6139, lng: 77.2090 },
                { time: "2024-01-15 12:30 PM", event: "Arrived at sorting center", location: "Central Warehouse", lat: 28.5355, lng: 77.3910 },
                { time: "2024-01-15 3:00 PM", event: "Out for delivery", location: "On Route", lat: 28.4595, lng: 77.0266 },
                { time: "2024-01-15 5:30 PM", event: "Delivered successfully", location: "Delhi Shelter Home", lat: 28.7041, lng: 77.1025 }
            ]
        },
        2: {
            itemName: "Rice Bags",
            currentLocation: "In Transit to Community Kitchen",
            status: "Collected",
            timeline: [
                { time: "2024-01-18 9:00 AM", event: "Item picked up from donor", location: "Donor's Home", lat: 28.6139, lng: 77.2090 },
                { time: "2024-01-18 11:00 AM", event: "Quality check completed", location: "Central Warehouse", lat: 28.5355, lng: 77.3910 },
                { time: "2024-01-18 2:00 PM", event: "Currently in transit", location: "On Route", lat: 28.4800, lng: 77.1500 }
            ]
        },
        3: {
            itemName: "School Books",
            currentLocation: "Awaiting Pickup",
            status: "Pending",
            timeline: [
                { time: "2024-01-20 8:00 AM", event: "Donation registered", location: "System", lat: 28.6139, lng: 77.2090 },
                { time: "2024-01-20 10:00 AM", event: "Pickup scheduled", location: "Donor's Home", lat: 28.6139, lng: 77.2090 }
            ]
        }
    };

    const tracking = trackingData[donationId];
    if (!tracking) {
        alert('Tracking information not available');
        return;
    }

    const trackingHTML = `
        <div class="modal" style="display: block;">
            <div class="modal-content large-modal">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2>Track Donation: ${tracking.itemName}</h2>
                
                <div style="margin: 2rem 0;">
                    <div class="dashboard-card">
                        <h3>Current Status</h3>
                        <div style="display: flex; align-items: center; gap: 1rem; margin: 1rem 0;">
                            <i class="fas fa-map-marker-alt" style="color: var(--primary-color); font-size: 1.5rem;"></i>
                            <div>
                                <div style="font-weight: 600;">${tracking.currentLocation}</div>
                                <div style="color: #666;">Status: ${tracking.status}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="margin: 2rem 0;">
                    <h3>Live Tracking Map</h3>
                    <div id="trackingMap" style="height: 300px; border-radius: 8px; margin: 1rem 0;"></div>
                </div>

                <div style="margin: 2rem 0;">
                    <h3>Delivery Timeline</h3>
                    <div style="max-height: 300px; overflow-y: auto;">
                        ${tracking.timeline.map((event, index) => `
                            <div style="display: flex; align-items: center; padding: 1rem; border-left: 3px solid ${index === tracking.timeline.length - 1 ? 'var(--primary-color)' : '#ddd'}; margin-bottom: 1rem; background: ${index === tracking.timeline.length - 1 ? '#f8f9fa' : 'transparent'};">
                                <div style="margin-right: 1rem;">
                                    <i class="fas ${index === tracking.timeline.length - 1 ? 'fa-check-circle' : 'fa-clock'}" style="color: ${index === tracking.timeline.length - 1 ? 'var(--success-color)' : '#666'};"></i>
                                </div>
                                <div>
                                    <div style="font-weight: 600;">${event.event}</div>
                                    <div style="color: #666; font-size: 0.9rem;">${event.time}</div>
                                    <div style="color: #666; font-size: 0.9rem;">
                                        <i class="fas fa-map-marker-alt"></i> ${event.location}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div style="text-align: center; margin-top: 2rem;">
                    <button class="btn-primary" onclick="shareTracking(${donationId})">Share Tracking Link</button>
                    <button class="btn-secondary" onclick="this.parentElement.parentElement.parentElement.remove()">Close</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', trackingHTML);
    
    // Initialize tracking map
    setTimeout(() => {
        const trackingMap = L.map('trackingMap').setView([tracking.timeline[tracking.timeline.length - 1].lat, tracking.timeline[tracking.timeline.length - 1].lng], 12);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(trackingMap);

        // Add route markers
        tracking.timeline.forEach((event, index) => {
            const color = index === tracking.timeline.length - 1 ? 'red' : 'blue';
            const marker = L.circleMarker([event.lat, event.lng], {
                color: color,
                fillColor: color,
                fillOpacity: 0.7,
                radius: index === tracking.timeline.length - 1 ? 10 : 6
            }).addTo(trackingMap);
            
            marker.bindPopup(`<b>${event.event}</b><br>${event.time}<br>${event.location}`);
        });

        // Draw route line
        const routeCoords = tracking.timeline.map(event => [event.lat, event.lng]);
        L.polyline(routeCoords, { color: 'var(--primary-color)', weight: 3 }).addTo(trackingMap);
    }, 100);
}

function shareTracking(donationId) {
    const trackingUrl = `${window.location.origin}/track/${donationId}`;
    navigator.clipboard.writeText(trackingUrl).then(() => {
        alert('Tracking link copied to clipboard!');
    }).catch(() => {
        alert(`Tracking URL: ${trackingUrl}`);
    });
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