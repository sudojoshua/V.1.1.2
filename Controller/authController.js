const { hashPassword, verifyPassword } = require('../utils/password');
const { findByUsername, createUser } = require('../models/UserModel');
const { signToken } = require('../utils/Tokens');

async function signup(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, message: 'Missing credentials' });

    const existing = await findByUsername(username);
    if (existing) return res.status(400).json({ success: false, message: 'Username already taken' });

    const hash = hashPassword(password);
    const user = await createUser({ username, password: hash });

    const token = signToken({ id: user.id });
    return res.json({ success: true, token, user: { id: user.id, username: user.username } });
  } catch (err) {
    console.error('Signup error:', err.message, err);
    return res.status(500).json({ success: false, message: 'Server error: ' + err.message });
  }
}

async function login(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, message: 'Missing credentials' });

    const user = await findByUsername(username);
    if (!user) return res.status(400).json({ success: false, message: 'Invalid username or password' });

    const valid = verifyPassword(password, user.password);
    if (!valid) return res.status(400).json({ success: false, message: 'Invalid username or password' });

    const token = signToken({ id: user.id });
    return res.json({ success: true, token, user: { id: user.id, username: user.username } });
  } catch (err) {
    console.error('Login error', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function me(req, res) {
  try {
    // requireAuth sets req.user
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    return res.json({ success: true, user: req.user });
  } catch (err) {
    console.error('Me error', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
}

module.exports = { signup, login, me };
