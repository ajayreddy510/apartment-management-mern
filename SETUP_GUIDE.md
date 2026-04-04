# Apartment Management System - MERN Stack
## Complete Setup & Running Guide

---

## 🎯 Project Overview

This is a full-stack **MERN** application (MongoDB, Express, React, Node.js) for apartment management with role-based access control for Admin, Manager, and Resident users.

### ✨ Features
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Apartment management
- ✅ Maintenance request tracking
- ✅ Payment management
- ✅ Notice broadcasting
- ✅ Glass morphism UI design
- ✅ Responsive layout

---

## 📋 Prerequisites

Make sure you have installed:
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **npm** (v6+) - comes with Node.js
- **MongoDB** - Choose one option:
  - **Local Installation**: [MongoDB Community Edition](https://docs.mongodb.com/manual/installation/)
  - **MongoDB Atlas (Cloud)**: [Free tier](https://www.mongodb.com/cloud/atlas)

---

## 🚀 Quick Start

### Option 1: MongoDB Locally (Windows)

#### 1. Install MongoDB
```bash
# Download and install MongoDB Community Edition
# https://www.mongodb.com/try/download/community

# Or via Chocolatey (if installed)
choco install mongodb-community
```

#### 2. Start MongoDB Service
```powershell
# Option A: Start MongoDB service
net start MongoDB

# Option B: Run mongod directly
mongod --dbpath "C:\data\db"
```

#### 3. Verify MongoDB is running
```powershell
mongo
# Should show MongoDB shell prompt
```

### Option 2: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create a cluster
4. Create database user
5. Get connection string
6. Update `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/apartment-management
```

---

## 🛠️ Installation & Setup

### 1. Install All Dependencies

```bash
# From project root directory
npm run install-all
```

This installs dependencies for:
- Root package.json
- Backend (backend/node_modules)
- Frontend (frontend/node_modules)

### 2. Verify MongoDB Connection

Make sure MongoDB is running, then:

```bash
# Navigate to backend directory
cd backend

# Run the seed script to populate test data
node seed.js
```

You should see:
```
Connected to MongoDB
Created users: 4
Created apartments: 4
Created residents: 2
Created maintenance requests: 2
Created payments: 3
Created notices: 2

✅ Database seeding completed successfully!
Test Credentials:
Admin: admin@example.com / admin123
Manager: manager@example.com / manager123
Resident 1: resident1@example.com / res123
Resident 2: resident2@example.com / res123
```

---

## ▶️ Running the Application

### Option A: Run Backend & Frontend Separately (Recommended for Development)

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
```
Backend runs on: **http://localhost:5000**

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm start
```
Frontend runs on: **http://localhost:3000**

### Option B: Run Both Concurrently

```bash
npm run dev
```

---

## 🔓 Test Login Credentials

After seeding the database, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@example.com | admin123 |
| **Manager** | manager@example.com | manager123 |
| **Resident 1** | resident1@example.com | res123 |
| **Resident 2** | resident2@example.com | res123 |

---

## 📱 Application Features

### Admin Dashboard
- Manage Apartments
- Manage Residents
- View Maintenance Requests
- Track Payments
- Create/Manage Notices
- View Reports

### Manager Dashboard
- Same as Admin (with limited permissions)

### Resident Dashboard
- View My Requests
- Create Maintenance Request
- View Payments
- Read Notices
- View Personal Statistics

---

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (requires token)

### Apartments
- `GET /api/apartments` - Get all apartments
- `GET /api/apartments/:id` - Get apartment by ID
- `POST /api/apartments` - Create (Admin/Manager only)
- `PUT /api/apartments/:id` - Update (Admin/Manager only)
- `DELETE /api/apartments/:id` - Delete (Admin only)

### Maintenance Requests
- `GET /api/maintenance` - Get all requests
- `GET /api/maintenance/resident/:residentId` - Get resident's requests
- `POST /api/maintenance` - Create request
- `PUT /api/maintenance/:id` - Update request
- `DELETE /api/maintenance/:id` - Delete (Admin/Manager only)

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/resident/:residentId` - Get resident's payments
- `POST /api/payments` - Create (Admin/Manager only)
- `PUT /api/payments/:id` - Update (Admin/Manager only)
- `DELETE /api/payments/:id` - Delete (Admin only)

### Notices
- `GET /api/notices` - Get all notices
- `GET /api/notices/:id` - Get notice by ID
- `POST /api/notices` - Create (Admin/Manager only)
- `PUT /api/notices/:id` - Update (Admin/Manager only)
- `DELETE /api/notices/:id` - Delete (Admin only)

---

## 📁 Project Structure

```
project_mern/
├── backend/
│   ├── models/              # MongoDB schemas
│   │   ├── User.js
│   │   ├── Apartment.js
│   │   ├── Resident.js
│   │   ├── MaintenanceRequest.js
│   │   ├── Payment.js
│   │   └── Notice.js
│   ├── controllers/         # Business logic
│   ├── routes/              # API routes
│   ├── middleware/          # Auth middleware
│   ├── server.js            # Main server
│   ├── seed.js              # Database seeding
│   ├── .env                 # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── ManageApartments.js
│   │   │   ├── PlaceholderPage.js
│   │   │   └── *.css        # Component styles
│   │   ├── services/        # API services
│   │   │   └── api.js       # Axios configuration
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   ├── public/
│   │   └── index.html
│   └── package.json
│
├── package.json             # Root package.json
└── README.md
```

---

## 🔐 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/apartment-management
PORT=5000
JWT_SECRET=apartment_management_secret_key_2026
NODE_ENV=development
```

### Frontend (.env)
Frontend uses proxy in package.json: `"proxy": "http://localhost:5000"`

---

## 🐛 Troubleshooting

### MongoDB Connection Error
**Error**: `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution**:
1. Verify MongoDB is running
2. Check connection string is correct
3. For local: ensure `mongod` process is active
4. For Atlas: verify IP whitelist includes your IP

### Port Already in Use
**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in backend/.env
PORT=5001
```

### npm install fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install
```

---

## 📚 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Database** | MongoDB + Mongoose |
| **Backend** | Node.js + Express.js |
| **Frontend** | React 18 + React Router |
| **Auth** | JWT (jsonwebtoken) |
| **HTTP Client** | Axios |
| **Styling** | CSS3 + Glass Morphism Design |

---

## 🎨 UI/UX Features

- **Glass Morphism** login design
- **Responsive** dashboard layout
- **Role-based** UI customization
- **Status badges** with color coding
- **Smooth transitions** and hover effects
- **Mobile-friendly** design

---

## 📝 Development Notes

### Adding New Features

1. **Create Backend Route**:
   - Add model in `backend/models/`
   - Create controller in `backend/controllers/`
   - Add routes in `backend/routes/`
   - Update `backend/server.js`

2. **Create Frontend Component**:
   - Create component in `frontend/src/components/`
   - Import in `frontend/src/App.js`
   - Add route in Routes section

3. **API Integration**:
   - Use `frontend/src/services/api.js`
   - Axios automatically adds JWT token from localStorage

### Data Flow
```
Frontend Form → Axios Request → Backend Route → Controller → MongoDB ↔ Response → Frontend
```

---

## 🚢 Deployment

### Backend Deployment (Heroku Example)
```bash
# Add Procfile
echo "web: node backend/server.js" > Procfile

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
# Upload build/ folder
```

---

## 📞 Support & Contact

For issues or questions:
1. Check the Troubleshooting section
2. Review console errors (F12 > Console)
3. Check backend logs in terminal

---

## ✅ Checklist Before Going Live

- [ ] MongoDB running and accessible
- [ ] Environment variables set correctly
- [ ] Backend server running without errors
- [ ] Frontend connects to backend
- [ ] Login works with test credentials
- [ ] All API endpoints responding
- [ ] Database backup created
- [ ] HTTPS enabled (for production)
- [ ] JWT secret changed (for production)
- [ ] CORS configured properly

---

**Happy Coding! 🎉**
