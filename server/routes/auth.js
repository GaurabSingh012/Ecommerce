const express = require('express');
const router = express.Router();
// const User = require('../models/User'); // Import the User model if needed later

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  // *** Minimal hardcoded login check for quick setup ***
  if (username === 'testuser' && password === 'mypass') {
    return res.json({ 
      success: true, 
      message: 'Login successful',
      token: 'mock-jwt-token-for-gstore' // Send back a mock token
    });
  }

  // Fail if credentials don't match
  res.status(401).json({ 
    success: false, 
    message: 'Invalid credentials. Please use testuser / mypass.' 
  });
});

module.exports = router;

