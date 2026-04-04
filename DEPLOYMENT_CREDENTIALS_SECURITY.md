# 🔐 Deployment & Credentials Security Guide

## Overview
This guide ensures your API credentials, database passwords, and secrets are secure during deployment with MongoDB Atlas.

---

## 🛡️ SECURITY RULES

### ✅ MUST DO:
1. ✅ Never commit `.env` files to git
2. ✅ Use strong, random passwords (20+ characters)
3. ✅ Change JWT_SECRET for production
4. ✅ Use HTTPS/SSL for all connections
5. ✅ Enable IP whitelist in MongoDB Atlas
6. ✅ Rotate credentials every 90 days
7. ✅ Use environment-specific configs
8. ✅ Enable 2FA on all accounts
9. ✅ Audit logs regularly
10. ✅ Keep dependencies updated

### ❌ NEVER DO:
1. ❌ Commit .env files
2. ❌ Share passwords via email
3. ❌ Use default/simple passwords
4. ❌ Allow 0.0.0.0/0 IP access in production
5. ❌ Disable SSL/TLS
6. ❌ Log sensitive data
7. ❌ Use same password everywhere
8. ❌ Hardcode credentials in code
9. ❌ Skip security updates
10. ❌ Use public repositories for credentials

---

## 📁 FILE STRUCTURE FOR CREDENTIALS

### Organize Your Project
```
project_mern/
├── backend/
│   ├── .env                      ← Local development (NEVER commit)
│   ├── .env.development.example  ← Template for development
│   ├── .env.production.example   ← Template for production
│   ├── .gitignore                ← Ignore .env files
│   ├── server.js                 ← Uses process.env.MONGODB_URI
│   └── seed.js                   ← Uses process.env.MONGODB_URI
├── .gitignore                    ← Root gitignore
└── MONGODB_ATLAS_SETUP.md        ← This guide
```

---

## 🔑 SETTING UP GIT TO IGNORE CREDENTIALS

### Step 1: Create/Update .gitignore

**File:** `.gitignore` (in root)

```
# Environment Variables - NEVER commit these!
.env
.env.local
.env.*.local
.env.development
.env.production
.env.staging

# Temporary files
*.log
*.tmp
*.temp

# Dependencies
node_modules/
package-lock.json

# OS files
.DS_Store
desktop.ini

# IDE
.vscode/
.idea/
*.swp
*.swo

# Build outputs
dist/
build/
coverage/

# Database
*.db
*.sqlite
backup/
```

**File:** `backend/.gitignore`

```
# CRITICAL: Environment files with credentials
.env
.env.local
.env.development
.env.production
.env.staging
.env.*.local

# Node modules
node_modules/

# Logs
logs/
*.log
npm-debug.log*

# OS
.DS_Store

# IDE
.vscode/
.idea/

# Temporary
tmp/
temp/
```

### Step 2: Verify Git Won't Track .env Files

```bash
# This should show NO .env files
git status

# If .env files already committed:
git rm --cached .env
git rm --cached .env.production
git commit -m "Remove committed .env files (SECURITY)"
git push
```

---

## 🚀 DEPLOYMENT CREDENTIAL SETUP

### Step 1: Generate Strong Passwords & Secrets

**Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Output example:
# a7f3e8b2c1d9e4f6a2b5c8d1e9f3a6b7c2d5e8f1a4b7c0d3e6f9a2b5c8d1e4f
```

**Generate Database Password:**
- Use MongoDB Atlas "Generate Secure Password" button
- Should be 20+ characters with mix of letters, numbers, symbols

**Generate API Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
```

### Step 2: Create Production .env

**Never commit this file! Store it securely!**

```bash
cd backend

# Copy example file
cp .env.production.example .env.production

# Edit with your credentials
nano .env.production
# or
code .env.production
```

