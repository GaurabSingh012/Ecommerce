const mongoose = require('mongoose');

// Minimal User Schema
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  // NOTE: In a real app, always use bcrypt to hash passwords!
  password: { type: String, required: true }, 
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
