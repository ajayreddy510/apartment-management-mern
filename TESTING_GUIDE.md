# 🧪 Complete Testing Guide & Data Flow Verification

## Overview
This guide provides step-by-step instructions to test all pages and ensure data flows correctly from the backend to frontend.

---

## ✅ **PRE-TESTING CHECKLIST**

Before testing, ensure:

- [ ] MongoDB is running: `net start MongoDB`
- [ ] Database is seeded: `cd backend && node seed.js`
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] All components are deployed (no compilation errors)
- [ ] Browser DevTools open (F12)

---

## 🚀 **QUICK START - Full System Test**

### **Terminal 1: Start MongoDB**
```bash
net start MongoDB
# or
mongod --dbpath "C:\data\db"
```

### **Terminal 2: Seed Database**
```bash
cd backend
node seed.js
```

### **Terminal 3: Start Backend**
```bash
cd backend
npm start
# Should show: Server is running on http://localhost:5000
```

### **Terminal 4: Start Frontend**
```bash
cd frontend
npm start
# Should show: Compiled successfully! http://localhost:3000
```

### **Terminal 5: Run Tests**
```bash
cd frontend
npm test
```

---

## 🔌 **API Health Check**

### **Test 1: Backend Health Endpoint**
```bash
# Open PowerShell or Terminal
curl http://localhost:5000/api/health

# Expected Response:
# {"status":"Server is running"}
```

### **Test 2: Health Check via Browser**
```
URL: http://localhost:5000/api/health
Expected: JSON showing server status
```

---

## 🔐 **PHASE 1: Authentication Testing**

### **Test 1.1: Resident Login**
1. Navigate to: `http://localhost:3000`
2. Select **RESIDENT** tab
3. Enter credentials:
   - Email: `resident1@example.com`
   - Password: `res123`
4. Click "Sign In"
5. **Expected:** Redirects to Resident Dashboard
6. **Verify:**
   - Page title shows "Resident Portal"
   - User email displayed in header
   - Shows 3 stat cards (35% font for stat values should display correctly)
   - 6 feature cards visible

### **Test 1.2: Manager Login**
1. Navigate to: `http://localhost:3000`
2. Select **MANAGER** tab
3. Enter credentials:
   - Email: `manager@example.com`
   - Password: `manager123`
4. Click "Sign In"
5. **Expected:** Redirects to Manager Dashboard
6. **Verify:**
   - Page title shows "Manager Dashboard"
   - Blue-themed interface
   - Shows 4 stat cards
   - 6 feature cards visible

### **Test 1.3: Admin Login**
1. Navigate to: `http://localhost:3000`
2. Select **ADMIN** tab
3. Enter credentials:
   - Email: `admin@example.com`
   - Password: `admin123`
4. Click "Sign In"
5. **Expected:** Redirects to Admin Dashboard
6. **Verify:**
   - Page title shows "Admin Dashboard"
   - Orange-themed interface
   - Shows 4 stat cards
   - 6 feature cards visible

### **Test 1.4: Role Mismatch Error**
1. Navigate to: `http://localhost:3000`
2. Select **RESIDENT** tab
3. Enter Admin credentials:
   - Email: `admin@example.com`
   - Password: `admin123`
4. Click "Sign In"
5. **Expected:** Error message appears
6. **Verify:** Message says "This account is for admins. Please select the correct role..."

### **Test 1.5: Invalid Credentials**
1. Navigate to: `http://localhost:3000`
2. Select any tab
3. Enter:
   - Email: `test@invalid.com`
   - Password: `wrongpassword`
4. Click "Sign In"
5. **Expected:** Error message appears
6. **Verify:** Message says "Login failed. Please check your credentials."

---

## 📊 **PHASE 2: Data Flow Testing - Resident Dashboard**

### **Test 2.1: Load Resident Dashboard with Data**
1. Login as resident1@example.com / res123
2. **Verify these elements load:**
   - ✅ Header shows: 🏠 Resident Portal
   - ✅ User email displayed
   - ✅ Logout button visible
   - ✅ Welcome message displays
   - ✅ 3 stat cards load (Requests, Payments, Notices)
   - ✅ Stat values auto-populate from API

### **Test 2.2: Real-Time Stats Loading**
1. Open DevTools → Network tab
2. Refresh the page
3. Look for these API calls:
   ```
   GET /api/maintenance
   GET /api/payments
   GET /api/notices
   ```
4. **Verify:**
   - Requests show status: 200 OK
   - Response contains data
   - Stat cards update with numbers

