# ALSYED ENTERPRISES

A modern Next.js frontend connected to a production-ready Express and MongoDB backend for ALSYED Enterprises.

## Features

- Responsive marketing site with the existing UI preserved
- Contact form connected to the backend API
- Shop, categories, profile, and admin-ready API endpoints
- Secure authentication, product management, category management, orders, reviews, and contact handling

## Quick Start

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

## Environment

Create a root `.env` file with:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Create a `server/.env` file with your MongoDB Atlas and Cloudinary credentials.

## API Overview

- Auth: `/api/auth`
- Products: `/api/products`
- Categories: `/api/categories`
- Orders: `/api/orders`
- Contact: `/api/contact`
- Reviews: `/api/reviews`

## Tech Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS
- Express.js + MongoDB + Mongoose
- JWT, bcrypt, Cloudinary, multer, helmet, rate limiting
