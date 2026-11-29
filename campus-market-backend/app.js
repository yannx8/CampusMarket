const express = require('express');

const cors = require('cors');

const path = require('path');

const authRoutes = require('./routes/authRoutes');

const itemRoutes = require('./routes/itemRoutes');

const app = express();

app.use(cors());

app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);

app.use('/api/items', itemRoutes);

app.use((err, req, res, next) => {

  console.error(err.message);

  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: err.message
  });
});

module.exports = app;
