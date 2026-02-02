# E-Commerce Learning Project

A full-stack e-commerce application built with **Angular 20** and **.NET 8** for learning purposes.

## 🎯 Project Overview

This is an educational project demonstrating modern web development practices with:
- **Frontend:** Angular 20 (Standalone Components, Signals, SSR)
- **Backend:** .NET 8 (Clean Architecture, EF Core, Identity)
- **Database:** SQL Server
- **Authentication:** JWT with refresh tokens
- **Payment:** Stripe integration
- **State Management:** NgRx Signal Store
- **Containerization:** Docker

## 🛠️ Technology Stack

### Frontend
- Angular 20 (Standalone Components)
- TypeScript 5+
- RxJS & Signals
- NgRx Signal Store
- Angular Material
- SCSS
- Stripe.js

### Backend
- .NET 8
- ASP.NET Core Web API
- Entity Framework Core 8
- ASP.NET Core Identity
- JWT Authentication
- SQL Server
- Clean Architecture

### DevOps
- Docker & Docker Compose
- Nginx

## 🚀 Getting Started

### Prerequisites
- Docker Desktop installed
- Git

### Quick Start

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd ECommerce
   ```

2. **Start all services:**
   ```bash
   docker-compose up --build
   ```

3. **Access the application:**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:7001/swagger
   - Database: localhost:1433

### Default Credentials

**Admin User:**
- Email: `admin@ecommerce.com`
- Password: `Admin@123!`

**Database:**
- Server: `localhost,1433`
- User: `sa`
- Password: `YourStrong@Passw0rd`

## 📂 Project Structure

```
ECommerce/
├── src/
│   ├── frontend/           # Angular 20 application
│   │   ├── app/
│   │   │   ├── core/      # Singleton services, guards, interceptors
│   │   │   ├── shared/    # Reusable components
│   │   │   ├── features/  # Feature modules (lazy loaded)
│   │   │   └── store/     # NgRx Signal Store
│   │   └── ...
│   │
│   └── backend/            # .NET 8 Clean Architecture
│       ├── ECommerce.API/          # Web API (entry point)
│       ├── ECommerce.Application/   # Business logic & DTOs
│       ├── ECommerce.Domain/        # Entities & interfaces
│       └── ECommerce.Infrastructure/ # Data access & services
│
├── docker-compose.yml      # Docker orchestration
└── README.md              # This file
```

## 🎓 Learning Objectives

### Angular 20 Concepts
- ✅ Standalone Components (no NgModules)
- ✅ Signals & Computed Signals
- ✅ New Control Flow (@if, @for, @defer)
- ✅ NgRx Signal Store
- ✅ HTTP Interceptors
- ✅ Route Guards
- ✅ Reactive Forms

### .NET 8 Concepts
- ✅ Clean Architecture
- ✅ Entity Framework Core
- ✅ Repository Pattern
- ✅ JWT Authentication
- ✅ ASP.NET Core Identity
- ✅ Dependency Injection
- ✅ Middleware Pipeline

## 🐳 Docker Commands

```bash
# Start all containers
docker-compose up --build

# Stop all containers
docker-compose down

# View logs
docker-compose logs -f

# Restart specific service
docker-compose restart backend

# Access container shell
docker exec -it ecommerce-backend /bin/bash
```

## 📚 Features

- [x] User Authentication (Register/Login/Logout)
- [x] JWT with Refresh Tokens
- [x] Product Catalog with Categories
- [ ] Shopping Cart (Signal Store)
- [ ] Checkout Process
- [ ] Stripe Payment Integration
- [ ] Order Management
- [ ] Order History
- [ ] Admin Dashboard
- [ ] Product Management (Admin)
- [ ] Order Management (Admin)

## 🔧 Development

### Backend Development

```bash
# Add migration
docker exec -it ecommerce-backend dotnet ef migrations add MigrationName --project ECommerce.Infrastructure

# Update database
docker exec -it ecommerce-backend dotnet ef database update

# Build
cd src/backend
dotnet build
```

### Frontend Development

```bash
# Install dependencies
cd src/frontend
docker run --rm -v ${PWD}:/app -w /app node:22-alpine npm install

# Run tests
docker run --rm -v ${PWD}:/app -w /app node:22-alpine npm test
```

## 🧪 Testing

```bash
# Backend tests
cd src/backend
dotnet test

# Frontend tests
cd src/frontend
npm test
```

## 📦 Database Migrations

Migrations are automatically applied on application startup via `DbInitializer`.

**Seed Data includes:**
- Admin user
- Customer role
- Sample categories (Electronics, Clothing, etc.)
- Sample products (iPhone, MacBook, etc.)

## 🔐 Security Features

- Password hashing (Identity)
- JWT tokens with expiration
- Refresh token rotation
- CORS configuration
- Input validation
- SQL injection prevention (EF Core)
- XSS protection (Angular sanitization)

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/revoke` - Logout
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - List products
- `GET /api/products/{id}` - Get product details
- `GET /api/categories` - List categories

## 🤝 Contributing

This is a learning project. Feel free to:
- Fork the repository
- Create a feature branch
- Make your changes
- Submit a pull request

## 📄 License

This project is for educational purposes only.

## 🙏 Acknowledgments

- Built following SRS document specifications
- Implements Clean Architecture principles
- Uses modern Angular and .NET best practices

---

**Happy Learning! 🚀**




