const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  
  const existing = await User.findOne({ email: 'admin@gmail.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }

  const hashed = await bcrypt.hash('admin@123', 10);
  await User.create({
    name: 'Admin',
    email: 'admin@gmail.com',
    password: hashed,
    role: 'admin'
  });

  console.log('Admin user seeded: admin@gmail.com / admin@123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
