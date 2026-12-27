const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const generateToken = (id) => {
  console.log('Signing token for ID type:', typeof id, id instanceof mongoose.Types.ObjectId ? 'ObjectId' : 'not ObjectId');
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

async function test() {
  try {
    const fakeId = new mongoose.Types.ObjectId();
    console.log('Test 1: Passing ObjectId object');
    const token1 = generateToken(fakeId);
    console.log('✅ Token 1 generated');

    console.log('Test 2: Passing ObjectId string');
    const token2 = generateToken(fakeId.toString());
    console.log('✅ Token 2 generated');

  } catch (err) {
    console.error('❌ JWT Sign failed:', err.message);
  }
}

test();
