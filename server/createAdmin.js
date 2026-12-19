require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const existingAdmin = await User.findOne({
      email: 'admin@alsyed.com'
    });

    if (existingAdmin) {
      console.log('Admin already exists');
      process.exit();
    }

    const hashedPassword = await bcrypt.hash('Admin@1234', 10);

    await User.create({
      name: 'ALSYED Admin',
      email: 'admin@alsyed.com',
      password: hashedPassword,
      role: 'admin'
    });

    console.log('Admin created successfully');
    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

createAdmin();