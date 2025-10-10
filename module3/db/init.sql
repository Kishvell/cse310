-- db/init.sql
-- Module 3 Web App Database Setup

-- 1️⃣ Create the database
-- Note: You may need to create the database separately depending on your PostgreSQL setup
-- CREATE DATABASE module3db;

-- 2️⃣ Connect to the database
-- \c module3db

-- 3️⃣ Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 4️⃣ Products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 5️⃣ Optional: Insert sample users (for testing)
INSERT INTO users (username, password) 
VALUES 
('testuser', '$2b$10$z0h3qP/3Fqv0dY0e5TnPNeQnFJgU4pS1lKX.lL7pOPlZw5mJ4uGka'); 
-- password is "password" hashed with bcrypt

-- 6️⃣ Optional: Insert sample products (for testing)
INSERT INTO products (name, price)
VALUES
('Sample Product 1', 19.99),
('Sample Product 2', 49.95),
('Sample Product 3', 9.99);
