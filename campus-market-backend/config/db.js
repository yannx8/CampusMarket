const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// Create connection pool for efficient query execution
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the database connection on startup
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed:', err.message);
  } else {
    console.log('Successfully connected to MariaDB via XAMPP!');
    connection.release();
  }
});

module.exports = pool.promise();