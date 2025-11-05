const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const authMiddleware = require('../middleware/auth');
const demoStorage = require('../services/demoStorage');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, organization, role } = req.body;

    if (!name || !email || !password || !organization) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if user already exists in demo storage
    if (demoStorage.users[email]) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user in demo storage
    const userId = `user_${Date.now()}`;
    demoStorage.users[email] = {
      _id: userId,
      name,
      email,
      password: hashedPassword,
      organization,
      role: role || 'qa_engineer',
    };

    const token = jwt.sign(
      { userId, role: role || 'qa_engineer' },
      process.env.JWT_SECRET || 'demo-secret-key',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id: userId, name, email, role: role || 'qa_engineer' },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const user = demoStorage.users[email];
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'demo-secret-key',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get current user
router.get('/me', authMiddleware, async (req, res) => {
  try {
    // Find user by ID from demo storage
    let currentUser = null;
    for (const email in demoStorage.users) {
      if (demoStorage.users[email]._id === req.userId) {
        currentUser = demoStorage.users[email];
        break;
      }
    }

    if (!currentUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { password, ...userWithoutPassword } = currentUser;
    res.json(userWithoutPassword);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
