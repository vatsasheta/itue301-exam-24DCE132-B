require('dotenv').config();
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Doctor = require('./models/Doctor');
const User = require('./models/User');

const sampleDoctors = [
  {
    name: 'Dr. Ananya Mehta',
    specialization: 'General Medicine',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: 'Dr. Rohan Patel',
    specialization: 'Cardiology',
    consultationFee: 1200,
    isAvailable: true,
  },
  {
    name: 'Dr. Priya Nair',
    specialization: 'Dermatology',
    consultationFee: 750,
    isAvailable: true,
  },
  {
    name: 'Dr. Vikram Joshi',
    specialization: 'Orthopedics',
    consultationFee: 900,
    isAvailable: false,
  },
];

async function seedDatabase() {
  try {
    await connectDB();

    const existingDoctors = await Doctor.countDocuments();
    if (existingDoctors === 0) {
      await Doctor.insertMany(sampleDoctors);
      console.log(`Seeded ${sampleDoctors.length} doctors (including 1 unavailable).`);
    } else {
      console.log(`Doctors collection already has ${existingDoctors} records.`);
    }

    const doctorEmail = 'doctor@medislot.com';
    const existingDoctorUser = await User.findOne({ email: doctorEmail });
    if (!existingDoctorUser) {
      const hashedPassword = await bcrypt.hash('doctor123', 10);
      await User.create({
        name: 'Dr. Ananya Mehta',
        email: doctorEmail,
        password: hashedPassword,
        phone: '9876543210',
        role: 'doctor',
      });
      console.log('Seeded doctor user account: doctor@medislot.com / doctor123');
    }

    const patientEmail = 'patient@medislot.com';
    const existingPatientUser = await User.findOne({ email: patientEmail });
    if (!existingPatientUser) {
      const hashedPassword = await bcrypt.hash('patient123', 10);
      await User.create({
        name: 'Aarav Shah',
        email: patientEmail,
        password: hashedPassword,
        phone: '9123456789',
        role: 'patient',
      });
      console.log('Seeded patient user account: patient@medislot.com / patient123');
    }
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
