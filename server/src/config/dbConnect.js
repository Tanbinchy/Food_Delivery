const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("DB CONNECTED SUCCESSFULLY...");
  } catch (error) {
    console.error("DB CONNECTION FAILED", error);
  }
};

module.exports = connectDB;
