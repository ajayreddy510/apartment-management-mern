# 🗄️ MongoDB Atlas Setup Guide - Cloud Database Deployment

## Overview
This guide shows how to connect your MERN project to MongoDB Atlas for cloud-based database hosting, production deployment, and secure credential management.

---

## 📋 What is MongoDB Atlas?

**MongoDB Atlas** is:
- ✅ Cloud-hosted MongoDB database
- ✅ Free tier available (512MB storage)
- ✅ Auto-scaling and backups
- ✅ 99.99% uptime SLA
- ✅ SSL/TLS encryption
- ✅ IP whitelist security
- ✅ Perfect for production deployment

**Alternatives:**
- Local MongoDB (current setup)
- MongoDB self-hosted
- Other cloud providers

---

## 🚀 STEP 1: CREATE MONGODB ATLAS ACCOUNT

### 1.1 Sign Up
1. Visit: https://www.mongodb.com/cloud/atlas
2. Click "Start Free"
3. Sign up with:
   - Email
   - Password
   - Company name (optional)
4. Verify email address

### 1.2 Create Organization (if needed)
1. After signup, you'll see organization creation
2. Click "Create Organization"
3. Name your organization (e.g., "Apartment Management")

### 1.3 Create Project
1. Click "Create Project"
2. Name your project (e.g., "MERN-ApartmentApp")
3. Click "Create Project"

---

## 🛠️ STEP 2: CREATE DATABASE CLUSTER

### 2.1 Start Cluster Creation
1. In MongoDB Atlas Dashboard, click "Build a Database"
2. Choose deployment option: **"Dedicated"** (recommended for production)
3. Or choose **"Serverless"** (more expensive but auto-scaling)

### 2.2 Configure Cluster
1. **Cloud Provider:** Choose AWS, Azure, or GCP (AWS recommended)
2. **Region:** Select closest to your users
   - Example: `us-east-1` for US users
3. **Cluster Name:** `apartment-app-production` or similar
4. Click "Create Deployment"

### 2.3 Wait for Cluster
- Cluster creation takes 7-10 minutes
- You'll see: "Provisioning" → "Initializing" → "Ready"
- When ready, you'll see a green "Connected" status

---

## 🔐 STEP 3: SET UP SECURITY

### 3.1 Create Database User
1. Go to "Database Access" in left sidebar
2. Click "Add New Database User"
3. Configure user:
   ```
   Username: aptmgmt_user
   Password: [Generate secure password]
   ```
4. Click "Generate Secure Password" button
5. **SAVE THIS PASSWORD** - you'll need it later!
6. Click "Add User"

### 3.2 Set IP Whitelist (Network Access)
1. Go to "Network Access" in left sidebar
2. Click "Add IP Address"
3. Choose option:
   - **Option A:** Add current IP (development)
     - Click "Add My Current IP Address"
   - **Option B:** Allow all IPs (less secure)
     - Click "ADD ENTRY"
     - Type: `0.0.0.0/0`
     - **Note:** Only for development, not production!

### 3.3 Create Connection String
1. Go back to "Clusters" tab
2. Click "Connect" button on your cluster
3. Choose "Drivers" option
4. Select:
   - **Driver:** Node.js
   - **Version:** 4.x or 5.x
5. Copy the connection string
   ```
   mongodb+srv://aptmgmt_user:<password>@cluster-name.mongodb.net/myFirstDatabase?retryWrites=true&w=majority
   ```
6. **SAVE THIS** - needed for configuration

---

## 📝 STEP 4: CONFIGURE BACKEND

### 4.1 Create Production .env File

**File:** `backend/.env.production`

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://aptmgmt_user:YOUR_PASSWORD_HERE@cluster-name.mongodb.net/apartment_management?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=production

# JWT Secret (Change this for production!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345

# Session Timeout (in hours)
TOKEN_EXPIRY=24h

# API Configuration
API_URL=https://your-domain.com/api
FRONTEND_URL=https://your-domain.com

# Email Configuration (optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Logging
LOG_LEVEL=info
```

### 4.2 Create Development .env File

**File:** `backend/.env.development`

```env
# MongoDB Local Connection
MONGODB_URI=mongodb://localhost:27017/apartment_management

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Secret
JWT_SECRET=dev-secret-key-change-for-production

# Token Expiry
TOKEN_EXPIRY=7d

# API Configuration
API_URL=http://localhost:5000/api
FRONTEND_URL=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

### 4.3 Update server.js to Use Environment Variables

Ensure your `backend/server.js` has:

```javascript
require('dotenv').config(); // Load .env file

const mongoURI = process.env.MONGODB_URI;
const port = process.env.PORT || 5000;

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ Connected to MongoDB');
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  process.exit(1);
});
```

---

## 📦 STEP 5: UPDATE PACKAGE.JSON SCRIPTS

