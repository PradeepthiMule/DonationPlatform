// Logistics Dashboard JavaScript
let logisticsMap = null;
let currentUser = null;
let activeRoutes = [];
let deliveryMarkers = [];

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initializeLogisticsMap();
    loadActiveRoutes();
    loadInventory();
    loadDeliverySchedule();
    startRealTimeUpdates();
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

function initializeLogisticsMap() {
    logisticsMap = L.map('logisticsMap').setView([28.6139, 77.2090], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(logisticsMap);

    // Add delivery points and routes
    const deliveryPoints = [
        { lat: 28.6139, lng: 77.2090, title: "Warehouse", type: "warehouse", status: "base" },
        { lat: 28.5355, lng: 77.3910, title: "Delivery Point A", type: "delivery", status: "in-transit", driver: "John Doe" },
        { lat: 28.4595, lng: 77.0266, title: "Delivery Point B", type: "delivery", status: "completed", driver: "Jane Smith" },
        { lat: 28.7041, lng: 77.1025, title: "Pickup Point C", type: "pickup", status: "scheduled", driver: "Mike Johnson" },
        { lat: 28.5244, lng: 77.1855, title: "Emergency Delivery", type: "emergency", status: "urgent", driver: "Sarah Wilson" }
    ];

    deliveryPoints.forEach(point => {
        const color = {
            warehouse: '#2c3e50',
            delivery: point.status === 'completed' ? '#27ae60' : '#3498db',
            pickup: '#f39c12',
            emergency: '#e74c3c'
        }[point.type];

        const icon = {
            warehouse: 'warehouse',
            delivery: 'truck',
            pickup: 'hand-paper',
            emergency: 'ambulance'
        }[point.type];

        const marker = L.circleMarker([point.lat, point.lng], {
            color: color,
            fillColor: color,
            fillOpacity: 0.7,
            radius: point.type === 'warehouse' ? 12 : 8
        }).addTo(logisticsMap);

        const popupContent = `
            <b>${point.title}</b><br>
            Type: ${point.type}<br>
            Status: ${point.status}<br>
            
            ${point.driver ? `Driver: ${point.driver}` : ''}
        `;
        
        marker.bindPopup(popupContent);
        deliveryMarkers.push(marker);
    });

    // Add route lines
    const routes = [
        [[28.6139, 77.2090], [28.5355, 77.3910]], // Warehouse to Point A
        [[28.6139, 77.2090], [28.4595, 77.0266]], // Warehouse to Point B
        [[28.6139, 77.2090], [28.7041, 77.1025]]  // Warehouse to Point C
    ];

    routes.forEach((route, index) => {
        const colors = ['#3498db', '#27ae60', '#f39c12'];
        L.polyline(route, {
            color: colors[index % colors.length],
            weight: 3,
            opacity: 0.7
        }).addTo(logisticsMap);
    });
}

function loadActiveRoutes() {
    activeRoutes = [
        {
            id: 1,
            routeName: "Route A - North Delhi",
            driver: "John Doe",
            vehicle: "Truck - DL01AB1234",
            status: "in-transit",
            pickups: 3,
            deliveries: 2,
            estimatedCompletion: "2:30 PM",
            currentLocation: "Karol Bagh",
            progress: 65
        },
        {
            id: 2,
            routeName: "Route B - South Delhi",
            driver: "Jane Smith",
            vehicle: "Van - DL02CD5678",
            status: "completed",
            pickups: 2,
            deliveries: 4,
            completedAt: "1:45 PM",
            currentLocation: "Warehouse",
            progress: 100
        },
        {
            id: 3,
            routeName: "Emergency Route",
            driver: "Mike Johnson",
            vehicle: "Car - DL03EF9012",
            status: "scheduled",
            pickups: 1,
            deliveries: 1,
            scheduledStart: "3:00 PM",
            currentLocation: "Warehouse",
            progress: 0
        }
    ];

    const routesContainer = document.getElementById('activeRoutes');
    routesContainer.innerHTML = activeRoutes.map(route => {
        const statusColor = {
            'in-transit': '#3498db',
            'completed': '#27ae60',
            'scheduled': '#f39c12',
            'delayed': '#e74c3c'
        }[route.status];

        return `
            <div class="route-card fade-in">
                <div class="route-header">
                    <div>
                        <h3>${route.routeName}</h3>
                        <p style="color: #666; margin: 0.25rem 0;">Driver: ${route.driver}</p>
                        <p style="color: #666; margin: 0; font-size: 0.9rem;">${route.vehicle}</p>
                    </div>
                    <div class="route-status status-${route.status.replace('-', '')}" style="background: ${statusColor}20; color: ${statusColor};">
                        ${route.status.toUpperCase().replace('-', ' ')}
                    </div>
                </div>
                
                <div style="margin: 1rem 0;">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${route.progress}%; background: ${statusColor};"></div>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-top: 0.5rem;">
                        <span>Progress: ${route.progress}%</span>
                        <span>
                            ${route.estimatedCompletion ? `ETA: ${route.estimatedCompletion}` : 
                              route.completedAt ? `Completed: ${route.completedAt}` : 
                              `Starts: ${route.scheduledStart}`}
                        </span>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin: 1rem 0;">
                    <div style="text-align: center;">
                        <div style="font-weight: 600; color: #3498db;">${route.pickups}</div>
                        <div style="font-size: 0.8rem; color: #666;">Pickups</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-weight: 600; color: #e74c3c;">${route.deliveries}</div>
                        <div style="font-size: 0.8rem; color: #666;">Deliveries</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-weight: 600; color: #f39c12;">${route.currentLocation}</div>
                        <div style="font-size: 0.8rem; color: #666;">Current Location</div>
                    </div>
                </div>

                <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                    <button class="btn-secondary" onclick="trackRoute(${route.id})">Track Live</button>
                    <button class="btn-primary" onclick="viewRouteDetails(${route.id})">View Details</button>
                    ${route.status === 'scheduled' ? 
                        `<button class="btn-primary" onclick="startRoute(${route.id})">Start Route</button>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function loadInventory() {
    const inventory = [
        {
            id: 1,
            itemName: "Winter Blankets",
            category: "Household",
            quantity: 45,
            location: "Warehouse A",
            status: "available",
            lastUpdated: "2024-01-21"
        },
        {
            id: 2,
            itemName: "Canned Food",
            category: "Food",
            quantity: 120,
            location: "Warehouse B",
            status: "available",
            lastUpdated: "2024-01-21"
        },
        {
            id: 3,
            itemName: "Medical Supplies",
            category: "Medical",
            quantity: 25,
            location: "Warehouse A",
            status: "low-stock",
            lastUpdated: "2024-01-20"
        },
        {
            id: 4,
            itemName: "School Books",
            category: "Educational",
            quantity: 80,
            location: "Warehouse C",
            status: "available",
            lastUpdated: "2024-01-21"
        },
        {
            id: 5,
            itemName: "Baby Formula",
            category: "Food",
            quantity: 5,
            location: "Warehouse B",
            status: "critical",
            lastUpdated: "2024-01-21"
        }
    ];

    const inventoryTable = document.getElementById('inventoryTable');
    inventoryTable.innerHTML = inventory.map(item => {
        const statusColor = {
            available: '#27ae60',
            'low-stock': '#f39c12',
            critical: '#e74c3c',
            'out-of-stock': '#95a5a6'
        }[item.status];

        return `
            <div class="table-row">
                <div>
                    <div style="font-weight: 600;">${item.itemName}</div>
                    <div style="font-size: 0.8rem; color: #666;">${item.category}</div>
                </div>
                <div style="text-align: center; font-weight: 600;">${item.quantity}</div>
                <div>${item.location}</div>
                <div>
                    <span style="color: ${statusColor}; font-weight: 600;">
                        ${item.status.toUpperCase().replace('-', ' ')}
                    </span>
                </div>
                <div style="font-size: 0.9rem;">${new Date(item.lastUpdated).toLocaleDateString()}</div>
            </div>
        `;
    }).join('');
}

function loadDeliverySchedule() {
    const deliveries = [
        {
            id: 1,
            time: "10:00 AM",
            donor: "Sarah Johnson",
            recipient: "City Shelter",
            items: "Winter Clothes",
            driver: "John Doe",
            status: "completed"
        },
        {
            id: 2,
            time: "11:30 AM",
            donor: "Local Grocery",
            recipient: "Food Bank",
            items: "Canned Food",
            driver: "Jane Smith",
            status: "in-progress"
        },
        {
            id: 3,
            time: "2:00 PM",
            donor: "Medical Center",
            recipient: "Rural Clinic",
            items: "Medical Supplies",
            driver: "Mike Johnson",
            status: "scheduled"
        },
        {
            id: 4,
            time: "3:30 PM",
            donor: "Book Store",
            recipient: "Village School",
            items: "Educational Books",
            driver: "Sarah Wilson",
            status: "scheduled"
        },
        {
            id: 5,
            time: "5:00 PM",
            donor: "Emergency Donor",
            recipient: "Flood Victims",
            items: "Emergency Supplies",
            driver: "Emergency Team",
            status: "urgent"
        }
    ];

    const scheduleTable = document.getElementById('deliverySchedule');
    scheduleTable.innerHTML = deliveries.map(delivery => {
        const statusColor = {
            completed: '#27ae60',
            'in-progress': '#3498db',
            scheduled: '#f39c12',
            urgent: '#e74c3c'
        }[delivery.status];

        return `
            <div class="table-row">
                <div style="font-weight: 600;">${delivery.time}</div>
                <div>
                    <div style="font-size: 0.9rem;">${delivery.donor}</div>
                    <div style="font-size: 0.8rem; color: #666;">→ ${delivery.recipient}</div>
                </div>
                <div>${delivery.items}</div>
                <div>${delivery.driver}</div>
                <div>
                    <span style="color: ${statusColor}; font-weight: 600;">
                        ${delivery.status.toUpperCase().replace('-', ' ')}
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

function startRealTimeUpdates() {
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        updateDeliveryProgress();
        updateMapMarkers();
    }, 30000);
}

function updateDeliveryProgress() {
    // Simulate progress updates for in-transit routes
    activeRoutes.forEach(route => {
        if (route.status === 'in-transit' && route.progress < 100) {
            route.progress = Math.min(100, route.progress + Math.random() * 10);
            if (route.progress >= 100) {
                route.status = 'completed';
                route.completedAt = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            }
        }
    });
    loadActiveRoutes();
}

function updateMapMarkers() {
    // Simulate marker position updates
    deliveryMarkers.forEach(marker => {
        if (Math.random() > 0.8) {
            const currentLatLng = marker.getLatLng();
            const newLat = currentLatLng.lat + (Math.random() - 0.5) * 0.01;
            const newLng = currentLatLng.lng + (Math.random() - 0.5) * 0.01;
            marker.setLatLng([newLat, newLng]);
        }
    });
}

function schedulePickup() {
    document.getElementById('pickupModal').style.display = 'block';
}

function closePickupModal() {
    document.getElementById('pickupModal').style.display = 'none';
}

function handlePickupSchedule(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const pickupData = {
        donorName: formData.get('donorName'),
        donorPhone: formData.get('donorPhone'),
        pickupAddress: formData.get('pickupAddress'),
        itemDescription: formData.get('itemDescription'),
        estimatedWeight: formData.get('estimatedWeight'),
        pickupDate: formData.get('pickupDate'),
        pickupTime: formData.get('pickupTime'),
        deliveryAddress: formData.get('deliveryAddress'),
        priority: formData.get('priority'),
        vehicleType: formData.get('vehicleType')
    };

    // Simulate pickup scheduling
    setTimeout(() => {
        alert('Pickup scheduled successfully! Driver will be assigned shortly.');
        closePickupModal();
        loadActiveRoutes(); // Refresh routes
        loadDeliverySchedule(); // Refresh schedule
    }, 1000);
}

function optimizeRoutes() {
    // Simulate route optimization
    const optimizationResults = {
        routesOptimized: 5,
        timeSaved: '45 minutes',
        fuelSaved: '12 liters',
        costSaved: '₹850'
    };

    const resultsHTML = `
        <div class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2>Route Optimization Results</h2>
                <div class="admin-stats" style="margin-top: 2rem;">
                    <div class="stat-card">
                        <div class="stat-value">${optimizationResults.routesOptimized}</div>
                        <div class="stat-label">Routes Optimized</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${optimizationResults.timeSaved}</div>
                        <div class="stat-label">Time Saved</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${optimizationResults.fuelSaved}</div>
                        <div class="stat-label">Fuel Saved</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${optimizationResults.costSaved}</div>
                        <div class="stat-label">Cost Saved</div>
                    </div>
                </div>
                <div style="margin-top: 2rem; text-align: center;">
                    <button class="btn-primary" onclick="applyOptimization()">Apply Optimization</button>
                    <button class="btn-secondary" onclick="this.parentElement.parentElement.parentElement.remove()">Cancel</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', resultsHTML);
}

function applyOptimization() {
    alert('Route optimization applied successfully!');
    document.querySelector('.modal').remove();
    loadActiveRoutes();
}

function updateInventory() {
    const updateHTML = `
        <div class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2>Update Inventory</h2>
                <form onsubmit="handleInventoryUpdate(event)">
                    <div class="form-group">
                        <label for="itemSelect">Select Item</label>
                        <select id="itemSelect" name="itemSelect" required>
                            <option value="">Choose an item</option>
                            <option value="1">Winter Blankets</option>
                            <option value="2">Canned Food</option>
                            <option value="3">Medical Supplies</option>
                            <option value="4">School Books</option>
                            <option value="5">Baby Formula</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="updateType">Update Type</label>
                            <select id="updateType" name="updateType" required>
                                <option value="add">Add Stock</option>
                                <option value="remove">Remove Stock</option>
                                <option value="set">Set Quantity</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="quantity">Quantity</label>
                            <input type="number" id="quantity" name="quantity" min="1" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="reason">Reason for Update</label>
                        <textarea id="reason" name="reason" rows="2" placeholder="Optional reason for inventory change"></textarea>
                    </div>
                    <button type="submit" class="btn-primary">Update Inventory</button>
                </form>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', updateHTML);
}

function handleInventoryUpdate(event) {
    event.preventDefault();
    setTimeout(() => {
        alert('Inventory updated successfully!');
        event.target.closest('.modal').remove();
        loadInventory();
    }, 500);
}

function emergencyDelivery() {
    schedulePickup();
    // Pre-fill emergency values
    setTimeout(() => {
        document.getElementById('priority').value = 'emergency';
        document.getElementById('pickupDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('pickupTime').value = 'morning';
    }, 100);
}

function trackRoute(routeId) {
    const route = activeRoutes.find(r => r.id === routeId);
    if (route) {
        alert(`Tracking ${route.routeName}\nDriver: ${route.driver}\nCurrent Location: ${route.currentLocation}\nProgress: ${route.progress}%`);
    }
}

function viewRouteDetails(routeId) {
    const route = activeRoutes.find(r => r.id === routeId);
    if (route) {
        const detailsHTML = `
            <div class="modal" style="display: block;">
                <div class="modal-content large-modal">
                    <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                    <h2>${route.routeName} - Details</h2>
                    <div style="margin-top: 2rem;">
                        <div class="dashboard-grid">
                            <div class="dashboard-card">
                                <h4>Driver Information</h4>
                                <p><strong>Name:</strong> ${route.driver}</p>
                                <p><strong>Vehicle:</strong> ${route.vehicle}</p>
                                <p><strong>Contact:</strong> +91 98765 43210</p>
                            </div>
                            <div class="dashboard-card">
                                <h4>Route Progress</h4>
                                <p><strong>Status:</strong> ${route.status}</p>
                                <p><strong>Progress:</strong> ${route.progress}%</p>
                                <p><strong>Current Location:</strong> ${route.currentLocation}</p>
                            </div>
                        </div>
                        <div style="margin-top: 2rem;">
                            <h4>Route Timeline</h4>
                            <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                                <p>• 9:00 AM - Route started from warehouse</p>
                                <p>• 9:30 AM - First pickup completed</p>
                                <p>• 10:15 AM - Second pickup completed</p>
                                <p>• 11:00 AM - First delivery completed</p>
                                <p>• 11:45 AM - Currently at ${route.currentLocation}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', detailsHTML);
    }
}

function startRoute(routeId) {
    const route = activeRoutes.find(r => r.id === routeId);
    if (route) {
        route.status = 'in-transit';
        route.progress = 5;
        route.currentLocation = 'Starting from warehouse';
        alert(`Route ${route.routeName} has been started!`);
        loadActiveRoutes();
    }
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