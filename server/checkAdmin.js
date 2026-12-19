require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function checkAdmin() {
  await mongoose.connect(process.env.MONGODB_URI);

  const admin = await User.findOne({
    email: 'admin@alsyed.com'
  });

  console.log(admin);

  process.exit();
}

checkAdmin();