**File:** `backend/package.json`

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "NODE_ENV=development nodemon server.js",
    "prod": "NODE_ENV=production node server.js",
    "seed": "NODE_ENV=development node seed.js",
    "seed:prod": "NODE_ENV=production node seed.js"
  }
}
```

---

## 🗄️ STEP 6: UPDATE DATABASE URL IN .ENV

### 6.1 Get Your Connection String
1. Go to MongoDB Atlas Dashboard
2. Click "Connect" on your cluster
3. Choose "Drivers" → "Node.js"
4. Copy connection string

### 6.2 Replace Password
In the connection string:
```
mongodb+srv://aptmgmt_user:PASSWORD@cluster0.mongodb.net/apartment_management?retryWrites=true&w=majority
```

Replace:
- `PASSWORD` → Your actual password
- `cluster0` → Your cluster name
- `apartment_management` → Your database name

### 6.3 Update .env Files
```bash
# Development
MONGODB_URI=mongodb://localhost:27017/apartment_management

# Production
MONGODB_URI=mongodb+srv://aptmgmt_user:YOUR_PASSWORD@cluster0.mongodb.net/apartment_management?retryWrites=true&w=majority
```

---

## 🧪 STEP 7: TEST CONNECTION

### 7.1 Test Locally
```bash
cd backend
NODE_ENV=development npm start
# Should show: "✅ Connected to MongoDB"
```

### 7.2 Test with Atlas (Cloud)
```bash
cd backend
NODE_ENV=production npm start
# Should show: "✅ Connected to MongoDB"
# In MongoDB Atlas, go to Clusters → "Monitoring" → See active connections
```

### 7.3 Verify with curl
```bash
# Check health endpoint
curl http://localhost:5000/api/health

# Should return: {"status":"Server is running"}
```

---

## 🌱 STEP 8: SEED PRODUCTION DATABASE

### 8.1 Run Seed Script for Production
```bash
cd backend
NODE_ENV=production node seed.js
```

**Expected Output:**
```
✅ Connected to MongoDB Atlas
✅ Database seeding completed successfully!

Created Users:
- admin@example.com (admin)
- manager@example.com (manager)
- resident1@example.com (resident)
- resident2@example.com (resident)

