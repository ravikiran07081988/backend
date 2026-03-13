const Product = require('../models/Product')
const { products: seedProducts } = require('../utils/seedData')

async function getProducts(req, res) {
  let products = await Product.find().sort({ createdAt: -1 })

  if (!products.length) {
    products = await Product.insertMany(seedProducts)
  }

  res.json(products)
}

async function getProductById(req, res) {
  const product = await Product.findById(req.params.id)

  if (!product) {
    res.status(404).json({ message: 'Product not found' })
    return
  }

  res.json(product)
}

module.exports = {
  getProductById,
  getProducts,
}
