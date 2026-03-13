const User = require('../models/User')
const generateToken = require('../utils/generateToken')

async function registerUser(req, res) {
  const { address, city, email, location, name, password, phone, postalCode } = req.body

  if (!name || !email || !password) {
    res.status(400).json({ message: 'Name, email, and password are required' })
    return
  }

  const existingUser = await User.findOne({ email })

  if (existingUser) {
    res.status(400).json({ message: 'User already exists' })
    return
  }

  const user = await User.create({
    address,
    city,
    email,
    location,
    name,
    password,
    phone,
    postalCode,
  })
  const token = generateToken(user._id)

  res.status(201).json({
    message: 'Registration successful',
    token,
    user,
  })
}

async function loginUser(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' })
    return
  }

  const user = await User.findOne({ email })

  if (!user || !(await user.comparePassword(password))) {
    res.status(401).json({ message: 'Invalid email or password' })
    return
  }

  const token = generateToken(user._id)

  res.json({
    message: 'Login successful',
    token,
    user,
  })
}

async function getMe(req, res) {
  res.json(req.user)
}

async function updateMe(req, res) {
  const allowedFields = ['name', 'email', 'phone', 'location', 'address', 'city', 'postalCode']

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      req.user[field] = req.body[field]
    }
  })

  const updatedUser = await req.user.save()
  res.json(updatedUser)
}

module.exports = {
  getMe,
  loginUser,
  registerUser,
  updateMe,
}
