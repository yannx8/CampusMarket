const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
// REGISTER ROUTE
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if(!name || !email || !password) {
      return res.status(400).json({
        success: false, message: 'Please provide name, email, and password.'
      });
    }
    const existingUser = await UserModel.getByEmail(email);
    if(existingUser) {
      return res.status(400).json({ success: false, message: 'Email is already registered.' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = await UserModel.create(name, email, hashedPassword, role);
    res.status(201).json({ success: true, message: 'User registered successfully', data: newUser });
  } catch(error) {
    next(error);
  }
});
// LOGIN ROUTE
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if(!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }
    const user = await UserModel.getByEmail(email);
    if(!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch(error) {
    next(error);
  }
});
module.exports = router;
