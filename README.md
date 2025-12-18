# Hinsab E-Commerce Platform

Production-ready e-commerce platform with backend API, admin dashboard, and Stripe payment integration.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (LTS)
- Docker & Docker Compose
- Stripe account (test mode for development)

### Run Everything with Docker

```bash
# Clone the repository
git clone <your-repo-url>
cd hinsab

# Start all services (PostgreSQL + Backend + Admin Dashboard)
docker-compose up
```

**Services will be available at:**
- 🌐 Frontend (existing): http://localhost:5173
- 🔧 Backend API: http://localhost:4000
- 👨‍💼 Admin Dashboard: http://localhost:3000
- 🗄️ PostgreSQL: localhost:5432

**Default Admin Credentials:**
- Email: `admin@hinsab.com`
- Password: `admin123`

## 📁 Project Structure

```
hinsab/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth, validation, etc.
│   │   ├── validators/     # Zod schemas
│   │   ├── config/         # DB, Stripe, JWT config
│   │   └── tests/          # Jest tests
│   ├── prisma/             # Database schema & migrations
│   ├── Dockerfile
│   └── README.md
│
├── admin-dashboard/         # React admin interface
│   ├── src/
│   │   ├── api/            # API client layer
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── utils/          # Utilities
│   ├── Dockerfile
│   └── README.md
│
├── src/                     # Existing frontend (React)
│   ├── components/
│   ├── pages/
│   └── data/
│
├── docker-compose.yml       # Multi-service orchestration
└── README.md               # This file
```

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js 20 (LTS)
- **Framework:** Express.js
- **Database:** PostgreSQL 15
- **ORM:** Prisma
- **Authentication:** JWT (jsonwebtoken)
- **Payments:** Stripe PaymentIntents
- **Validation:** Zod
- **Testing:** Jest + Supertest
- **Security:** Helmet, CORS, Rate Limiting

### Admin Dashboard
- **Framework:** React 18
- **Build Tool:** Vite 5
- **Styling:** TailwindCSS 3
- **Routing:** React Router 6
- **HTTP Client:** Axios
- **State Management:** React Context API

### Frontend (Existing)
- **Framework:** React 18
- **Build Tool:** Vite 5
- **Routing:** React Router 6

## 📚 Documentation

- **Backend API:** [backend/README.md](backend/README.md)
  - API endpoints with examples
  - Database schema
  - Deployment guides
  - Security checklist

- **Admin Dashboard:** [admin-dashboard/README.md](admin-dashboard/README.md)
  - Features overview
  - Development setup
  - Deployment options

## 🔑 Key Features

### Backend API
✅ RESTful API with comprehensive endpoints  
✅ JWT-based admin authentication  
✅ Stripe PaymentIntents integration  
✅ Secure webhook handling with signature verification  
✅ Server-side price calculation (prevents client tampering)  
✅ Idempotency support for payment operations  
✅ Input validation on all endpoints  
✅ Rate limiting and security headers  
✅ Comprehensive error handling  
✅ Payment event logging  

### Admin Dashboard
✅ Secure admin login  
✅ Product management (CRUD)  
✅ Image URL support for products  
✅ Order management with real-time updates (10s polling)  
✅ Order fulfillment workflow  
✅ Stripe transaction tracking  
✅ Payment event history  
✅ Responsive design  

## 🗄️ Database Schema

### Product
- Product information with pricing in cents
- Stock tracking
- Image URL support

### Order
- Complete order details with line items
- Status tracking (PENDING → PAID → FULFILLED)
- Stripe payment IDs
- Tax and shipping calculations

### AdminUser
- Secure password hashing with bcrypt
- Role-based access

### PaymentLog
- Stripe webhook event tracking
- Full event payload storage

## 🔐 Security Features

- ✅ Environment variables for secrets
- ✅ JWT tokens with expiration
- ✅ Bcrypt password hashing
- ✅ Stripe webhook signature verification
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Helmet.js security headers
- ✅ Input validation with Zod
- ✅ SQL injection prevention (Prisma ORM)

## 🧪 Testing

```bash
cd backend
npm test                 # Run all tests
npm run test:coverage    # With coverage report
```

Tests include:
- Authentication endpoints
- Product CRUD operations
- Checkout flow
- Webhook signature verification
- Payment processing

## 🚢 Deployment

### Backend Options
- **Heroku:** PostgreSQL addon + automatic deployments
- **Render:** Web service with PostgreSQL database
- **DigitalOcean:** App Platform with managed database

### Admin Dashboard Options
- **Vercel:** Instant deployment with CLI
- **Netlify:** Static site hosting
- **Docker:** Self-hosted with nginx

See individual README files for detailed deployment instructions.

## 📝 Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=securepassword
NODE_ENV=development
PORT=4000
```

### Admin Dashboard (.env)
```env
VITE_API_URL=http://localhost:4000
```

## 🔄 Development Workflow

1. **Start Services:**
   ```bash
   docker-compose up
   ```

2. **Access Admin Dashboard:**
   - Navigate to http://localhost:3000
   - Login with admin credentials
   - Manage products and orders

3. **Test Payments:**
   - Use Stripe test card: `4242 4242 4242 4242`
   - Any future expiry date
   - Any 3-digit CVC

4. **Monitor Webhooks:**
   - Use Stripe CLI for local webhook testing
   - Check payment logs in admin dashboard

## 📖 API Examples

### Create Product
```bash
curl -X POST http://localhost:4000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium Hijab",
    "description": "Beautiful silk hijab",
    "priceCents": 3999,
    "stock": 50,
    "imageUrl": "https://example.com/image.jpg"
  }'
```

### Create Payment Intent
```bash
curl -X POST http://localhost:4000/api/checkout/create-payment-intent \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"productId": "uuid", "quantity": 2}],
    "customerEmail": "customer@example.com"
  }'
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## 📄 License

MIT

## 🆘 Support

For issues or questions:
1. Check the documentation in `backend/README.md` and `admin-dashboard/README.md`
2. Review the implementation plan
3. Check test files for usage examples

## 🎯 Next Steps

- [ ] Integrate frontend with backend API
- [ ] Add customer checkout flow
- [ ] Implement email notifications
- [ ] Add S3 image upload
- [ ] WebSocket for real-time updates
- [ ] Admin role management
- [ ] Password reset flow
