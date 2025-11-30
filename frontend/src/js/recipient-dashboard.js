// Recipient Dashboard JavaScript
let recipientMap = null;
let currentUser = null;
let uploadedImages = [];

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadRequests();
    loadAvailableDonations();
    initializeRequestMap();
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

function loadRequests() {
    const requests = [
        {
            id: 1,
            itemName: "Winter Blankets",
            category: "household",
            quantity: 5,
            status: "approved",
            urgency: "high",
            date: "2024-01-20",
            reason: "Family of 5 needs warm blankets for winter",
            estimatedDelivery: "2024-01-22"
        },
        {
            id: 2,
            itemName: "Baby Formula",
            category: "food",
            quantity: 3,
            status: "pending",
            urgency: "high",
            date: "2024-01-21",
            reason: "Newborn baby needs formula milk",
            estimatedDelivery: "Pending approval"
        },
        {
            id: 3,
            itemName: "School Uniforms",
            category: "clothing",
            quantity: 2,
            status: "delivered",
            urgency: "medium",
            date: "2024-01-15",
            reason: "Children need uniforms for school",
            deliveredDate: "2024-01-18"
        }
    ];

    const requestsList = document.getElementById('requestsList');
    requestsList.innerHTML = requests.map(request => {
        const statusColor = {
            pending: '#f39c12',
            approved: '#3498db',
            delivered: '#27ae60',
            rejected: '#e74c3c'
        }[request.status];

        const urgencyColor = {
            high: '#e74c3c',
            medium: '#f39c12',
            low: '#27ae60'
        }[request.urgency];

        return `
            <div class="request-card fade-in">
                <div class="request-header">
                    <div>
                        <div class="request-title">${request.itemName}</div>
                        <div class="urgency-badge urgency-${request.urgency}">
                            ${request.urgency.toUpperCase()} PRIORITY
                        </div>
                    </div>
                    <div class="donation-status" style="background: ${statusColor}20; color: ${statusColor};">
                        ${request.status.toUpperCase()}
                    </div>
                </div>
                <div class="request-description">
                    <strong>Reason:</strong> ${request.reason}
                </div>
                <div class="request-meta" style="margin-top: 1rem;">
                    <div><strong>Quantity:</strong> ${request.quantity}</div>
                    <div><strong>Requested:</strong> ${new Date(request.date).toLocaleDateString()}</div>
                    <div><strong>Status:</strong> ${request.estimatedDelivery || request.deliveredDate}</div>
                </div>
                <div class="request-actions" style="margin-top: 1rem;">
                    <button class="btn-secondary" onclick="viewRequestDetails(${request.id})">View Details</button>
                    ${request.status === 'delivered' ? 
                        `<button class="btn-primary" onclick="provideFeedback(${request.id})">Provide Feedback</button>` : 
                        `<button class="btn-primary" onclick="trackRequest(${request.id})">Track Request</button>`
                    }
                </div>
            </div>
        `;
    }).join('');
}

function loadAvailableDonations() {
    const availableDonations = [
        {
            id: 1,
            itemName: "Canned Food Items",
            category: "food",
            quantity: 20,
            donor: "Local Grocery Store",
            location: "2.3 km away",
            condition: "new",
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=150&fit=crop",
            description: "Assorted canned vegetables and fruits"
        },
        {
            id: 2,
            itemName: "Children's Clothes",
            category: "clothing",
            quantity: 15,
            donor: "Sarah Johnson",
            location: "1.8 km away",
            condition: "good",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=150&fit=crop",
            description: "Various sizes of children's winter clothing"
        },
        {
            id: 3,
            itemName: "Medical Supplies",
            category: "medical",
            quantity: 10,
            donor: "City Hospital",
            location: "3.1 km away",
            condition: "new",
            image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=150&fit=crop",
            description: "First aid kits and basic medical supplies"
        }
    ];

    const donationsContainer = document.getElementById('availableDonations');
    donationsContainer.innerHTML = availableDonations.map(donation => `
        <div class="campaign-card fade-in">
            <img src="${donation.image}" alt="${donation.itemName}" class="campaign-image">
            <div class="campaign-content">
                <h3 class="campaign-title">${donation.itemName}</h3>
                <p class="campaign-description">${donation.description}</p>
                <div class="donation-meta" style="margin: 1rem 0;">
                    <div><strong>Quantity:</strong> ${donation.quantity}</div>
                    <div><strong>Condition:</strong> ${donation.condition}</div>
                    <div><strong>Donor:</strong> ${donation.donor}</div>
                    <div><strong>Distance:</strong> ${donation.location}</div>
                </div>
                <button class="btn-primary" style="width: 100%;" onclick="requestDonation(${donation.id})">
                    Request This Item
                </button>
            </div>
        </div>
    `).join('');
}

