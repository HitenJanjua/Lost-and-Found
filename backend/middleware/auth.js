const jwt = require('jsonwebtoken');
const User = require('../models/User');

const fallbackSecret = 'dev-secret-change-me';
const JWT_SECRET = process.env.JWT_SECRET || fallbackSecret;

if (!process.env.JWT_SECRET) {
  console.warn(
    'JWT_SECRET not set. Falling back to an insecure development secret. ' +
    'Set JWT_SECRET in your environment for production.'
  );
}

// Middleware to verify JWT token
const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Middleware to check if user is admin
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

module.exports = { authenticate, requireAdmin, JWT_SECRET };

