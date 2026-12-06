const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const tokenFor = user => jwt.sign(
  { id: user._id, name: user.name, email: user.email },
  process.env.JWT_SECRET || 'local-dev-secret-change-me',
  { expiresIn: '7d' }
);
const publicUser = user => ({ id: user.id, name: user.name, email: user.email });
exports.register = async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
      return res.status(400).json({ error: 'Enter your name, a valid email and a password of at least 8 characters.' });
    }
    if (await User.exists({ email })) return res.status(409).json({ error: 'An account with this email already exists.' });
    const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
    return res.status(201).json({ token: tokenFor(user), user: publicUser(user) });
  } catch (error) { return next(error); }
};

exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: String(req.body.email || '').trim().toLowerCase() });
    if (!user || !await bcrypt.compare(req.body.password || '', user.passwordHash)) {
      return res.status(401).json({ error: 'Email or password is incorrect.' });
    }
    return res.json({ token: tokenFor(user), user: publicUser(user) });
  } catch (error) { return next(error); }
};
