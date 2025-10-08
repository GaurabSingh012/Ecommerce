const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const path = require('path');
const authRoutes = require('./routes/auth');

const app = express();
// Default port 5000 for local development, or use environment variable (essential for AWS)
const PORT = process.env.PORT || 5000; 

// 1. MIDDLEWARE
app.use(cors());
app.use(express.json()); // To parse JSON bodies sent by the React app

// 2. DATABASE CONNECTION
// This attempts to connect to MongoDB using the URI specified in the .env file.
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error. Check MONGO_URI in .env:', err));

// 3. API ROUTING
// All authentication routes will be prefixed with /api/auth
app.use('/api/auth', authRoutes); 

// ----------------------------------------------------
// 4. AWS DEPLOYMENT SETUP (Handles the full-stack serving)
// ----------------------------------------------------
// This block tells the server how to serve the React frontend when deployed.

// Check if running in a production environment (which AWS EB sets)
if (process.env.NODE_ENV === 'production') {
  // Serve static files (the built React assets) from the 'public' folder
  app.use(express.static(path.join(__dirname, 'public')));

  // For any non-API route, serve the main index.html file (for React Router)
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'public', 'index.html'));
  });
}
// ----------------------------------------------------

// 5. Start Server
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
