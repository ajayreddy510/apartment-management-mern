const mongoose = require('mongoose');
const User = require('./models/User');
const Apartment = require('./models/Apartment');
const Resident = require('./models/Resident');
const MaintenanceRequest = require('./models/MaintenanceRequest');
const Payment = require('./models/Payment');
const Notice = require('./models/Notice');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Apartment.deleteMany({});
    await Resident.deleteMany({});
    await MaintenanceRequest.deleteMany({});
    await Payment.deleteMany({});
    await Notice.deleteMany({});

    console.log('Cleared existing data');

    // Create Users
    const users = await User.create([
      {
        email: 'vankanamratha06@gmail.com',
        password: 'admin123',
        name: 'Admin',
        role: 'Admin'
      },
      {
        email: 'iswarya0811@gmail.com',
        password: 'manager123',
        name: 'Manager',
        role: 'Manager'
      },
      {
        email: 'resident1@example.com',
        password: 'res123',
        name: 'John resident1',
        role: 'Resident'
      },
      {
        email: 'resident2@example.com',
        password: 'res123',
        name: 'Jane Resident',
        role: 'Resident'
      }
    ]);

    console.log('Created users:', users.length);

    // Create Apartments
    const apartments = await Apartment.create([
      {
        apartmentNumber: '101',
        floor: 1,
        bedrooms: 2,
        bathrooms: 1,
        squareFeet: 900,
        monthlyRent: 1200,
        status: 'Occupied'
      },
      {
        apartmentNumber: '102',
        floor: 1,
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1200,
        monthlyRent: 1600,
        status: 'Occupied'
      },
      {
        apartmentNumber: '201',
        floor: 2,
        bedrooms: 2,
        bathrooms: 1,
        squareFeet: 900,
        monthlyRent: 1200,
        status: 'Available'
      },
      {
        apartmentNumber: '202',
        floor: 2,
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1200,
        monthlyRent: 1600,
        status: 'Maintenance'
      }
    ]);

    console.log('Created apartments:', apartments.length);

    // Create Residents
    const residents = await Resident.create([
      {
        userId: users[2]._id,
        apartmentId: apartments[0]._id,
        moveInDate: new Date('2023-01-15'),
        leaseEndDate: new Date('2024-01-15'),
        dependents: 2,
        emergencyContact: {
          name: 'Jane Doe',
          phone: '555-1234'
        },
        status: 'Active'
      },
      {
        userId: users[3]._id,
        apartmentId: apartments[1]._id,
        moveInDate: new Date('2022-06-01'),
        leaseEndDate: new Date('2025-06-01'),
        dependents: 0,
        emergencyContact: {
          name: 'John Smith',
          phone: '555-5678'
        },
        status: 'Active'
      }
    ]);

    console.log('Created residents:', residents.length);

    // Create Maintenance Requests
    const maintenanceRequests = await MaintenanceRequest.create([
      {
        residentId: residents[0]._id,
        apartmentId: apartments[0]._id,
        title: 'Leaky faucet in kitchen',
        description: 'The kitchen faucet is dripping water constantly',
        priority: 'Medium',
        category: 'Plumbing',
        status: 'Open'
      },
      {
        residentId: residents[1]._id,
        apartmentId: apartments[1]._id,
        title: 'AC not cooling properly',
        description: 'Air conditioner is not providing cold air',
        priority: 'High',
        category: 'HVAC',
        status: 'In Progress',
        assignedTo: users[1]._id
      }
    ]);

    console.log('Created maintenance requests:', maintenanceRequests.length);

    // Create Payments
    const payments = await Payment.create([
      {
        residentId: residents[0]._id,
        apartmentId: apartments[0]._id,
        amount: 1200,
        type: 'Rent',
        month: 'April 2026',
        status: 'Pending',
        dueDate: new Date('2026-04-05')
      },
      {
        residentId: residents[0]._id,
        apartmentId: apartments[0]._id,
        amount: 1200,
        type: 'Rent',
        month: 'March 2026',
        status: 'Paid',
        paidDate: new Date('2026-03-01')
      },
      {
        residentId: residents[1]._id,
        apartmentId: apartments[1]._id,
        amount: 1600,
        type: 'Rent',
        month: 'April 2026',
        status: 'Paid',
        paidDate: new Date('2026-04-01')
      }
    ]);

    console.log('Created payments:', payments.length);

    // Create Notices
    const notices = await Notice.create([
      {
        title: 'Scheduled Maintenance Notice',
        content: 'There will be scheduled plumbing maintenance in Building A on April 10, 2026 from 9 AM to 5 PM.',
        author: users[1]._id,
        recipients: 'All',
        priority: 'High',
        expiryDate: new Date('2026-04-10')
      },
      {
        title: 'Water Bill Increase',
        content: 'Please be aware that water rates have increased by 5% effective April 1, 2026.',
        author: users[0]._id,
        recipients: 'All',
        priority: 'Medium'
      }
    ]);

    console.log('Created notices:', notices.length);

    console.log('\n✅ Database seeding completed successfully!');
    console.log('Test Credentials:');
    console.log('Admin: vankanamratha06@gmail.com / admin123');
    console.log('Manager: iswarya0811@gmail.com / manager123');
    console.log('Resident 1: resident1@example.com / res123');
    console.log('Resident 2: resident2@example.com / res123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
