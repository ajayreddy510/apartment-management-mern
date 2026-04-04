const User = require('../models/User');
const LoginHistory = require('../models/LoginHistory');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

const getClientIP = (req) => {
  return req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'Unknown';
};

const recordLoginHistory = async (userId, email, role, status, ipAddress, userAgent, failureReason = null) => {
  try {
    await LoginHistory.create({
      userId: status === 'success' ? userId : null,
      email,
      role,
      status,
      ipAddress,
      userAgent,
      failureReason,
      loginTime: new Date()
    });
  } catch (error) {
    console.error('Error recording login history:', error);
  }
};

exports.register = async (req, res) => {
  try {
    const { email, password, name, role, phone } = req.body;

    // Only allow Resident role for public registration
    if (role && role !== 'Resident') {
      return res.status(403).json({ message: 'Only Resident accounts can be created through registration. Contact administrator for Admin/Manager accounts.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = new User({
      email,
      password,
      name,
      phone,
      role: 'Resident' // Always set to Resident for public registration
    });

    await user.save();

    const token = generateToken(user);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const ipAddress = getClientIP(req);
    const userAgent = req.headers['user-agent'] || 'Unknown';

    const user = await User.findOne({ email });
    
    if (!user) {
      // Record failed login attempt
      await recordLoginHistory(null, email, 'Unknown', 'failed', ipAddress, userAgent, 'Invalid email');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      // Record failed login attempt
      await recordLoginHistory(user._id, email, user.role, 'failed', ipAddress, userAgent, 'Invalid password');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);

    // Record successful login
    await recordLoginHistory(user._id, email, user.role, 'success', ipAddress, userAgent);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch profile', error: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, email, phone, role, apartment } = req.body;
    
    const user = await User.findById(req.user.id);
    
    // Update allowed fields (don't allow email or role changes)
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (apartment) user.apartment = apartment;
    
    await user.save();
    
    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        apartment: user.apartment
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update profile', error: error.message });
  }
};

exports.getLoginHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const limit = parseInt(req.query.limit) || 50;
    const page = parseInt(req.query.page) || 1;

    const history = await LoginHistory.find({ userId })
      .sort({ loginTime: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await LoginHistory.countDocuments({ userId });

    res.json({
      message: 'Login history retrieved',
      data: history,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch login history', error: error.message });
  }
};

exports.getAllLoginHistory = async (req, res) => {
  try {
    // Only admin can view all login history
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Unauthorized: Only admins can view all login history' });
    }

    const limit = parseInt(req.query.limit) || 50;
    const page = parseInt(req.query.page) || 1;
    const email = req.query.email;
    const role = req.query.role;

    const filter = {};
    if (email) filter.email = new RegExp(email, 'i');
    if (role) filter.role = role;

    const history = await LoginHistory.find(filter)
      .sort({ loginTime: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await LoginHistory.countDocuments(filter);

    res.json({
      message: 'All login history retrieved',
      data: history,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch login history', error: error.message });
  }
};

exports.logout = async (req, res) => {
  try {
    const userId = req.user.id;

    // Update the most recent login record with logout time and calculate session duration
    const latestLogin = await LoginHistory.findOne({ userId, status: 'success' })
      .sort({ loginTime: -1 });

    if (latestLogin && !latestLogin.logoutTime) {
      const sessionDuration = Math.floor((Date.now() - latestLogin.loginTime.getTime()) / 1000);
      latestLogin.logoutTime = new Date();
      latestLogin.sessionDuration = sessionDuration;
      await latestLogin.save();
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Logout failed', error: error.message });
  }
};