**Update these values:**
```env
# MONGODB_URI - from MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/database

# JWT_SECRET - use generated random string
JWT_SECRET=a7f3e8b2c1d9e4f6a2b5c8d1e9f3a6b7c2d5e8f1a4b7c0d3e6f9a2b5c8d1e4f

# FRONTEND_URL - your domain
FRONTEND_URL=https://yourdomain.com

# API_URL - your API domain
API_URL=https://api.yourdomain.com

# EMAIL credentials - if using SendGrid
SENDGRID_API_KEY=SG.xxxxx
```

### Step 3: Secure File Permissions

```bash
# Make .env readable only by owner
chmod 600 .env.production

# Verify permissions (should be -rw-------)
ls -la .env.production
```

---

## 📦 STORING CREDENTIALS FOR DEPLOYMENT

### Option 1: Heroku (Recommended for beginners)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
heroku config:set JWT_SECRET=a7f3e8b2c1d9e4f6a2b5c8d1e9f3a6b7c...
heroku config:set NODE_ENV=production
heroku config:set FRONTEND_URL=https://your-app.herokuapp.com

# Verify
heroku config

# Deploy
git push heroku main
```

### Option 2: AWS (For production)

```bash
# 1. Use AWS Parameters Store
# 2. Or use AWS Secrets Manager
# 3. Or pass via docker env vars

# Example with deployment script:
aws ssm put-parameter \
  --name /apartment-app/MONGODB_URI \
  --value "mongodb+srv://..." \
  --type "SecureString"

# In app, load from Parameter Store
```

### Option 3: Docker Deployment

```bash
# Create .env.production locally
# Build with docker
docker build -t apartment-app .

# Run with environment variables
docker run \
  -e MONGODB_URI=mongodb+srv://... \
  -e JWT_SECRET=... \
  -e NODE_ENV=production \
  apartment-app

# Or use docker-compose with env file
```

### Option 4: Azure / Google Cloud / DigitalOcean

Each platform has its own secrets management:

**Azure:**
- Use Azure Key Vault
- Reference in app settings

**Google Cloud:**
- Use Secret Manager
- Load via API

**DigitalOcean:**
- Use App Platform environment variables
- Set in dashboard or CLI

---

## 🧪 TESTING CREDENTIALS LOCALLY

### Test with Development Database
```bash
# Use local MongoDB
MONGODB_URI=mongodb://localhost:27017/apartment_management
npm run dev

# Should connect successfully
```

### Test with MongoDB Atlas
```bash
# Use cloud MongoDB
NODE_ENV=development npm start
# Enter MongoDB Atlas connection string in .env

# Should show:
# ✅ Connected to MongoDB
# 📊 Environment: development
```

### Test Production Configuration Locally
```bash
# Simulate production (but with dev database)
NODE_ENV=production npm start

# Check:
# - No debug logs
# - HTTPS check
# - CORS headers
# - Error handling
```

---

## 📋 DEPLOYMENT CHECKLIST

### Before Deployment:

- [ ] MongoDB Atlas cluster created and running
- [ ] Database user created with strong password
- [ ] Collections seeded with test data
- [ ] Connection string saved securely
- [ ] .env.production created with all values
- [ ] JWT_SECRET changed from default
- [ ] FRONTEND_URL updated to production domain
- [ ] API_URL updated to production domain
- [ ] CORS origins configured correctly
- [ ] IP whitelist updated (remove 0.0.0.0/0 if used)
- [ ] SSL/TLS certificates ready
- [ ] Email service configured (SendGrid, etc)
- [ ] Backup strategy planned
- [ ] Monitoring set up
- [ ] Logging configured
- [ ] Error tracking enabled (Sentry, etc)
- [ ] 2FA enabled on all accounts
- [ ] Documentation updated

### After Deployment:

- [ ] Health check endpoint working
- [ ] API endpoints responding correctly
- [ ] Database connection verified
- [ ] Authentication tested (all roles)
- [ ] Data flow working end-to-end
- [ ] Logs being recorded
- [ ] Alerts configured
- [ ] Backups running
- [ ] SSL certificate valid
- [ ] Performance acceptable (< 200ms API response)
- [ ] No exposed credentials in logs
- [ ] Monitoring dashboard set up

---

## 🔄 CREDENTIAL ROTATION

### When to Rotate:
- Every 90 days (security best practice)
- When employee leaves
- After security incident
- When credentials potentially exposed
- Annual security review

### How to Rotate:

**Step 1: Generate New Credentials**
```bash
# New JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or reset MongoDB password in Atlas
```

**Step 2: Update in Deployment Platform**
```bash
# If using Heroku
heroku config:set JWT_SECRET=new_secret

