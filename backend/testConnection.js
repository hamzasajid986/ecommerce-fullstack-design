const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const uri = process.env.MONGODB_URI || `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@${process.env.DB_CLUSTER}/${process.env.DB_NAME}?retryWrites=true&w=majority`;

console.log('🔌 Testing MongoDB connection...');

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000, bufferCommands: false })
  .then((conn) => {
    console.log('✅ SUCCESS! Connected to:', conn.connection.host);
    console.log('📦 Database:', conn.connection.name);
    process.exit(0);
  })
  .catch((err) => {
    console.log('❌ FAILED:', err.message);
    console.log('');
    console.log('Fix: Go to https://cloud.mongodb.com → Network Access → Add IP → Allow Access from Anywhere');
    process.exit(1);
  });
