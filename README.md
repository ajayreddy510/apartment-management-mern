# Apartment Management System - MERN Stack

A full-stack application built with **MongoDB**, **Express**, **React**, and **Node.js** for managing apartments, residents, maintenance requests, payments, and notices.

## Project Structure

```
project_mern/
├── backend/                 # Express.js server
│   ├── models/             # MongoDB schemas
│   ├── controllers/        # Business logic
│   ├── routes/             # API endpoints
│   ├── middleware/         # Authentication & authorization
│   ├── server.js           # Main server file
│   ├── .env                # Environment variables
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── App.js         # Main app component
│   └── package.json
└── package.json            # Root package.json
```

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (running locally or connection string available)

## Installation

### 1. Install all dependencies

```bash
npm run install-all
```

This will install dependencies for root, backend, and frontend.

### 2. Configure MongoDB

Make sure MongoDB is running. You can update the connection string in `backend/.env`:

```
MONGODB_URI=mongodb://localhost:27017/apartment-management
PORT=5000
JWT_SECRET=apartment_management_secret_key_2026
NODE_ENV=development
```

## Running the Application

### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

The backend server will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`

### Option 2: Run Both Concurrently (Requires concurrently package)

```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)

### Apartments
- `GET /api/apartments` - Get all apartments
- `GET /api/apartments/:id` - Get apartment by ID
- `POST /api/apartments` - Create apartment (Admin/Manager only)
- `PUT /api/apartments/:id` - Update apartment (Admin/Manager only)
- `DELETE /api/apartments/:id` - Delete apartment (Admin only)

### Maintenance Requests
- `GET /api/maintenance` - Get all requests
- `GET /api/maintenance/resident/:residentId` - Get requests by resident
- `POST /api/maintenance` - Create request
- `PUT /api/maintenance/:id` - Update request
- `DELETE /api/maintenance/:id` - Delete request (Admin/Manager only)

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/resident/:residentId` - Get payments by resident
- `POST /api/payments` - Create payment (Admin/Manager only)
- `PUT /api/payments/:id` - Update payment (Admin/Manager only)
- `DELETE /api/payments/:id` - Delete payment (Admin only)

### Notices
- `GET /api/notices` - Get all notices
- `GET /api/notices/:id` - Get notice by ID
- `POST /api/notices` - Create notice (Admin/Manager only)
- `PUT /api/notices/:id` - Update notice (Admin/Manager only)
- `DELETE /api/notices/:id` - Delete notice (Admin only)

## Test Credentials

### Admin
- Email: `admin@example.com`
- Password: `admin123`

### Manager
- Email: `manager@example.com`
- Password: `manager123`

### Resident
- Email: `resident1@example.com`
- Password: `res123`

## Features

- ✅ User authentication with JWT
- ✅ Role-based access control (Admin, Manager, Resident)
- ✅ Apartment management
- ✅ Maintenance request tracking
- ✅ Payment management
- ✅ Notice broadcasting
- ✅ Resident management
- ✅ RESTful API
- ✅ React frontend with routing

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/apartment-management
PORT=5000
JWT_SECRET=apartment_management_secret_key_2026
NODE_ENV=development
```

## Future Enhancements

- Email notifications
- File uploads for documents
- Advanced filtering and search
- User profile management
- Payment gateway integration
- Dashboard analytics
- Mobile app version

## License

MIT

## Author

Ajay G ([@ajayreddy510](https://github.com/ajayreddy510))

## Support

For issues or questions, please contact support or open an issue on GitHub.
