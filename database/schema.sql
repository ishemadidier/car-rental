-- Car Rental Management System Database Schema
-- MySQL Database Setup

-- Create database
CREATE DATABASE IF NOT EXISTS car_rental_db;
USE car_rental_db;

-- Users table (for authentication)
CREATE TABLE IF NOT EXISTS users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(50) UNIQUE NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Role ENUM('admin', 'staff') DEFAULT 'staff',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Cars table
CREATE TABLE IF NOT EXISTS cars (
    CarID INT AUTO_INCREMENT PRIMARY KEY,
    Model VARCHAR(100) NOT NULL,
    Year INT NOT NULL,
    PlateNumber VARCHAR(20) UNIQUE NOT NULL,
    PricePerDay DECIMAL(10, 2) NOT NULL,
    Status ENUM('available', 'rented', 'maintenance') DEFAULT 'available',
    ImageURL VARCHAR(255) DEFAULT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Phone VARCHAR(20) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    LicenseNumber VARCHAR(50) UNIQUE NOT NULL,
    Address TEXT,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Rentals table
CREATE TABLE IF NOT EXISTS rentals (
    RentalID INT AUTO_INCREMENT PRIMARY KEY,
    CarID INT NOT NULL,
    CustomerID INT NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    TotalAmount DECIMAL(10, 2) DEFAULT 0.00,
    Status ENUM('active', 'completed', 'cancelled') DEFAULT 'active',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (CarID) REFERENCES cars(CarID) ON DELETE CASCADE,
    FOREIGN KEY (CustomerID) REFERENCES customers(CustomerID) ON DELETE CASCADE
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
    PaymentID INT AUTO_INCREMENT PRIMARY KEY,
    RentalID INT NOT NULL,
    Amount DECIMAL(10, 2) NOT NULL,
    PaymentDate DATE NOT NULL,
    Method ENUM('cash', 'credit_card', 'debit_card', 'online') DEFAULT 'cash',
    Status ENUM('pending', 'completed', 'refunded') DEFAULT 'pending',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (RentalID) REFERENCES rentals(RentalID) ON DELETE CASCADE
);

-- Insert initial admin user (password: admin123 - hashed with bcrypt)
INSERT INTO users (Username, Email, Password, Role) VALUES 
('admin', 'admin@carrental.com', '$2b$10$X7rRq3pZGkXQZ5rQkZqQe.K5yF6wXJQkZqQe.K5yF6wXJQkZqQe.', 'admin');

-- Insert initial cars
INSERT INTO cars (Model, Year, PlateNumber, PricePerDay, Status) VALUES 
('Toyota Camry', 2024, 'ABC-1234', 50.00, 'available'),
('Honda Civic', 2024, 'DEF-5678', 45.00, 'available'),
('BMW X5', 2024, 'GHI-9012', 120.00, 'available'),
('Mercedes C-Class', 2023, 'JKL-3456', 95.00, 'available'),
('Tesla Model 3', 2024, 'MNO-7890', 85.00, 'available'),
('Ford Mustang', 2024, 'PQR-1234', 110.00, 'available'),
('Audi A4', 2023, 'STU-5678', 90.00, 'maintenance'),
('Hyundai Tucson', 2024, 'VWX-9012', 55.00, 'available');

-- Insert initial customers
INSERT INTO customers (Name, Phone, Email, LicenseNumber, Address) VALUES 
('John Smith', '+1-555-0101', 'john@email.com', 'DL-100001', '123 Main St, New York, NY'),
('Sarah Johnson', '+1-555-0102', 'sarah@email.com', 'DL-100002', '456 Oak Ave, Los Angeles, CA'),
('Michael Brown', '+1-555-0103', 'michael@email.com', 'DL-100003', '789 Pine Rd, Chicago, IL'),
('Emily Davis', '+1-555-0104', 'emily@email.com', 'DL-100004', '321 Elm St, Houston, TX'),
('David Wilson', '+1-555-0105', 'david@email.com', 'DL-100005', '654 Maple Dr, Phoenix, AZ');

-- Insert sample rentals
INSERT INTO rentals (CarID, CustomerID, StartDate, EndDate, TotalAmount, Status) VALUES 
(1, 1, '2025-01-10', '2025-01-15', 250.00, 'completed'),
(2, 2, '2025-01-12', '2025-01-18', 270.00, 'completed'),
(3, 3, '2025-01-20', '2025-01-25', 600.00, 'active'),
(5, 4, '2025-02-01', '2025-02-05', 340.00, 'active');

-- Insert sample payments
INSERT INTO payments (RentalID, Amount, PaymentDate, Method, Status) VALUES 
(1, 250.00, '2025-01-10', 'credit_card', 'completed'),
(2, 270.00, '2025-01-12', 'cash', 'completed'),
(3, 600.00, '2025-01-20', 'online', 'completed'),
(4, 340.00, '2025-02-01', 'debit_card', 'completed');
