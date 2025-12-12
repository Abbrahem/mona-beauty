# MONA-BEAUTY E-Commerce Website

A full-stack beauty products e-commerce website built with React, Tailwind CSS, Node.js, Express, and MongoDB.

## Features

### Frontend
- Beautiful responsive design with pink and gold theme
- Animated navbar that changes color on scroll
- Hero section with animated button
- Product categories with show more/less functionality
- Product listing with search and filter
- Product detail page with image gallery
- Shopping cart with quantity management
- Checkout page with order form
- Quick view modal for products
- Category-specific pages

### Admin Panel
- Secure admin login (accessible via `/admin-login-mona`)
- Add new products with image upload and compression
- Manage products (edit, delete, toggle sold out status)
- View and manage orders
- Filter products by category and availability status

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
ADMIN_EMAIL=admin@monabeauty.com
ADMIN_PASSWORD=your_admin_password
PORT=5000
```

### 3. Create Admin User
Run this script once to create an admin user:
```bash
node server/createAdmin.js
```

### 4. Create Uploads Folder
```bash
mkdir uploads
```

### 5. Run Development Server
For local development with both frontend and backend:
```bash
npm run dev
```

Or run separately:
- Frontend: `npm run dev:client`
- Backend: `npm run dev:server`

### 6. Build for Production
```bash
npm run build
```

## Deployment to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard

## Project Structure

```
mona-beauty/
├── src/                    # Frontend React app
│   ├── components/         # Reusable components
│   ├── context/           # React context (Cart)
│   ├── pages/             # Page components
│   │   ├── admin/         # Admin pages
│   │   └── ...            # Public pages
│   ├── App.js
│   └── index.js
├── server/                # Backend (for local development)
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   └── server.js          # Express server
├── api/                   # Serverless functions (for Vercel)
│   └── server.js          # Serverless entry point
├── public/                # Static files
├── uploads/               # Product images
└── vercel.json           # Vercel configuration
```

## Admin Access

- URL: `/admin-login-mona`
- Use the email and password from your `.env` file

## Technologies Used

- **Frontend**: React, Tailwind CSS, React Router, Axios, SweetAlert2
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Image Processing**: Sharp, Multer
- **Authentication**: JWT, bcryptjs
- **Deployment**: Vercel

## Features Details

### Product Management
- Upload multiple images (first image is the main product image)
- Images are automatically compressed to 800x800px
- Products can be marked as "Sold Out"
- Products organized by 10 categories

### Shopping Experience
- Search products by name
- Filter by category
- Quick view modal for fast shopping
- Persistent cart using localStorage
- Shipping cost: 120 EGP

### Order Management
- Orders include customer details and product information
- Admin can change order status
- Admin can delete orders
- Orders show date, time, and total amount

## Categories

1. Protein
2. Keratin
3. Shampoo
4. Conditioner
5. Hair Cream
6. Serum
7. Oils
8. Ampoules
9. Anti Hair Loss
10. Anti Dandruff

## Contact Information

- **Address:** المحلة الكبرى - ميدان الشون - عمارة الليثي - الدور الرابع - بيوتي إليجانت
- **WhatsApp:** +20 127 282 8240
- **Facebook:** https://www.facebook.com/share/17JTZmw7cp/

## Deployment Guide

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## Support

For any issues or questions, contact us on WhatsApp: +20 127 282 8240