Created 4 Apartments
Created 2 Residents
Created 2 Maintenance Requests
Created 3 Payments
Created 2 Notices
```

### 8.2 Verify Data in Atlas
1. Go to MongoDB Atlas Dashboard
2. Click "Collections"
3. You should see:
   - `users` - 4 documents
   - `apartments` - 4 documents
   - `residents` - 2 documents
   - `maintenancerequests` - 2 documents
   - `payments` - 3 documents
   - `notices` - 2 documents

---

## 🚀 STEP 9: DEPLOYMENT PREPARATION

### 9.1 Create Production .env for Deployment
```bash
# Create secure .env with:
MONGODB_URI=mongodb+srv://aptmgmt_user:PASSWORD@cluster0.mongodb.net/apartment_management
PORT=5000
NODE_ENV=production
JWT_SECRET=YOUR_STRONG_SECRET_KEY_HERE
TOKEN_EXPIRY=24h
API_URL=https://your-production-domain.com/api
FRONTEND_URL=https://your-production-domain.com
```

### 9.2 Update CORS for Production
**File:** `backend/server.js`

```javascript
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
```

### 9.3 Deployment Checklist
- [ ] MongoDB Atlas cluster created
- [ ] Database user created with strong password
- [ ] IP whitelist configured (or 0.0.0.0/0 for testing)
- [ ] Connection string saved
- [ ] .env.production file created
- [ ] JWT_SECRET changed to strong random string
- [ ] CORS updated for production domain
- [ ] seed.js run successfully
- [ ] Local testing with production env passed

---

## 🐛 TROUBLESHOOTING

### Error: "MongoNetworkError: connect ECONNREFUSED"
**Cause:** MongoDB not running or connection string wrong
**Solution:**
1. Verify `MONGODB_URI` in .env file
2. Check IP is whitelisted in MongoDB Atlas
3. Try connecting with MongoDB Compass:
   - Copy connection string from Atlas
   - Paste in Compass
   - Check "Use connection string"

### Error: "Authentication failed"
**Cause:** Wrong password or username
**Solution:**
1. Verify username and password in connection string
2. In MongoDB Atlas, go to "Database Access"
3. Click "..." → "Edit Password"
4. Generate new password and update .env

### Error: "access denied for user"
**Cause:** Database doesn't have proper permissions
**Solution:**
1. Go to "Database Access" in MongoDB Atlas
2. Click username
3. Edit roles: add "Atlas admin" role
4. Click "Update User"

### Error: "Timeout connecting to MongoDB"
**Cause:** Network/firewall issue
**Solution:**
1. Add your IP to Network Access whitelist:
   - Go to "Network Access"
   - Click "ADD IP ADDRESS"
   - Click "Add My Current IP Address"
2. Or allow all: Add `0.0.0.0/0` (development only!)

### Connection works locally but not on server
**Cause:** Server IP not whitelisted
**Solution:**
1. Find server's public IP
2. Add to MongoDB Atlas Network Access
3. Or use `0.0.0.0/0` temporarily to test

### Data disappeared after restart
**Cause:** Using development database which resets
**Solution:**
1. Ensure using production connection string
2. Run seed script: `NODE_ENV=production node seed.js`
3. Or restore from backup in MongoDB Atlas

---

## 🔒 SECURITY BEST PRACTICES

### ✅ DO:
- [x] Use strong passwords (20+ characters)
- [x] Change JWT_SECRET for production
- [x] Use HTTPS connections only
- [x] Restrict IP whitelist to known servers
- [x] Enable backup in MongoDB Atlas
- [x] Monitor activity logs
- [x] Keep credentials in .env (never commit)
- [x] Use environment variables for secrets
- [x] Enable 2FA on MongoDB account
- [x] Regular database backups

### ❌ DON'T:
- [ ] Commit .env files to git
- [ ] Use default/simple passwords
- [ ] Allow 0.0.0.0/0 in production
- [ ] Share connection strings
- [ ] Use same JWT_SECRET everywhere
- [ ] Store passwords in code
- [ ] Use public MongoDB URIs
- [ ] Skip SSL/TLS connections
- [ ] Ignore MongoDB security alerts

---

## 📊 MONITORING IN ATLAS

### View Active Connections
1. Go to Clusters → Monitoring
2. Check "Network I/O" and "Connections"

### View Database Stats
1. Go to Collections
2. See document count per collection
3. Check storage size

### View Query Performance
1. Go to Clusters → Performance Advisor
2. Find slow queries
3. Optimize indexes if needed

### Set Up Alerts
1. Go to Alerts
2. Click "Create Alert"
3. Choose metric (e.g., "Replication Lag")
4. Set threshold and notification email

---

## 🔄 SWITCHING BETWEEN LOCAL AND CLOUD

### To Use Local MongoDB
```bash
# .env or environment
MONGODB_URI=mongodb://localhost:27017/apartment_management
NODE_ENV=development
npm run dev
```

### To Use MongoDB Atlas
```bash
# .env or environment
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/database
NODE_ENV=production
npm run prod
```

### Automated Selection
**backend/.env**
```bash
# Automatically selects based on NODE_ENV
NODE_ENV=development
# Uses MONGODB_URI_DEV or MONGODB_URI_PROD
```

**backend/server.js**
```javascript
const mongoURI = process.env.NODE_ENV === 'production'
  ? process.env.MONGODB_URI_PROD
  : process.env.MONGODB_URI_DEV;
```

---

## 📚 USEFUL LINKS

- **MongoDB Atlas:** https://www.mongodb.com/cloud/atlas
- **Connection String Docs:** https://docs.mongodb.com/manual/reference/connection-string/
- **Mongoose Connection:** https://mongoosejs.com/docs/connections.html
- **Node.js Driver:** https://www.mongodb.com/docs/drivers/node/
- **MongoDB Backup:** https://www.mongodb.com/docs/atlas/backup/restore-restore-archive/
- **IP Whitelist:** https://www.mongodb.com/docs/atlas/security/ip-access-list/

---

## 🎯 QUICK REFERENCE

### Local Development
```bash
MONGODB_URI=mongodb://localhost:27017/apartment_management
npm run dev
```

### Production (Atlas)
```bash
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/apartment_management
npm run prod
```

### Commands
```bash
# Development
npm run dev              # Local MongoDB, auto-reload

# Staging
NODE_ENV=staging npm start    # Use staging MongoDB

# Production
NODE_ENV=production npm start  # Cloud MongoDB Atlas

# Seed databases
npm run seed             # Development database
NODE_ENV=production npm run seed:prod  # Production database
```

---

## 📋 NEXT STEPS

1. [ ] Create MongoDB Atlas account
2. [ ] Create cluster (takes 7-10 min)
3. [ ] Create database user
4. [ ] Whitelist IP addresses
5. [ ] Copy connection string
6. [ ] Create .env.production file
7. [ ] Update backend configuration
8. [ ] Test local connection
9. [ ] Test cloud connection
10. [ ] Seed production database
11. [ ] Deploy to production server
12. [ ] Monitor in MongoDB Atlas

---

## 📞 SUPPORT RESOURCES

- **MongoDB Status:** https://status.mongodb.com/
- **Atlas Support:** https://www.mongodb.com/support
- **Stack Overflow:** Search "MongoDB Atlas"
- **Communities:** r/MongoDB, MongoDB Forums

---

**Setup Version:** 2.0
**Status:** Production Ready
**Last Updated:** April 4, 2026