### **Test 2.3: Navigate Feature Cards**
1. From Resident Dashboard, click each card:
   - 📋 **My Requests** → Should navigate to `/my-requests`
   - ✉️ **Create Request** → Should navigate to `/create-request`
   - 💰 **My Payments** → Should navigate to `/my-payments`
   - 📬 **Notices & Updates** → Should navigate to `/notices`
   - 📊 **My Statistics** → Should navigate to `/statistics`
   - 👤 **My Profile** → Should navigate to `/profile`

2. **Verify:** Page title updates to show selected feature

### **Test 2.4: Logout Functionality**
1. On Resident Dashboard, click "Logout" button
2. **Expected:** Redirects to login page
3. **Verify:** 
   - localStorage token cleared
   - User data cleared
   - Cannot access dashboard without re-login

---

## 📊 **PHASE 3: Data Flow Testing - Manager Dashboard**

### **Test 3.1: Load Manager Dashboard with Data**
1. Login as manager@example.com / manager123
2. **Verify these elements load:**
   - ✅ Header shows: 📋 Manager Dashboard
   - ✅ Blue-themed UI
   - ✅ 4 stat cards load
   - ✅ Stat values populate from API

### **Test 3.2: Real-Time Stats Loading**
1. Open DevTools → Network tab
2. Refresh the page
3. Verify these API calls made:
   ```
   GET /api/apartments
   GET /api/maintenance
   GET /api/payments
   GET /api/notices
   ```

### **Test 3.3: Navigate Feature Cards**
1. Click each card from Manager Dashboard:
   - 🏠 **Apartment Management** → `/manage-apartments`
   - 👥 **Resident Management** → `/manage-residents`
   - 🔧 **Maintenance Tracking** → `/maintenance-requests`
   - 💳 **Payment Records** → `/payments`
   - 📧 **Post Notices** → `/send-notices`
   - 📊 **Manager Reports** → `/manager-reports`

2. Each should load PlaceholderPage with correct title

### **Test 3.4: Apartment Management Page**
1. From Manager Dashboard, click "Apartment Management"
2. Should navigate to `/manage-apartments`
3. **Verify:**
   - ManageApartments component loads
   - "Add New Apartment" button visible
   - Apartment table displays (if data exists)
   - Back to Dashboard button works

---

## 📊 **PHASE 4: Data Flow Testing - Admin Dashboard**

### **Test 4.1: Load Admin Dashboard with Data**
1. Login as admin@example.com / admin123
2. **Verify:**
   - ✅ Header shows: 👨‍💼 Admin Dashboard
   - ✅ Orange-themed UI
   - ✅ 4 stat cards load
   - ✅ Header shows "Admin Management Tools"

### **Test 4.2: Admin Feature Cards**
1. Click each card from Admin Dashboard:
   - 🏠 **Manage Apartments** → ManageApartments component
   - 👤 **Manage Residents** → Placeholder page
   - 🔧 **Maintenance Requests** → Placeholder page
   - 💳 **Payment Management** → Placeholder page
   - 📢 **Send Notices** → Placeholder page
   - 📊 **View Reports** → Placeholder page

---

## 🔌 **PHASE 5: API Endpoint Testing**

### **Test 5.1: Authentication Endpoints**

**Login Endpoint**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# Expected Response:
# {
#   "token": "eyJhbGciOiJIUzI1NiIs...",
#   "user": {
#     "id": "...",
#     "email": "admin@example.com",
#     "role": "admin",
#     "name": "Admin User"
#   }
# }
```

**Profile Endpoint**
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Expected Response:
# { "user": { ... } }
```

### **Test 5.2: Apartment Endpoints**

**Get All Apartments**
```bash
curl -X GET http://localhost:5000/api/apartments \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Expected: Array of 4 apartments with status badges
```

**Get Single Apartment**
```bash
curl -X GET http://localhost:5000/api/apartments/APARTMENT_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Expected: Single apartment object
```

**Create Apartment**
```bash
curl -X POST http://localhost:5000/api/apartments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"number":"101","floor":1,"bedrooms":2,"bathrooms":1,"rent":5000,"status":"available"}'

# Expected: 201 Created with new apartment
```

### **Test 5.3: Maintenance Endpoints**

**Get All Requests**
```bash
curl -X GET http://localhost:5000/api/maintenance \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Expected: Array of maintenance requests
```

