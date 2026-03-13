# Backend API

Node.js, Express, MongoDB, and JWT authentication starter for the apparel storefront.

## Setup

1. Copy `.env.example` to `.env`
2. Update `MONGODB_URI` and `JWT_SECRET`
3. Install dependencies with `npm install`
4. Start in dev mode with `npm run dev`

## Scripts

- `npm run dev` starts the API with nodemon
- `npm start` starts the API normally
- `npm run check` runs a Node syntax check on the entry file
- `npm run seed` upserts demo products and a reusable demo user
- `npm run smoke` runs a quick API flow for signup, login, profile fetch, and order creation

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/:id`
- `GET /api/orders`
- `POST /api/orders`

## Demo User

- Email: `demo@northstaratelier.com`
- Password: `DemoPass123!`
