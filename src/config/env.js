const dotenv = require('dotenv')

dotenv.config()

module.exports = {
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  jwtSecret: process.env.JWT_SECRET || 'development-secret',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/apparel-store',
  port: Number(process.env.PORT) || 5000,
}
