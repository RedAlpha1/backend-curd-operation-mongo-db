const mongoose = require('mongoose');

// Define the structure of a user
const userSchema = new mongoose.Schema({
  name: {
    type: String,           // Text
    required: true          // Must provide this
  },
  email: {
    type: String,
    required: true,
    unique: true            // No two users can have same email
  },
  age: {
    type: Number            // Number (optional)
  },
  status: {
    type: String,
    default: 'active'       // If not provided, use 'active'
  }
}, {
  timestamps: true          // Automatically add createdAt and updatedAt
});

// Create the User model
const User = mongoose.model('User', userSchema);

module.exports = User;