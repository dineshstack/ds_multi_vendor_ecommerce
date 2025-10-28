# Dinesh Stack - Modern Laravel Multi vendor e-commerce website

A comprehensive Laravel-based multi-vendor e-commerce solution with advanced features for vendors, customers, and administrators.

## 🌟 Features

### 🏗️ Core System
- **Multi-vendor Marketplacen** - Complete vendor management system
- **Role-Based Access Control** - Secure permission management
- **User Management** - Customer and vendor profiles
- **Product Catalog** - Advanced product management with variants

### 🛒 E-Commerce Features
- **Shopping Cart** - Persistent cart with items management
- **Order Management** - Complete order processing workflow
- **Payment Integration** - Multiple payment methods support
- **Inventory Management** - Stock tracking and management

### 📦 Order & Fulfillment
- **Order Status Tracking** - Real-time order status updates
- **Shipment Management** - Shipping status and tracking
- **Return & Refund** - Complete returns management system
- **Payment Processing** - Secure payment handling

### 🎯 Marketing & Sales
- **Email Campaigns** - Targeted marketing campaigns
- **Promotions & Coupons** - Discount and promotion engine
- **Product Reviews** - Customer review system
- **Wishlist** - Save products for later

### 🏪 Vendor Features
- **Vendor Dashboard** - Complete vendor management interface
- **Vendor Payments** - Commission and payout management
- **Vendor Reviews** - Vendor rating and feedback system
- **Vendor Settings** - Customizable vendor configurations

## 🚀 Upcoming Features
### 💰 Wallet Management (Coming Soon)
- User wallet system
- Wallet transactions
- Balance management
- Payment history

### 🎁 Gift Card System (Coming Soon)
- Gift card creation and management
- Gift card redemption
- Balance tracking
- Expiry management

### 💳 Telr Payment Gateway (Coming Soon)
- Telr payment integration
- Secure transaction processing
- Multiple currency support
- Payment status tracking

## 🛠️ Modern Tech Stack

### Backend
- **Laravel 12** - Latest PHP framework
- **Laravel Sanctum** - API authentication
- **PHP 8.3+** - Modern PHP features
- **MySQL 8.0+** - Database

### Frontend
- **React 19** - Modern React with hooks
- **Inertia.js** - Server-side routing for SPAs
- **Tailwind CSS v4** - Utility-first CSS framework
- **TypeScript v5** - Optional type safety
- **Headless UI** - Unstyled, accessible UI components

### Development & Deployment
- **Vite** - Next-generation frontend tooling
- **Laravel Sail** - Docker development environment
- **VPS with Nginx** - Production deployment

## 📋 Prerequisites

- PHP 8.3 or higher
- Composer 2.6+
- Node.js 18+ & NPM 9+
- MySQL 8.0+

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/dineshstack/dineshstack.com.git
cd dineshstack.com
```
### 2. Install Backend Dependencies
```bash
composer install
```
### 3. Install Frontend Dependencies
```bash
npm install
```
### 4. Environment Setup
```bash
cp .env.example .env
php artisan key:generate
```
### 5. Configure Database
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_blog
DB_USERNAME=your_username
DB_PASSWORD=your_password
```
### 6. Run Migrations & Seeders
```bash
php artisan migrate
php artisan db:seed
```
### 7. Build Frontend Assets
```bash
npm run build
```
### 8. Start Development Servers
```bash
# Terminal 1 - Backend
php artisan serve

# Terminal 2 - Frontend (optional for hot reloading)
npm run dev
```

Visit `http://localhost:8000` to see the application.

## 🚀 Deployment
### Production Build
```bash
# Optimize Laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Build frontend assets
npm run build

# Run migrations
php artisan migrate --force
```
### VPS Deployment Script
```bash
#!/bin/bash
echo "🚀 Deploying Multi vendor e-commerce..."

# Pull latest changes
git pull origin main

# Install backend dependencies
composer install --no-dev --optimize-autoloader

# Install frontend dependencies
npm ci

# Build frontend assets
npm run build

# Run migrations
php artisan migrate --force

# Clear caches
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache

echo "✅ Deployment complete!"
```
## 📚 Learning Resources
- [Laravel 12 Documentation](https://laravel.com/docs/12.x)
- [Inertia.js Documentation](https://inertiajs.com)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)
- [Dineshstack Blog](https://dineshstack.com)

## 👨‍💻 Author
### Dinesh Wijethunga
- Blog: [dineshstack.com](https://dineshstack.com)
- Github: [@dineshstack](https://github.com/dineshstack)
- LinkedIn: [Dinesh Wijethunga](https://linkedin.com/in/dinesh-wijethunga)
- YouTube: [@dineshstack](https://youtube.com/@dineshstack)
- Twitter: [@dineshstack](https://x.com/dineshstacks)

## <img src="https://storage.ko-fi.com/cdn/logomarkLogo.png" height="19" /> Support Free Education Content
[Buy me a coffee](https://ko-fi.com/dineshstack)


<div align="center">
⭐ Star this repository if you find it helpful!
<br>
<img src="https://img.shields.io/badge/Built by-DineshStack-blue.svg"  alt="Built by-DineshStack-blue"/>
<img src="https://img.shields.io/badge/Laravel-12.x-FF2D20?style=flat&logo=laravel&logoColor=white" />
<img src="https://img.shields.io/badge/React-19.x-61DAFB?style=flat&logo=react&logoColor=white" />
<img src="https://img.shields.io/badge/Inertia.js-SPA-9553B9?style=flat" />
<img src="https://img.shields.io/badge/Tailwindcss-4.x-61DAFB?style=flat&logo=tailwindcss&logoColor=white" />

</div>
