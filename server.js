// server.js - Main Express server for REST API Checkpoint
// Launches server, connects to MongoDB, handles 4 CRUD routes for Users

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from config/.env
dotenv.config({ path: './config/.env' });

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Import User model
const User = require('./models/User');

// Connect to MongoDB (local)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.log('MongoDB connection error:', err));

// Route 1: GET /users - RETURN ALL USERS
app.get('/users', async (req, res) => {
  try {
    // Use Mongoose .find() to get all users
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});

// Route 2: POST /users - ADD A NEW USER TO THE DATABASE
app.post('/users', async (req, res) => {
  try {
    // Use Mongoose .create() to add new user from req.body
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: 'Error creating user', error: error.message });
  }
});

// Route 3: PUT /users/:id - EDIT A USER BY ID
app.put('/users/:id', async (req, res) => {
  try {
    // Use Mongoose .findByIdAndUpdate() to edit user by ID
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: 'Error updating user', error: error.message });
  }
});

// Route 4: DELETE /users/:id - REMOVE A USER BY ID
app.delete('/users/:id', async (req, res) => {
  try {
    // Use Mongoose .findByIdAndDelete() to remove user by ID
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully', id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
});

// Launch server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
