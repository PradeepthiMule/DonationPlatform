# DonateConnect - Donation Platform

A comprehensive web platform for connecting donors with those in need, especially during emergencies and natural disasters.

## Features

### 🎯 Multi-User Dashboards
- **Admin Dashboard**: Oversee platform operations, manage campaigns, and ensure transparency
- **Donor Dashboard**: List items for donation, track donations, and participate in emergency drives
- **Recipient Dashboard**: Request necessary items, track delivery, and provide feedback
- **Logistics Dashboard**: Coordinate transportation, manage inventory, and ensure timely delivery

### 🌟 Key Capabilities
- **Interactive Maps**: Real-time location tracking and route optimization
- **Image Upload**: Visual documentation of situations and donated items
- **Campaign Management**: Create and manage donation drives for specific causes
- **Emergency Alerts**: Rapid response system for disaster relief
- **Inventory Tracking**: Real-time inventory management and logistics coordination
- **Feedback System**: Rating and review system for transparency

### 🎨 Beautiful UI Features
- Modern gradient backgrounds and professional color schemes
- Responsive design for all devices
- Interactive charts and analytics
- Real-time updates and notifications
- Smooth animations and transitions

## Technology Stack

### Frontend
- **HTML5/CSS3**: Modern responsive design
- **JavaScript (ES6+)**: Interactive functionality
- **Leaflet.js**: Interactive maps
- **Chart.js**: Data visualization
- **Font Awesome**: Icons

### Backend
- **Node.js**: Server runtime
- **Express.js**: Web framework
- **RESTful APIs**: Data communication
- **JSON**: Data storage (can be replaced with database)

## Project Structure

```
hackathon/
├── frontend/
│   ├── index.html                 # Landing page
│   ├── admin-dashboard.html       # Admin interface
│   ├── donor-dashboard.html       # Donor interface
│   ├── recipient-dashboard.html   # Recipient interface
│   ├── logistics-dashboard.html   # Logistics interface
│   └── src/
│       ├── styles/
│       │   ├── main.css          # Main styles
│       │   └── dashboard.css     # Dashboard styles
│       └── js/
│           ├── main.js           # Landing page logic
│           ├── admin-dashboard.js
│           ├── donor-dashboard.js
│           ├── recipient-dashboard.js
│           └── logistics-dashboard.js
└── backend/
    ├── server.js                 # Main server file
    ├── package.json             # Dependencies
    └── models/                  # Data models (future)
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone or download the project**
   ```bash
   cd hackathon
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Access the application**
   - Open your browser and go to: `http://localhost:3000`

### Quick Demo

1. **Landing Page**: Visit `http://localhost:3000`
2. **Sign Up**: Create an account as Donor, Recipient, or Logistics Coordinator
3. **Login**: Access your role-specific dashboard
4. **Explore Features**: 
   - Donors can list items and track donations
   - Recipients can request items and upload situation images
   - Logistics can manage routes and inventory
   - Admins can oversee everything and create campaigns

## User Roles & Features

### 👨‍💼 Admin
- **Platform Overview**: Real-time statistics and analytics
- **Campaign Management**: Create, edit, and monitor donation campaigns
- **User Management**: View and manage all platform users
- **Emergency Alerts**: Send urgent notifications to users
- **Reports & Analytics**: Comprehensive platform insights

### 🤝 Donor
- **Donation Listing**: Add items with photos and descriptions
- **Campaign Participation**: Contribute to specific causes
- **Donation Tracking**: Monitor donation status and impact
- **Nearby Requests**: View and respond to local needs
- **Impact Dashboard**: See lives helped and feedback received

### 🙏 Recipient
- **Request Items**: Submit needs with situation photos
- **Reason Documentation**: Explain why items are needed
- **Location Sharing**: Provide delivery coordinates
- **Request Tracking**: Monitor request status and delivery
- **Feedback System**: Rate and review received donations

### 🚛 Logistics Coordinator
- **Route Management**: Plan and optimize delivery routes
- **Real-time Tracking**: Monitor active deliveries on map
- **Inventory Control**: Manage warehouse stock levels
- **Pickup Scheduling**: Coordinate item collection
- **Delivery Analytics**: Track performance metrics

## Key Features Explained

### 📍 Interactive Maps
- **Leaflet.js Integration**: Professional mapping solution
- **Real-time Markers**: Live tracking of donations and deliveries
- **Route Visualization**: Optimized delivery paths
- **Location Services**: GPS integration for accurate positioning

### 📸 Image Upload System
- **Situation Documentation**: Recipients can show their circumstances
- **Item Photography**: Donors can showcase donated items
- **Visual Verification**: Builds trust and transparency
- **Multiple Image Support**: Upload several photos per request/donation

### 🚨 Emergency Response
- **Rapid Alert System**: Instant notifications for disasters
- **Priority Routing**: Emergency deliveries get precedence
- **Crisis Campaigns**: Quick setup for disaster relief
- **Urgent Request Handling**: Fast-track critical needs

### 📊 Analytics & Reporting
- **Real-time Charts**: Live data visualization
- **Impact Metrics**: Track donations and recipients helped
- **Performance Analytics**: Delivery times and success rates
- **User Statistics**: Platform growth and engagement

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Campaigns
- `GET /api/campaigns` - List all campaigns
- `POST /api/campaigns` - Create new campaign

### Donations
- `GET /api/donations` - List donations
- `POST /api/donations` - Submit donation

### Requests
- `GET /api/requests` - List requests
- `POST /api/requests` - Submit request

### Statistics
- `GET /api/stats` - Platform statistics

### Emergency
- `POST /api/emergency-alert` - Send emergency alert

## Customization

### Colors & Themes
The platform uses CSS custom properties for easy theming:
```css
:root {
    --primary-color: #e74c3c;    /* Red for urgency */
    --secondary-color: #3498db;   /* Blue for trust */
    --success-color: #27ae60;     /* Green for success */
    --warning-color: #f39c12;     /* Orange for warnings */
}
```

### Adding New Features
1. **Frontend**: Add new components in `src/components/`
2. **Backend**: Create new routes in `backend/routes/`
3. **Styling**: Extend CSS in `src/styles/`
4. **JavaScript**: Add functionality in `src/js/`

## Future Enhancements

### Database Integration
- Replace in-memory storage with MongoDB/PostgreSQL
- Add data persistence and backup
- Implement advanced querying

### Mobile App
- React Native or Flutter mobile application
- Push notifications for real-time updates
- Offline capability for remote areas

### Advanced Features
- **AI Matching**: Smart donor-recipient matching
- **Blockchain**: Transparent donation tracking
- **IoT Integration**: Smart inventory sensors
- **Multi-language**: International accessibility

### Security Enhancements
- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt implementation
- **Input Validation**: Comprehensive data sanitization
- **Rate Limiting**: API abuse prevention

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**DonateConnect** - Connecting Hearts, Sharing Hope 💝