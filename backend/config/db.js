const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Use full URI if provided, otherwise construct from parts
    const uri = process.env.MONGODB_URI || `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@${process.env.DB_CLUSTER}/${process.env.DB_NAME}?retryWrites=true&w=majority`;
    
    const conn = await mongoose.connect(uri, {
      bufferCommands: false,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ DB Connection Error: ${error.message}`);
    console.log('⚠️ Running in offline mode without database...');
    // Don't exit process, allow server to run
  }
};

module.exports = connectDB;
