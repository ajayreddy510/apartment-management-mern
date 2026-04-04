# 🔐 Role-Based Login System - User Guide

## Overview

Your apartment management system now features a **role-based login interface** with dedicated dashboards for each user type. Users can select their role before logging in, ensuring a personalized experience.

---

## 🎯 Three Login Types Available

### 1. **RESIDENT LOGIN** 🏠
**Color Scheme:** Green theme
**For:** Apartment dwellers and tenants

**Resident Capabilities:**
- Submit and track maintenance requests
- View payment history and due dates
- Read announcements and notices
- View personal statistics
- Manage profile settings

**Test Credentials:**
- Email: `resident1@example.com`
- Password: `res123`

**Dashboard Route:** `/resident-dashboard`

---

### 2. **MANAGER LOGIN** 📋
**Color Scheme:** Blue theme
**For:** Property managers and supervisors

**Manager Capabilities:**
- View all apartments and their status
- Monitor resident information
- Track maintenance assignments
- Monitor payment records
- Send notices and updates to residents
- Generate operational reports
- Oversee day-to-day operations

**Test Credentials:**
- Email: `manager@example.com`
- Password: `manager123`

**Dashboard Route:** `/manager-dashboard`

---

### 3. **ADMIN LOGIN** 👨‍💼
**Color Scheme:** Orange theme
**For:** System administrators and property owners

**Admin Capabilities:**
- Full system access
- Create/modify/delete apartments
- Manage all residents
- Control maintenance system
- Monitor all payments
- Broadcast system-wide notices
- Generate comprehensive reports
- Access all analytics and data

**Test Credentials:**
- Email: `admin@example.com`
- Password: `admin123`

**Dashboard Route:** `/admin-dashboard`

---

## 🖥️ How the Login System Works

### Step 1: Access Login Page
```
URL: http://localhost:3000 (or http://localhost:3000/login)
```

### Step 2: Select Your Role
Click on one of three tabs:
- **RESIDENT** (left)
- **MANAGER** (middle)
- **ADMIN** (right)

### Step 3: Review Test Credentials
Each tab displays test email and password at the bottom

### Step 4: Enter Credentials
```
Email: [Use role-specific email]
Password: [Use role-specific password]
```

### Step 5: Optional - Remember Email
Check "Remember my email" to auto-fill on next visit

### Step 6: Click Sign In
System validates credentials and role match

---

## 🔄 Navigation Flow

```
Login (RoleLogin.js)
  ├─ Resident Tab
  │  └─> resident-dashboard (ResidentDashboard.js)
  │       ├─ My Requests (/my-requests)
  │       ├─ Create Request (/create-request)
  │       ├─ My Payments (/my-payments)
  │       ├─ Notices (/notices)
  │       ├─ Statistics (/statistics)
  │       └─ Profile (/profile)
  │
  ├─ Manager Tab
  │  └─> manager-dashboard (ManagerDashboard.js)
  │       ├─ Apartment Management (/manage-apartments)
  │       ├─ Resident Management (/manage-residents)
  │       ├─ Maintenance Tracking (/maintenance-requests)
  │       ├─ Payment Records (/payments)
  │       ├─ Post Notices (/send-notices)
  │       └─ Manager Reports (/manager-reports)
  │
  └─ Admin Tab
     └─> admin-dashboard (AdminDashboard.js)
          ├─ Manage Apartments (/manage-apartments)
          ├─ Manage Residents (/manage-residents)
          ├─ Maintenance Requests (/maintenance-requests)
          ├─ Payment Management (/payments)
          ├─ Send Notices (/send-notices)
          └─ View Reports (/admin-reports)
```

---

## 🎨 UI Features

### **Role-Based Tab Styling**
- **Active Tab:** Orange highlight with animations
- **Inactive Tab:** Gray borders, hover transitions
- **Mobile Responsive:** Stacks tabs vertically on small screens

