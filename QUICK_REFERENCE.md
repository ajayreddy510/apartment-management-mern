# 🚀 Quick Reference Commands

## Starting the Application

### Prerequisites Check
```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check if MongoDB is installed
mongod --version
```

---

## 🖥️ Terminal Commands

### Start MongoDB (Windows)

**Option 1: Service**
```bash
net start MongoDB
net stop MongoDB
```

**Option 2: Direct**
```bash
mongod --dbpath "C:\data\db"
```

**Option 3: MongoDB Atlas (Cloud)**
- No local MongoDB needed
- Update `backend/.env` with connection string

---

### Start Backend Server

```bash
# Navigate to backend
cd backend

# Install dependencies (if not done)
npm install

# Start server
npm start

# Output: "Server is running on http://localhost:5000"
```

---

### Start Frontend Server

```bash
# Navigate to frontend
cd frontend

# Install dependencies (if not done)
npm install

# Start server
npm start

# Automatically opens http://localhost:3000
```

---

### Seed Database (After MongoDB Running)

```bash
# Navigate to backend
cd backend

# Run seed script
node seed.js

# Output: "✅ Database seeding completed successfully!"
```

---

## 🌐 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Application UI |
| Backend | http://localhost:5000 | API Endpoints |
| MongoDB | localhost:27017 | Database |
| API Health | http://localhost:5000/api/health | Server Status |

---

## 🔑 Test Credentials

```
Admin
Email: admin@example.com
Password: admin123

Manager
Email: manager@example.com
Password: manager123

Resident 1
Email: resident1@example.com
Password: res123

Resident 2
Email: resident2@example.com
Password: res123
```

---

## 📝 Important Files

| File | Purpose | Location |
|------|---------|----------|
| .env | Environment variables | backend/.env |
| server.js | Express app | backend/server.js |
| seed.js | Database seeding | backend/seed.js |
| App.js | React routes | frontend/src/App.js |
| api.js | Axios config | frontend/src/services/api.js |

---

## 🛠️ Development Workflows

### Add New Feature

1. **Create Backend Model**
   ```bash
   # Edit: backend/models/NewModel.js
   # Copy from existing model pattern
   # Add to seed.js if needed
   ```

2. **Create Controller**
   ```bash
   # Edit: backend/controllers/newController.js
   # Implement CRUD operations
   ```

3. **Create Routes**
   ```bash
   # Edit: backend/routes/newRoutes.js
   # Register in backend/server.js
   ```

4. **Update Frontend Service**
   ```bash
   # Edit: frontend/src/services/api.js
   # Add axios calls
   ```

5. **Create React Component**
   ```bash
   # Create: frontend/src/components/NewComponent.js
   # Add to App.js routes
   ```

---

## 🐛 Debugging

### Check Backend Logs
- Terminal where `npm start` runs in backend directory

### Check Frontend Logs
- Browser DevTools: F12 > Console
- Network tab: Check API calls
- Application tab: Check localStorage

### MongoDB Logs
- Windows Services Monitor
- Or check mongod output if running directly

---

## 🧹 Clean Up

### Clear Node Modules & Reinstall
```bash
# Backend
cd backend
rmdir /s /q node_modules
npm install

# Frontend
cd frontend
rmdir /s /q node_modules
npm install
```

### Clear MongoDB
```bash
# Mongo shell
mongo
show dbs
db.dropDatabase()
```

### Clear Cache
```bash
npm cache clean --force
```

---

## 📊 Useful Commands

### Check Running Processes
```bash
# List all Node processes
tasklist | findstr node

# Check port usage
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :27017
```

### Kill Process
```bash
# Kill by process ID
taskkill /PID 1234 /F

# Or kill by port
# First get PID from netstat, then taskkill
```

---

## 🔄 Development Workflow (Recommended)

### Terminal 1 - MongoDB
```bash
mongod --dbpath "C:\data\db"
# Keep running
```

### Terminal 2 - Backend
```bash
cd backend
npm start
# Keep running, auto-restarts on file changes with nodemon
```

### Terminal 3 - Frontend
```bash
cd frontend
npm start
# Auto-opens browser and hot-reloads on file changes
```

### Optional Terminal 4 - Work
```bash
# For git, npm commands, etc.
# Navigate as needed
```

---

## 📦 Package Management

### View Installed Packages
```bash
npm list --depth=0
```

### Update Packages
```bash
npm update
```

### Add New Package
```bash
npm install package-name
```

### Remove Package
```bash
npm uninstall package-name
```

---

## 🚀 Deployment Commands

### Build Frontend for Production
```bash
cd frontend
npm run build
# Creates optimized build/ folder
```

### Prepare for Deployment
```bash
# Backend
cd backend
npm install --production

# Frontend
cd frontend
npm install --production
npm run build
```

---

## 🔐 Environment Setup

### Backend .env Template
```
MONGODB_URI=mongodb://localhost:27017/apartment-management
PORT=5000
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Update for Production
```
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=use_strong_random_key
# Generate: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 💡 Pro Tips

1. **Use .env Files**: Never hardcode sensitive data
2. **Keep Terminals Open**: Monitor all services simultaneously
3. **Use Browser DevTools**: Easy debugging of API calls
4. **Test Credentials**: Use provided test accounts
5. **Read Console**: Both browser console and terminal logs
6. **Version Control**: Commit frequently
7. **Backup Database**: Before major changes

---

## ❓ Troubleshooting Quick Links

| Problem | Solution |
|---------|----------|
| `EADDRINUSE` | Port in use - check netstat, kill process |
| MongoDB Error | Start MongoDB service or change connection string |
| JWT Error | Clear localStorage, login again |
| CORS Error | Check backend CORS config and frontend proxy |
| 404 Routes | Check capitalization in route names |
| npm install fails | Run `npm cache clean --force` |

---

## 📚 Documentation Files

- `README.md` - Project overview
- `SETUP_GUIDE.md` - Complete setup instructions
- `COMPLETION_SUMMARY.md` - What's been implemented
- `QUICK_REFERENCE.md` - This file!

---

**Ready to code? 🚀 Start with:**
```bash
# Terminal 1
mongod --dbpath "C:\data\db"

# Terminal 2
cd backend && npm start

# Terminal 3
cd frontend && npm start

# Then access: http://localhost:3000
```
