// src/middleware/auth.middleware.js
const jwt = require('jsonwebtoken');

module.exports = function authMiddleware(req, res, next) {
  const devMode = process.env.NODE_ENV === 'development';
  const header = req.headers['authorization'] || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    if (devMode) { req.userId = 1; return next(); }
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.sub || decoded.id || decoded.userId;
    if (!req.userId) return res.status(401).json({ message: 'Invalid token' });
    next();
  } catch {
    if (devMode) { req.userId = 1; return next(); }
    return res.status(401).json({ message: 'Invalid token' });
  }
};