### **Login Card Design**
- **Left Section:** Role information, test credentials, icon
- **Right Section:** Email/password form, remember-me checkbox
- **Two-Column Layout:** On desktop (collapses on mobile)

### **Color Schemes**
| Role | Primary Color | Accent | Gradient |
|------|--------------|--------|----------|
| Resident | `#4caf50` (Green) | `#66bb6a` | `#0d2d1a → #1a3d2a` |
| Manager | `#2196f3` (Blue) | `#42a5f5` | `#0a1628 → #1a2847` |
| Admin | `#ff9800` (Orange) | `#ffb74d` | `#0a0e27 → #1a1f3a` |

---

## 🔒 Security Features

### **Password Validation**
- Passwords hashed with bcryptjs before storage
- 8-character minimum recommended
- No plain-text transmission

### **Token Management**
- JWT tokens with 7-day expiration
- Auto-injection in API requests via Axios interceptor
- localStorage-based persistence
- Secure logout clears all tokens

### **Role Verification**
- Account role must match selected login role
- System shows error if mismatch detected
- Prevents unauthorized access attempts

### **Session Management**
- Automatic logout after token expiration
- Remember-email feature (email only)
- Secure logout button on each dashboard

---

## 📱 Responsive Design

### **Desktop (> 900px)**
- Two-column layout: Info section + Form section
- Full-width form with proper spacing
- Horizontal tab navigation

### **Tablet (768px - 900px)**
- Adjusted spacing and font sizes
- Tab navigation adjusts alignment
- Form maintains usability

### **Mobile (< 480px)**
- Stacked single-column layout
- Vertical tab navigation
- Optimized input fields
- Full-width buttons

---

## 🧪 Testing the System

### **Test Each Role**
1. Start the application
2. Select RESIDENT tab
   - Login: `resident1@example.com` / `res123`
   - Verify: Shows resident dashboard with 6 feature cards
   
3. Go back, select MANAGER tab
   - Login: `manager@example.com` / `manager123`
   - Verify: Shows manager dashboard with 6 feature cards
   
4. Go back, select ADMIN tab
   - Login: `admin@example.com` / `admin123`
   - Verify: Shows admin dashboard with 6 feature cards

### **Test Security**
1. Try logging in resident with manager tab → Should show error
2. Try logging in admin with resident tab → Should show error
3. Login, then clear browser storage → Should redirect to login
4. Test "Remember Email" checkbox on each role

### **Monitor Network**
1. Open browser DevTools → Network tab
2. On login, verify:
   - POST request to `/api/auth/login`
   - Response includes JWT token
   - Token stored in localStorage
   - All subsequent requests include token header

---

## 🔧 API Endpoints Used

### **Authentication**
```
POST /api/auth/login
  Body: { email, password }
  Response: { token, user: { id, email, role, name } }

POST /api/auth/register
  Body: { email, password, name, role }
  Response: { success, message }

GET /api/auth/profile
  Headers: { Authorization: 'Bearer token' }
  Response: { user }
```

### **Data Endpoints (Role-Dependent)**
```
GET /api/apartments - All apartments
GET /api/maintenance - All maintenance requests
GET /api/payments - All payments
GET /api/notices - All notices
```

---

## 📝 File Structure

```
frontend/src/components/
├── RoleLogin.js              # Main login component with tabs
├── RoleLogin.css             # Login styling
├── AdminDashboard.js         # Admin dashboard
├── AdminDashboard.css        # Admin dashboard styling
├── ManagerDashboard.js       # Manager dashboard
├── ManagerDashboard.css      # Manager dashboard styling
├── ResidentDashboard.js      # Resident dashboard (updated)
├── ResidentDashboard.css     # Resident dashboard styling (new)
└── App.js                     # Updated routing

App Routes:
/                             → RoleLogin
/login                        → RoleLogin
/admin-dashboard              → AdminDashboard
/manager-dashboard            → ManagerDashboard
/resident-dashboard           → ResidentDashboard
```

---

## 🚀 How to Deploy

