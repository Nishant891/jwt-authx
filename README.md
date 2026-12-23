# jwt-authx : JWT Authentication & Authorization with 2FA  

[Demo on Loom](https://www.loom.com/share/9fd1e498fadf44daa73dcc3c2ef72fde)  

# Description

Complete JWT-based OAuth system with client and server components, featuring OTP verification via Resend and MongoDB as the database. This package provides a robust authentication and authorization framework with built-in Two-Factor Authentication (2FA) support, making it secure, scalable, and easy to integrate into modern applications. 

## Features  
- Secure login and signup with JWT tokens  
- Role-based authorization (e.g., user, admin)  
- Two-Factor Authentication (2FA) via TOTP (Google Authenticator, Authy, etc.)  
- Token refresh and expiration handling  
- Built with scalability and security best practices  


## Installation

```bash
npm install jwt-authx
```

## Quick Setup

## 1. Copy the client (Next.js) and server (Express)

```bash
cp -r node_modules/jwt-authx/client ./client
cp -r node_modules/jwt-authx/server ./server
```

## 2. Set the environment variables

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Then fill in both files. `node_modules/jwt-authx/.env.example` has example values.

## 3. Run both

In one terminal:

```bash
cd server && npm install && npm run dev
```

In another terminal:

```bash
cd client && npm install && npm run dev
```
