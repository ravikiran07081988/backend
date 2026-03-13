const cors = require('cors')
const express = require('express')
const morgan = require('morgan')
const env = require('./config/env')
const { errorHandler, notFound } = require('./middleware/errorMiddleware')
const authRoutes = require('./routes/authRoutes')
const orderRoutes = require('./routes/orderRoutes')
const productRoutes = require('./routes/productRoutes')

const app = express()

app.use(
  cors({
    origin: env.clientUrl,
  }),
)
app.use(express.json())
app.use(morgan('dev'))

app.get('/api/health', (req, res) => {
  res.json({ message: 'API is running' })
})

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)

app.use(notFound)
app.use(errorHandler)

module.exports = app