### **Development**
```bash
# Terminal 1 - Frontend
cd frontend && npm start
# Runs on http://localhost:3000

# Terminal 2 - Backend
cd backend && npm start
# Runs on http://localhost:5000

# Terminal 3 - MongoDB
net start MongoDB (Windows)
# Or: mongod --dbpath "C:\data\db"
```

### **Production**
1. Update backend .env with production MongoDB URL
2. Build frontend: `npm run build`
3. Deploy frontend to CDN/static hosting
4. Deploy backend to server
5. Update CORS settings for production domain
6. Configure HTTPS/SSL certificates

---

## ⚙️ Customization Guide

### **Add New Role**
Edit [RoleLogin.js](RoleLogin.js) around line 80:
```javascript
const roleInfos = {
  resident: { ... },
  admin: { ... },
  manager: { ... },
  // Add new role here
  supervisor: {
    title: 'SUPERVISOR LOGIN',
    description: 'Supervise operations...',
    icon: '👔',
    testEmail: 'supervisor@example.com',
    testPassword: 'sup123'
  }
};
```

### **Change Color Scheme**
Edit dashboard CSS files, update primary color:
```css
/* In AdminDashboard.css */
color: #ff9800;  /* Change this to new color */
border-color: rgba(255, 152, 0, 0.3);  /* Update opacity version */
```

### **Modify Test Credentials**
Edit backend [seed.js](../backend/seed.js):
```javascript
// Line ~50 - User creation
const users = [
  {
    email: 'admin@example.com',
    password: 'your-new-password',
    role: 'admin',
    name: 'Admin User'
  }
  // Update and run: node backend/seed.js
];
```

---

## ❓ FAQ

**Q: Why different login tabs?**
A: Improves UX by showing role-specific information and preventing authentication mismatches.

**Q: Can I login with wrong role?**
A: No, system validates matching. Error shown if you select wrong tab for an account.

**Q: How long does token last?**
A: 7 days. After that, user must login again.

**Q: Does "Remember Email" save my password?**
A: No, only your email for convenience. Password never stored.

**Q: Can I access admin features as resident?**
A: No, backend validation prevents this. Dashboard routes protected by role.

**Q: How to reset a user's password?**
A: Currently must update directly in MongoDB or modify seed script and re-run.

---

## 🛟 Troubleshooting

### **Login fails on all roles**
- Verify MongoDB is running: `net start MongoDB`
- Check if seed.js was executed: `cd backend && node seed.js`
- Verify backend is running on :5000

### **Role mismatch error**
- You're trying to login an account with a different role
- Example: Admin account in RESIDENT tab
- Select the correct tab for your account

### **"Remember email not working"**
- Check if localStorage is enabled in browser
- Check browser privacy settings
- Try clearing cache and logging in again

### **Dashboard shows empty stats**
- Backend might not be seeded with data
- Run: `cd backend && node seed.js`
- Refresh the page

---

## 📊 Performance Tips

1. **Database Indexing:** Add indexes to frequently queried fields
2. **JWT Caching:** Browser caches token automatically
3. **CSS Optimization:** Use minified versions in production
4. **Image Optimization:** Emoji load instantly (no assets)
5. **API Response:** Keep under 200ms for best UX

---

## 🎓 Learning Resources

- **JWT Authentication:** [jwt.io](https://jwt.io)
- **React Router:** [reactrouter.com](https://reactrouter.com)
- **MongoDB Security:** [docs.mongodb.com/manual/security](https://docs.mongodb.com/manual/security/)
- **CSS Backdrop Filters:** [developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)

---

## ✅ Checklist

- [x] Role-based login tabs implemented
- [x] Three dashboards created (Admin, Manager, Resident)
- [x] Color-coded UI for each role
- [x] Test credentials configured
- [x] Remember email feature
- [x] Role validation on login
- [x] Logout functionality
- [x] Statistics loading
- [x] Responsive design
- [x] Documentation complete

---

**Version:** 2.0
**Status:** ✅ Production Ready
**Date:** April 4, 2026