**Create Request**
```bash
curl -X POST http://localhost:5000/api/maintenance \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"residentsId":"...","description":"Leaking faucet","priority":"high","category":"plumbing"}'

# Expected: 201 Created
```

### **Test 5.4: Payment Endpoints**

**Get All Payments**
```bash
curl -X GET http://localhost:5000/api/payments \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Expected: Array of payment records
```

### **Test 5.5: Notice Endpoints**

**Get All Notices**
```bash
curl -X GET http://localhost:5000/api/notices \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Expected: Array of notices
```

---

## 🎨 **PHASE 6: UI/UX Testing**

### **Test 6.1: Responsive Design**
- [ ] Desktop (1920x1080): All elements properly spaced
- [ ] Tablet (768x1024): Layout adjusts correctly
- [ ] Mobile (375x667): Single column layout
- [ ] Mobile Small (280x653): Text readable, buttons clickable

### **Test 6.2: Color Themes**
| Role | Primary | Secondary | Background |
|------|---------|-----------|------------|
| Resident | #4caf50 (Green) | #66bb6a | #0d2d1a → #1a3d2a |
| Manager | #2196f3 (Blue) | #42a5f5 | #0a1628 → #1a2847 |
| Admin | #ff9800 (Orange) | #ffb74d | #0a0e27 → #1a1f3a |

**Verify:** Each dashboard uses correct colors

### **Test 6.3: Button Interactions**
- [ ] Hover effects work on all buttons
- [ ] Click feedback visible
- [ ] Disabled state shows on loading
- [ ] Focus states proper for accessibility

### **Test 6.4: Form Interactions** (ManageApartments)
- [ ] Input fields accept text
- [ ] Email inputs validate format
- [ ] Number fields accept only numbers
- [ ] Form submission shows loading state
- [ ] Error messages display clearly

### **Test 6.5: Navigation**
- [ ] All buttons navigate to correct routes
- [ ] Back buttons work
- [ ] Logout clears session
- [ ] Browser back button works
- [ ] Direct URL access works

---

## 🔒 **PHASE 7: Security Testing**

