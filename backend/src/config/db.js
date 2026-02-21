const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/segmentTreeDB');
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Database connection failed");
  }
};

module.exports = connectDB;