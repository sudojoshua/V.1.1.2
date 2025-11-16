const { verifyToken } = require('../utils/Tokens');
const { findById } = require('../models/UserModel');

async function requireAuth(req, res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ success: false, message: 'No token provided' });

    const token = auth.split(' ')[1];
    const decoded = verifyToken(token);
    if (!decoded || !decoded.id) return res.status(401).json({ success: false, message: 'Invalid token' });

    const user = await findById(decoded.id);
    if (!user) return res.status(401).json({ success: false, message: 'User not found' });

    req.user = user;
    next();
  } catch (err) {
    console.error('Auth error', err.message);
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
}

module.exports = requireAuth;
