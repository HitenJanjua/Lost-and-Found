const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

const MONGODB_URI = process.env.MONGODB_URI;

async function createAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('Admin user already exists:');
      console.log(`Username: ${existingAdmin.username}`);
      console.log(`Name: ${existingAdmin.name}`);
      return;
    }

    // Get admin credentials from command line arguments or use defaults
    const args = process.argv.slice(2);
    const username = args[0] || 'admin';
    const password = args[1] || 'admin123';
    const name = args[2] || 'Administrator';
    const email = args[3] || 'admin@college.edu';

    // Create admin user
    const admin = new User({
      username,
      password,
      name,
      email,
      role: 'admin'
    });

    await admin.save();
    console.log('\n✓ Admin user created successfully!');
    console.log('\nAdmin Credentials:');
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log('\n⚠️  Please change the default password after first login!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error.message);
    process.exit(1);
  }
}

createAdmin();

