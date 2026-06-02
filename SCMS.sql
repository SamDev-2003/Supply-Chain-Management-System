-- SCMS Database Schema
DROP DATABASE IF EXISTS SCMS;
CREATE DATABASE SCMS;
USE SCMS;

CREATE TABLE Supplier (
  supplierCode VARCHAR(20) PRIMARY KEY,
  supplierName VARCHAR(100) NOT NULL,
  telephone VARCHAR(20),
  address VARCHAR(200),
  email VARCHAR(100)
);

CREATE TABLE Shipment (
  shipmentNumber VARCHAR(20) PRIMARY KEY,
  shipmentDate DATE NOT NULL,
  shipmentStatus VARCHAR(30) NOT NULL,
  destination VARCHAR(150),
  supplierCode VARCHAR(20),
  FOREIGN KEY (supplierCode) REFERENCES Supplier(supplierCode) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE Delivery (
  deliveryCode VARCHAR(20) PRIMARY KEY,
  deliveryDate DATE NOT NULL,
  quantityDelivered INT NOT NULL,
  deliveryStatus VARCHAR(30) NOT NULL,
  shipmentNumber VARCHAR(20),
  FOREIGN KEY (shipmentNumber) REFERENCES Shipment(shipmentNumber) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL
);

-- default user: admin / admin123
INSERT INTO Users (username, password) VALUES ('admin', 'admin123');

-- sample data
INSERT INTO Supplier VALUES
('S001','ABC Traders','0788123456','Kigali','abc@mail.com'),
('S002','XYZ Ltd','0788222333','Musanze','xyz@mail.com');

INSERT INTO Shipment VALUES
('SH001','2026-01-10','Delivered','Kigali','S001'),
('SH002','2026-01-15','Pending','Huye','S002');

INSERT INTO Delivery VALUES
('D001','2026-01-12',50,'Completed','SH001'),
('D002','2026-01-20',20,'Pending','SH002');
