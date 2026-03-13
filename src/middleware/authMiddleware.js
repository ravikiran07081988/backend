const jwt = require('jsonwebtoken')
const env = require('../config/env')
const User = require('../models/User')

async function protect(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Not authorized, token missing' })
    return
  }

  try {
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, env.jwtSecret)
    const user = await User.findById(decoded.userId).select('-password')

    if (!user) {
      res.status(401).json({ message: 'Not authorized, user not found' })
      return
    }

    req.user = user
    next()
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token invalid' })
  }
}

module.exports = { protect }
