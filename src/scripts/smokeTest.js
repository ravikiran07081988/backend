const env = require('../config/env')
const { demoUser } = require('../utils/seedData')

const baseUrl = process.env.SMOKE_API_URL || `http://localhost:${env.port}/api`

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(`${path} failed: ${data.message || response.statusText}`)
  }

  return data
}

async function run() {
  const uniqueEmail = `smoke-${Date.now()}@example.com`
  const registerPayload = {
    name: 'Smoke Test User',
    email: uniqueEmail,
    password: 'SmokePass123!',
    phone: '+1 (555) 010-0000',
  }

  console.log(`Using API: ${baseUrl}`)
  console.log(`Registering temporary user: ${uniqueEmail}`)

  const registeredUser = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(registerPayload),
  })

  console.log(`Registered user id: ${registeredUser.user._id}`)
  console.log(`Logging in demo user: ${demoUser.email}`)

  const loginResult = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: demoUser.email,
      password: demoUser.password,
    }),
  })

  const token = loginResult.token

  const profile = await request('/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  console.log(`Authenticated as: ${profile.email}`)

  const products = await request('/products')

  if (!products.length) {
    throw new Error('No products returned from /products')
  }

  const selectedProduct = products[0]
  console.log(`Creating order with: ${selectedProduct.name}`)

  const createdOrder = await request('/orders', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      items: [
        {
          productId: selectedProduct._id,
          color: selectedProduct.colors?.[0] || '',
          size: selectedProduct.sizes?.[0] || '',
          quantity: 1,
        },
      ],
      paymentMethod: 'card',
      shippingAddress: {
        street: profile.address || '742 Market Street, Apt 12',
        city: profile.city || 'San Francisco',
        postalCode: profile.postalCode || '94103',
      },
    }),
  })

  const orders = await request('/orders', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  console.log(`Created order: ${createdOrder._id}`)
  console.log(`Current order count for demo user: ${orders.length}`)
  console.log('Smoke test passed')
}

run().catch((error) => {
  console.error('Smoke test failed')
  console.error(error.message)
  process.exit(1)
})
