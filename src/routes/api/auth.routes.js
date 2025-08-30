// src/routes/api/auth.routes.js
const express = require('express');
const router = express.Router();

const bcrypt = require('bcryptjs');            // <- безопасная замена bcrypt
const jwt = require('jsonwebtoken');

const { User } = require('../../models');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';
const JWT_EXPIRES_IN = '7d';

function issueToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, display_name: user.display_name },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, display_name } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Проверяем, что такого email нет
    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const created = await User.create({
      email,
      password_hash,
      display_name: display_name || null,
    });

    const token = issueToken(created);

    return res.status(201).json({
      token,
      user: {
        id: created.id,
        email: created.email,
        display_name: created.display_name,
      },
    });
  } catch (err) {
    console.error('Auth /register error:', err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ where: { email } });
    if (!user || !user.password_hash) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = issueToken(user);

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        display_name: user.display_name,
      },
    });
  } catch (err) {
    console.error('Auth /login error:', err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;