### **Test 7.1: Token Security**
1. Open DevTools → Application → LocalStorage
2. **Verify:** Token is stored
3. Copy token, examine at [jwt.io](https://jwt.io)
4. **Verify:** Token contains user ID, email, role

### **Test 7.2: Protected Routes**
1. Delete token from localStorage:
   ```javascript
   // In DevTools Console
   localStorage.removeItem('token')
   localStorage.removeItem('user')
   ```
2. Refresh page
3. **Expected:** Redirects to login

### **Test 7.3: Role-Based Access**
1. Login as resident
2. Try accessing Admin URL directly:
   ```
   http://localhost:3000/admin-dashboard
   ```
3. **Expected:** Dashboard loads but without admin data

### **Test 7.4: Password Hash Verification**
1. In MongoDB (or admin panel):
   ```
   db.users.findOne({ email: "admin@example.com" })
   ```
2. **Verify:** Password field shows hash (not plain text)
3. Hash starts with `$2a$` or `$2b$` (bcrypt)

---

## 📱 **PHASE 8: Browser Compatibility**

Test on multiple browsers:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

**Verify on each:**
- Page loads correctly
- Styling displays properly
- Forms work
- No console errors
- Animations smooth

---

## 🚨 **PHASE 9: Error Handling**

### **Test 9.1: Network Errors**
1. Stop backend server
2. Try to login
3. **Expected:** Error message shows
4. **Verify:** Message is clear and helpful

### **Test 9.2: Invalid Data**
1. In ManageApartments, try submitting with:
   - Empty required fields
   - Invalid numbers
   - Special characters
2. **Expected:** Validation error shows

### **Test 9.3: Database Errors**
1. Stop MongoDB
2. Try to access any protected page
3. **Expected:** Graceful error message

---

## 📊 **PHASE 10: Performance Testing**

### **Test 10.1: Page Load Time**
1. Open DevTools → Network tab
2. Reload Resident Dashboard
3. **Measure:**
   - DOMContentLoaded time
   - Load complete time
   - **Target:** < 3 seconds

### **Test 10.2: API Response Time**
1. DevTools → Network tab
2. Filter for XHR/Fetch requests
3. **Verify:** Each API call < 200ms
4. Check for slow requests

### **Test 10.3: Bundle Size**
1. Terminal:
   ```bash
   cd frontend
   npm run build
   cd build
   du -sh *
   ```
2. **Check:** JS bundle < 300KB gzipped

---

## ✅ **PHASE 11: Complete Feature Checklist**

### **Login Features**
- [ ] Role selection tabs work
- [ ] Remember email checkbox works
- [ ] Test credentials display correctly
- [ ] Error messages clear
- [ ] Loading state shows
- [ ] Form validation works

### **Admin Dashboard**
- [ ] 4 stat cards load
- [ ] All 6 feature cards visible
- [ ] Clickable navigation works
- [ ] Logout button functional
- [ ] Orange theme applied
- [ ] Responsive on mobile

### **Manager Dashboard**
- [ ] 4 stat cards load
- [ ] All 6 feature cards visible
- [ ] Clickable navigation works
- [ ] Logout button functional
- [ ] Blue theme applied
- [ ] Responsive on mobile

### **Resident Dashboard**
- [ ] 3 stat cards load
- [ ] All 6 feature cards visible
- [ ] Clickable navigation works
- [ ] Logout button functional
- [ ] Green theme applied
- [ ] Responsive on mobile

### **Management Pages**
- [ ] ManageApartments page works
- [ ] All placeholder pages load
- [ ] Titles display correctly
- [ ] Back buttons work
- [ ] Navigation smooth

---

## 📝 **Test Results Template**

```
TEST RUN - [DATE]
==================

Platform: [Windows/Mac/Linux]
Browser: [Chrome/Firefox/Safari/Edge]
Screen Size: [1920x1080 / 768x1024 / 375x667]

AUTHENTICATION:
[ ] Resident Login: PASS/FAIL
[ ] Manager Login: PASS/FAIL
[ ] Admin Login: PASS/FAIL
[ ] Role Mismatch Error: PASS/FAIL
[ ] Invalid Credentials: PASS/FAIL

API CONNECTIVITY:
[ ] Backend Health: PASS/FAIL
[ ] Login Endpoint: PASS/FAIL
[ ] Apartments Endpoint: PASS/FAIL
[ ] Maintenance Endpoint: PASS/FAIL
[ ] Payments Endpoint: PASS/FAIL
[ ] Notices Endpoint: PASS/FAIL

DASHBOARDS:
[ ] Admin Dashboard: PASS/FAIL
[ ] Manager Dashboard: PASS/FAIL
[ ] Resident Dashboard: PASS/FAIL

NAVIGATION:
[ ] Admin Features: PASS/FAIL
[ ] Manager Features: PASS/FAIL
[ ] Resident Features: PASS/FAIL
[ ] Logout: PASS/FAIL

UI/UX:
[ ] Mobile Responsive: PASS/FAIL
[ ] Color Themes: PASS/FAIL
[ ] Animations: PASS/FAIL
[ ] Load Time: PASS/FAIL

NOTES:
[Any issues or observations]

OVERALL: PASS/FAIL
```

---

## 🐛 **Troubleshooting Guide**

### **Login Page Not Loading**
1. Check: Is frontend on port 3000?
2. Check: Are there console errors? (F12)
3. Check: Is React Router installed?
4. Solution: `cd frontend && npm install react-router-dom`

### **Dashboard Shows No Data**
1. Check: Is backend running on :5000?
2. Check: Is MongoDB running?
3. Check: Was seed.js executed?
4. Solution: `cd backend && node seed.js`

### **API Calls Failing**
1. Check: Network tab in DevTools
2. Look for CORS errors
3. Check: Is token being sent?
4. Solution: Restart backend: `npm start`

### **Logout Not Working**
1. Check: Is localStorage being cleared?
2. Open DevTools Console:
   ```javascript
   localStorage.removeItem('token')
   localStorage.removeItem('user')
   location.reload()
   ```

### **Styling Issues**
1. Clear browser cache: `Ctrl+Shift+Delete`
2. Hard refresh: `Ctrl+Shift+R`
3. Check: CSS file linked in HTML
4. Check: No CSS conflicts

---

## 📞 **Support Checklist**

When reporting issues, provide:
- [ ] Browser and version
- [ ] Screenshot of error
- [ ] Console errors (F12 → Console)
- [ ] Network tab data (F12 → Network)
- [ ] Steps to reproduce
- [ ] Expected vs actual behavior

---

## 🎉 **Test Completion**

When all tests pass:
1. [ ] Document results
2. [ ] Note any performance improvements needed
3. [ ] Update documentation if needed
4. [ ] Mark as production-ready
5. [ ] Deploy!

---

**Testing Version:** 1.0
**Status:** Ready to Test
**Date:** April 4, 2026
