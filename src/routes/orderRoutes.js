const express = require('express')
const { createOrder, getMyOrders } = require('../controllers/orderController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.route('/').get(protect, getMyOrders).post(protect, createOrder)

module.exports = router