# If using AWS Parameter Store
aws ssm put-parameter \
  --name /apartment-app/JWT_SECRET \
  --value "new_secret" \
  --overwrite
```

**Step 3: Deploy New Version**
```bash
git push heroku main  # or your CI/CD deployment
```

**Step 4: Verify**
- Restart application (if needed)
- Test authentication
- Monitor logs for errors

**Step 5: Document Change**
- Record date of rotation
- Update security log
- Notify team members

---

## 🪵 LOGGING BEST PRACTICES

### What to Log:
```javascript
// ✅ Good - Log audit trail
app.get('/api/apartments', (req, res) => {
  console.log(`[${new Date().toISOString()}] GET /api/apartments - User: ${req.user.id}`);
  // ... rest of code
});
```

### What NOT to Log:
```javascript
// ❌ Bad - Logs password!
console.log('User login:', email, password);

// ❌ Bad - Logs token!
console.log('Auth header:', authHeader);

// ❌ Bad - Logs API key!
console.log('MongoDB URI:', process.env.MONGODB_URI);
```

### Secure Logging Setup:
```javascript
// Use environment-specific logging
const logger = {
  log: (msg) => {
    if (process.env.NODE_ENV === 'production') {
      // Send to logging service (Sentry, LogRocket, etc)
      sendToLoggingService(msg);
    } else {
      console.log(msg);
    }
  }
};
```

---

## 🚨 INCIDENT RESPONSE

### If Credentials are Exposed:

1. **Immediately:**
   - Rotate all affected credentials
   - Change MongoDB password
   - Regenerate JWT_SECRET
   - Monitor for unauthorized access

2. **In next 1 hour:**
   - Redeploy application with new secrets
   - Check logs for suspicious activity
   - Audit database changes
   - Notify security team

3. **In next 24 hours:**
   - Review access logs
   - Document what happened
   - Update security procedures
   - Conduct security audit

4. **Follow up:**
   - Brief team on incident
   - Update security training
   - Implement preventive measures
   - Plan security review

---

## 📞 QUICK REFERENCE

### Generate Secrets:
```bash
# JWT Secret (32 bytes hex)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# API Key (64 bytes base64)
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"

# Database Password (20 chars)
node -e "console.log(require('crypto').randomBytes(15).toString('hex'))"
```

### Check .env Files Aren't Committed:
```bash
git log --all -- .env
git log --all -- .env.production
# Should return nothing
```

### Remove Accidentally Committed .env:
```bash
git rm --cached .env.production
git commit --amend
git push --force-with-lease
# Then rotate all credentials!
```

### View Deployment Environment Variables:

**Heroku:**
```bash
heroku config
```

**AWS:**
```bash
aws ssm get-parameters-by-path --path /apartment-app --recursive
```

**Docker:**
```bash
docker inspect container-name | grep Env
```

---

## ✅ FINAL SECURITY CHECKLIST

- [x] .env files in .gitignore
- [x] No .env files committed to git
- [x] Strong passwords (20+ chars)
- [x] JWT_SECRET changed from default
- [x] HTTPS/SSL enabled
- [x] MongoDB IP whitelist configured
- [x] 2FA enabled on accounts
- [x] Backups enabled
- [x] Monitoring set up
- [x] Logs don't expose secrets
- [x] Credentials rotated every 90 days
- [x] Access controls reviewed
- [x] Team trained on security
- [x] Incident response plan ready

---

**Security Guide Version:** 2.0
**Status:** Production Ready
**Last Updated:** April 4, 2026
