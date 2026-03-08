const mongoose = require('mongoose');

async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Database connected');
  } catch (error) {
    console.log('Database connection error:', error.message);
    process.exit(1);
  }
}

module.exports = connectDb;