const mongoose = require('mongoose')
const env = require('./env')

async function connectDb() {
  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 5000,
  })
  console.log('MongoDB connected')
}

module.exports = connectDb
