# Project Submission: Aura E-Commerce Platform

**Student Name:** Hamza  
**DHC ID:** DHC-3106  
**Date:** May 16, 2026

---

## 1. Project Overview
Aura is a modern, full-stack e-commerce application designed with a focus on premium aesthetics and seamless user experience. The platform provides a dual-authentication system, allowing regular users to browse and shop with minimal friction while providing admins with a secure dashboard for product management.

---

## 2. Technology Stack

### Frontend
- **React.js**: Core library for building the user interface.
- **Vite**: Modern build tool for fast development and optimized production bundles.
- **Tailwind CSS**: Utility-first CSS framework for custom, premium styling.
- **Lucide-React**: Sleek and consistent icon library.
- **Context API**: Global state management for Authentication and Shopping Cart.

### Backend
- **Node.js**: Server-side JavaScript runtime.
- **Express.js**: Web framework for building the REST API.
- **Mongoose**: Elegant MongoDB object modeling for Node.js.
- **JWT (JSON Web Token)**: Secure, stateless authentication.
- **Bcrypt.js**: Industry-standard password hashing for admin security.

### Database & Hosting
- **MongoDB Atlas**: Cloud-hosted NoSQL database for flexible data storage.
- **Vercel**: Unified platform for hosting the frontend React app and serverless Node.js backend.

---

## 3. Key Features & Implementation

### A. Dual-Login Authentication System
- **User Login**: A streamlined, passwordless experience. Users simply enter their email to log in. If the email is new, an account is automatically created on the fly.
- **Admin Login**: A secure portal requiring both email and password, restricted to authorized administrative accounts.
- **Role-Based Redirection**: Users are redirected to the homepage, while admins are routed directly to the management dashboard.

### B. Product Management (Admin Dashboard)
- Full CRUD (Create, Read, Update, Delete) capabilities for the product catalog.
- Real-time synchronization with MongoDB.

### C. Shopping Experience
- **Product Gallery**: Dynamic fetching of products with search and category filtering.
- **Persistent Cart**: Global cart state allowing users to add/remove items across different pages.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.

---

## 4. Development Process

1.  **Architecture Setup**: Organized the project as a monorepo with separate `frontend` and `backend` directories, facilitating clear separation of concerns.
2.  **Backend Engineering**: Developed Mongoose schemas for Users and Products. Implemented custom controllers to handle the unique logic for passwordless user login versus secure admin login.
3.  **Frontend Crafting**: Created the "Aura" design system using Tailwind CSS, focusing on glassmorphism and modern typography. Built reusable components like the Navbar, Product Cards, and Cart.
4.  **Database Integration**: Configured MongoDB Atlas connection strings and implemented a seeding script to populate the platform with initial product data.
5.  **Production Optimization**: 
    - Replaced hardcoded localhost URLs with relative API paths.
    - Configured a Vite proxy for local development.
    - Created `vercel.json` and a root `package.json` to enable one-click deployment.
6.  **Troubleshooting**: Resolved common serverless issues such as Mongoose buffering errors and Vercel environment variable integration.

---

## 5. Deployment Information
- **GitHub Repository**: `https://github.com/hamzasajid986/ecommerce-fullstack-design`
- **Live Site**: `https://ecommerce-fullstack-design-three-xi.vercel.app`

---

**End of Submission**
