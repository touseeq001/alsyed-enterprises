require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI);

  const user = await User.findOne({
    email: "admin@alsyed.com"
  });

  const result = await bcrypt.compare(
    "Admin@1234",
    user.password
  );

  console.log("Password Match:", result);

  process.exit();
}

test();