const connectDb = require('../config/db')
const Product = require('../models/Product')
const User = require('../models/User')
const { demoUser, products } = require('../utils/seedData')

async function seedProducts() {
  await Promise.all(
    products.map((product) =>
      Product.findOneAndUpdate({ slug: product.slug }, product, {
        new: true,
        runValidators: true,
        upsert: true,
      }),
    ),
  )
}

async function seedDemoUser() {
  let user = await User.findOne({ email: demoUser.email })

  if (!user) {
    user = new User(demoUser)
  } else {
    user.name = demoUser.name
    user.phone = demoUser.phone
    user.location = demoUser.location
    user.membership = demoUser.membership
    user.address = demoUser.address
    user.city = demoUser.city
    user.postalCode = demoUser.postalCode
    user.password = demoUser.password
  }

  await user.save()
}

async function run() {
  try {
    await connectDb()
    await seedProducts()
    await seedDemoUser()

    console.log('Seed completed')
    console.log(`Demo login: ${demoUser.email} / ${demoUser.password}`)
    process.exit(0)
  } catch (error) {
    console.error('Seed failed', error)
    process.exit(1)
  }
}

run()
