const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

const backendDir = 'c:\\Users\\HARI\\Desktop\\Smart-Hospital-Management-system\\backend';
const envPath = path.join(backendDir, '.env');

dotenv.config({ path: envPath });

console.log('--- Diagnostic Start ---');
console.log('JWT_SECRET present:', !!process.env.JWT_SECRET);
console.log('MONGODB_URI present:', !!process.env.MONGODB_URI);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1);
  }
};

const runTest = async () => {
  await connectDB();
  
  try {
    const User = require(path.join(backendDir, 'models/User'));
    console.log('✅ User model loaded');
    
    // Check if we can reach the DB via the model
    const count = await User.estimatedDocumentCount();
    console.log('✅ User count (approx):', count);
    
  } catch (err) {
    console.error('❌ Model test failed:', err.message);
    console.error(err.stack);
  } finally {
    mongoose.connection.close();
    console.log('--- Diagnostic End ---');
  }
};

runTest();