function initializeRequestMap() {
    recipientMap = L.map('requestMap').setView([28.6139, 77.2090], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(recipientMap);

    // Add request locations
    const requestPoints = [
        { lat: 28.6139, lng: 77.2090, title: "Your Location", type: "recipient", status: "current" },
        { lat: 28.5355, lng: 77.3910, title: "Blankets Request", type: "request", status: "approved" },
        { lat: 28.4595, lng: 77.0266, title: "Baby Formula Request", type: "request", status: "pending" }
    ];

    requestPoints.forEach(point => {
        const color = point.type === 'recipient' ? 'blue' : 
                     point.status === 'approved' ? 'green' : 'orange';
        
        const icon = point.type === 'recipient' ? 'home' : 'hand-paper';
        
        const marker = L.marker([point.lat, point.lng]).addTo(recipientMap);
        marker.bindPopup(`<b>${point.title}</b><br>Type: ${point.type}<br>Status: ${point.status}`);
    });
}

function showRequestModal() {
    document.getElementById('requestModal').style.display = 'block';
}

function closeRequestModal() {
    document.getElementById('requestModal').style.display = 'none';
    uploadedImages = [];
    document.getElementById('imagePreview').innerHTML = '';
}

function handleRequest(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const requestData = {
        itemCategory: formData.get('itemCategory'),
        itemName: formData.get('itemName'),
        quantity: formData.get('quantity'),
        urgency: formData.get('urgency'),
        reason: formData.get('reason'),
        deliveryLocation: formData.get('deliveryLocation'),
        contactInfo: formData.get('contactInfo'),
        availability: formData.get('availability'),
        images: uploadedImages
    };

    // Validate required fields
    if (!requestData.reason.trim()) {
        alert('Please explain why you need these items.');
        return;
    }

    if (uploadedImages.length === 0) {
        const confirmWithoutImages = confirm('No images uploaded. Images help donors understand your situation better. Continue without images?');
        if (!confirmWithoutImages) {
            return;
        }
    }

    // Simulate request submission
    setTimeout(() => {
        alert('Request submitted successfully! We will review your request and notify you soon.');
        closeRequestModal();
        loadRequests(); // Refresh requests list
    }, 1000);
}

function previewImages(input) {
    const preview = document.getElementById('imagePreview');
    preview.innerHTML = '';
    uploadedImages = [];

    if (input.files) {
        Array.from(input.files).forEach((file, index) => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    uploadedImages.push(e.target.result);
                    
                    const imageContainer = document.createElement('div');
                    imageContainer.className = 'uploaded-image';
                    imageContainer.innerHTML = `
                        <img src="${e.target.result}" alt="Situation image ${index + 1}">
                        <button type="button" class="remove-image" onclick="removeImage(${index})">×</button>
                    `;
                    preview.appendChild(imageContainer);
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

function removeImage(index) {
    uploadedImages.splice(index, 1);
    const preview = document.getElementById('imagePreview');
    preview.children[index].remove();
}

function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            
            // Reverse geocoding (simplified)
            document.getElementById('deliveryLocation').value = `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
        }, function(error) {
            alert('Unable to get your location. Please enter manually.');
        });
    } else {
        alert('Geolocation is not supported by this browser.');
    }
}

function showEmergencyRequest() {
    showRequestModal();
    // Pre-fill form for emergency request
    document.getElementById('urgency').value = 'high';
    document.getElementById('reason').value = 'Emergency situation - ';
    document.getElementById('availability').value = 'anytime';
}

function viewAvailableItems() {
    // Scroll to available donations section
    document.getElementById('availableDonations').scrollIntoView({ behavior: 'smooth' });
}

function requestDonation(donationId) {
    showRequestModal();
    // Pre-fill some information based on the donation
    document.getElementById('reason').value = `Requesting available donation #${donationId}`;
}

function viewRequestDetails(requestId) {
    alert(`Viewing details for request #${requestId}`);
    // Show detailed request information
}

function trackRequest(requestId) {
    const trackingInfo = {
        1: {
            status: "Approved",
            steps: [
                { step: "Request Submitted", date: "2024-01-20", completed: true },
                { step: "Request Approved", date: "2024-01-21", completed: true },
                { step: "Donor Matched", date: "2024-01-21", completed: true },
                { step: "Pickup Scheduled", date: "2024-01-22", completed: false },
                { step: "Out for Delivery", date: "Pending", completed: false },
                { step: "Delivered", date: "Pending", completed: false }
            ]
        }
    };

    const tracking = trackingInfo[requestId];
    if (tracking) {
        const trackingHTML = `
            <div class="modal" style="display: block;">
                <div class="modal-content">
                    <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                    <h2>Track Request #${requestId}</h2>
                    <div style="margin-top: 2rem;">
                        ${tracking.steps.map(step => `
                            <div style="display: flex; align-items: center; margin-bottom: 1rem; padding: 1rem; background: ${step.completed ? '#d4edda' : '#f8f9fa'}; border-radius: 8px;">
                                <i class="fas ${step.completed ? 'fa-check-circle' : 'fa-clock'}" style="color: ${step.completed ? '#27ae60' : '#6c757d'}; margin-right: 1rem;"></i>
                                <div>
                                    <div style="font-weight: 600;">${step.step}</div>
                                    <div style="color: #666; font-size: 0.9rem;">${step.date}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', trackingHTML);
    }
}

function provideFeedback(requestId) {
    const feedbackHTML = `
        <div class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2>Provide Feedback</h2>
                <form onsubmit="submitFeedback(event, ${requestId})">
                    <div class="form-group">
                        <label>How would you rate your experience?</label>
                        <div style="display: flex; gap: 0.5rem; margin: 0.5rem 0;">
                            ${[1,2,3,4,5].map(star => `
                                <i class="fas fa-star" style="font-size: 1.5rem; color: #ddd; cursor: pointer;" 
                                   onclick="setRating(${star})" data-rating="${star}"></i>
                            `).join('')}
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="feedbackComment">Comments</label>
                        <textarea id="feedbackComment" name="feedbackComment" rows="4" 
                                  placeholder="Share your experience with the donation process..."></textarea>
                    </div>
                    <button type="submit" class="btn-primary">Submit Feedback</button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', feedbackHTML);
}

function setRating(rating) {
    const stars = document.querySelectorAll('[data-rating]');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.style.color = '#f39c12';
        } else {
            star.style.color = '#ddd';
        }
    });
    window.selectedRating = rating;
}

function submitFeedback(event, requestId) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const feedbackData = {
        requestId: requestId,
        rating: window.selectedRating || 5,
        comment: formData.get('feedbackComment')
    };

    setTimeout(() => {
        alert('Thank you for your feedback!');
        event.target.closest('.modal').remove();
    }, 500);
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