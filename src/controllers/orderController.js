const Order = require('../models/Order')
const Product = require('../models/Product')

async function createOrder(req, res) {
  const { items, paymentMethod, shippingAddress } = req.body

  if (!items || !items.length) {
    res.status(400).json({ message: 'Order items are required' })
    return
  }

  if (!shippingAddress?.street || !shippingAddress?.city || !shippingAddress?.postalCode) {
    res.status(400).json({ message: 'Shipping address is incomplete' })
    return
  }

  const orderItems = []
  let subtotal = 0

  for (const item of items) {
    const product = await Product.findById(item.productId)

    if (!product) {
      res.status(404).json({ message: `Product not found: ${item.productId}` })
      return
    }

    const quantity = Number(item.quantity) || 1
    subtotal += product.price * quantity

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      color: item.color || product.colors[0] || '',
      size: item.size || product.sizes[0] || '',
      quantity,
    })
  }

  const shippingFee = subtotal > 0 ? 18 : 0
  const tax = Math.round(subtotal * 0.08)
  const total = subtotal + shippingFee + tax

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    paymentMethod: paymentMethod || 'card',
    shippingAddress,
    shippingFee,
    subtotal,
    tax,
    total,
    status: 'Confirmed',
  })

  res.status(201).json(order)
}

async function getMyOrders(req, res) {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate('items.product', 'name image')

  res.json(orders)
}

module.exports = {
  createOrder,
  getMyOrders,
}
