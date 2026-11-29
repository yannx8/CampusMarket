-- Drop old tables if needed to restructure cleanly
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS users;
-- 1. Users Table with Role Assignment
CREATE TABLE users (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(150) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role ENUM('buyer', 'seller') DEFAULT 'buyer',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- 2. Items Table linked to Users via user_id foreign key
CREATE TABLE items (
id INT AUTO_INCREMENT PRIMARY KEY,
title VARCHAR(255) NOT NULL,
price DECIMAL(10, 2) NOT NULL,
category VARCHAR(100) NOT NULL,
image_url VARCHAR(255) DEFAULT NULL,
user_id INT NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
