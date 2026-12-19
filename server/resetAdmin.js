require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

async function resetAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const admin = await User.findOne({
      email: 'admin@alsyed.com'
    });

    if (!admin) {
      console.log('Admin not found');
      process.exit();
    }

    admin.password = await bcrypt.hash('Admin@1234', 10);
    admin.role = 'admin';

    await admin.save();

    console.log('Admin password reset successfully');
    process.exit();

  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
}

resetAdmin();