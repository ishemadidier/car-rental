require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Car = require('./models/Car');
const Customer = require('./models/Customer');
const Rental = require('./models/Rental');
const Payment = require('./models/Payment');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/car_rental_db';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Car.deleteMany({});
    await Customer.deleteMany({});
    await Rental.deleteMany({});
    await Payment.deleteMany({});
    console.log('Cleared existing data');

    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({ username: 'admin', email: 'admin@carrental.com', password: hashedPassword, role: 'admin' });
    const staff = await User.create({ username: 'staff', email: 'staff@carrental.com', password: hashedPassword, role: 'staff' });
    console.log('Created users');

    const cars = await Car.insertMany([
      // Economy
      { model: 'Toyota Corolla', year: 2024, plateNumber: 'ECO-1001', pricePerDay: 35, status: 'available' },
      { model: 'Honda Fit', year: 2023, plateNumber: 'ECO-1002', pricePerDay: 30, status: 'available' },
      { model: 'Nissan Versa', year: 2024, plateNumber: 'ECO-1003', pricePerDay: 32, status: 'available' },

      // Sedan
      { model: 'Toyota Camry', year: 2024, plateNumber: 'SED-2001', pricePerDay: 50, status: 'available' },
      { model: 'Honda Civic', year: 2024, plateNumber: 'SED-2002', pricePerDay: 45, status: 'available' },
      { model: 'Mazda 6', year: 2024, plateNumber: 'SED-2003', pricePerDay: 48, status: 'available' },
      { model: 'Audi A4', year: 2024, plateNumber: 'SED-2004', pricePerDay: 90, status: 'available' },
      { model: 'Mercedes C-Class', year: 2023, plateNumber: 'SED-2005', pricePerDay: 95, status: 'available' },

      // SUV
      { model: 'Toyota RAV4', year: 2024, plateNumber: 'SUV-3001', pricePerDay: 65, status: 'available' },
      { model: 'Honda CR-V', year: 2024, plateNumber: 'SUV-3002', pricePerDay: 60, status: 'available' },
      { model: 'BMW X5', year: 2024, plateNumber: 'SUV-3003', pricePerDay: 120, status: 'available' },
      { model: 'Hyundai Tucson', year: 2024, plateNumber: 'SUV-3004', pricePerDay: 55, status: 'available' },
      { model: 'Ford Explorer', year: 2024, plateNumber: 'SUV-3005', pricePerDay: 75, status: 'available' },
      { model: 'Chevrolet Tahoe', year: 2024, plateNumber: 'SUV-3006', pricePerDay: 110, status: 'available' },

      // Luxury
      { model: 'BMW 7 Series', year: 2024, plateNumber: 'LUX-4001', pricePerDay: 150, status: 'available' },
      { model: 'Mercedes S-Class', year: 2024, plateNumber: 'LUX-4002', pricePerDay: 165, status: 'available' },
      { model: 'Porsche Panamera', year: 2024, plateNumber: 'LUX-4003', pricePerDay: 180, status: 'available' },
      { model: 'Audi A8', year: 2023, plateNumber: 'LUX-4004', pricePerDay: 140, status: 'available' },

      // Electric
      { model: 'Tesla Model 3', year: 2024, plateNumber: 'EV-5001', pricePerDay: 85, status: 'available' },
      { model: 'Tesla Model Y', year: 2024, plateNumber: 'EV-5002', pricePerDay: 95, status: 'available' },
      { model: 'Tesla Model S', year: 2024, plateNumber: 'EV-5003', pricePerDay: 130, status: 'available' },
      { model: 'Rivian R1T', year: 2024, plateNumber: 'EV-5004', pricePerDay: 125, status: 'available' },
      { model: 'Ford Mustang Mach-E', year: 2024, plateNumber: 'EV-5005', pricePerDay: 90, status: 'available' },

      // Sports
      { model: 'Ford Mustang', year: 2024, plateNumber: 'SPT-6001', pricePerDay: 110, status: 'available' },
      { model: 'Chevrolet Corvette', year: 2024, plateNumber: 'SPT-6002', pricePerDay: 145, status: 'available' },
      { model: 'Porsche 911', year: 2024, plateNumber: 'SPT-6003', pricePerDay: 195, status: 'available' },
      { model: 'BMW M4', year: 2024, plateNumber: 'SPT-6004', pricePerDay: 135, status: 'maintenance' },
      { model: 'Audi R8', year: 2023, plateNumber: 'SPT-6005', pricePerDay: 220, status: 'available' },

      // Minivan / Family
      { model: 'Honda Odyssey', year: 2024, plateNumber: 'FAM-7001', pricePerDay: 70, status: 'available' },
      { model: 'Toyota Sienna', year: 2024, plateNumber: 'FAM-7002', pricePerDay: 75, status: 'available' },
      { model: 'Chrysler Pacifica', year: 2024, plateNumber: 'FAM-7003', pricePerDay: 65, status: 'available' },

      // Truck
      { model: 'Ford F-150', year: 2024, plateNumber: 'TRK-8001', pricePerDay: 80, status: 'available' },
      { model: 'Chevrolet Silverado', year: 2024, plateNumber: 'TRK-8002', pricePerDay: 85, status: 'available' },
      { model: 'Ram 1500', year: 2024, plateNumber: 'TRK-8003', pricePerDay: 78, status: 'available' },
      { model: 'Toyota Tacoma', year: 2024, plateNumber: 'TRK-8004', pricePerDay: 70, status: 'rented' }
    ]);
    console.log('Created cars');

    const customers = await Customer.insertMany([
      { name: 'John Smith', phone: '+1-555-0101', email: 'john@email.com', licenseNumber: 'DL-100001', address: '123 Main St, New York, NY' },
      { name: 'Sarah Johnson', phone: '+1-555-0102', email: 'sarah@email.com', licenseNumber: 'DL-100002', address: '456 Oak Ave, Los Angeles, CA' },
      { name: 'Michael Brown', phone: '+1-555-0103', email: 'michael@email.com', licenseNumber: 'DL-100003', address: '789 Pine Rd, Chicago, IL' },
      { name: 'Emily Davis', phone: '+1-555-0104', email: 'emily@email.com', licenseNumber: 'DL-100004', address: '321 Elm St, Houston, TX' },
      { name: 'David Wilson', phone: '+1-555-0105', email: 'david@email.com', licenseNumber: 'DL-100005', address: '654 Maple Dr, Phoenix, AZ' }
    ]);
    console.log('Created customers');

    const rental1 = await Rental.create({ carId: cars[3]._id, customerId: customers[0]._id, startDate: new Date('2025-01-10'), endDate: new Date('2025-01-15'), totalAmount: 250, status: 'completed' });
    const rental2 = await Rental.create({ carId: cars[4]._id, customerId: customers[1]._id, startDate: new Date('2025-01-12'), endDate: new Date('2025-01-18'), totalAmount: 270, status: 'completed' });
    const rental3 = await Rental.create({ carId: cars[10]._id, customerId: customers[2]._id, startDate: new Date('2025-01-20'), endDate: new Date('2025-01-25'), totalAmount: 600, status: 'active' });
    const rental4 = await Rental.create({ carId: cars[19]._id, customerId: customers[3]._id, startDate: new Date('2025-02-01'), endDate: new Date('2025-02-05'), totalAmount: 340, status: 'active' });
    console.log('Created rentals');

    await Payment.insertMany([
      { rentalId: rental1._id, amount: 250, paymentDate: new Date('2025-01-10'), method: 'credit_card', status: 'completed' },
      { rentalId: rental2._id, amount: 270, paymentDate: new Date('2025-01-12'), method: 'cash', status: 'completed' },
      { rentalId: rental3._id, amount: 600, paymentDate: new Date('2025-01-20'), method: 'online', status: 'completed' },
      { rentalId: rental4._id, amount: 340, paymentDate: new Date('2025-02-01'), method: 'debit_card', status: 'completed' }
    ]);
    console.log('Created payments');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDatabase();
