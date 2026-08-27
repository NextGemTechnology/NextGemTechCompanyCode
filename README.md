# NEXTGEM-TECHNOLOGY — Enterprise MERN Web Platform

A production-ready, security-hardened corporate web platform for **NEXTGEM-TECHNOLOGY**, engineered with React, Node.js Express, MongoDB, 2FA Admin Authentication, and modern modular architecture.

---

## 🌟 Key Features

- **Modern Modular React Frontend**: Clean separation into modular CSS, reusable components, page views, and API services.
- **Enterprise Dark & Light Theme**: Built-in dark theme by default with smooth, persistent light/dark mode toggle via localStorage and CSS variables.
- **Two-Factor Admin Authentication (2FA)**: Zero-trust admin login requiring email/password (bcrypt 12 rounds) + RFC 6238 Time-based One-Time Password (TOTP) compatible with Google Authenticator, Microsoft Authenticator, Apple Keychain, and 1Password.
- **Full Admin Content Management**:
  - Dashboard analytics (Inquiries, Job Applications, Projects, Newsletter Subscribers).
  - Projects CRUD (Add, Edit, Toggle Published/Draft status, Delete with confirmation).
  - Client inquiries management with attachment viewer and deletion.
  - Job applications management with role filter, statement viewer, resume downloader, and deletion.
  - Newsletter subscriber roster.
  - In-app 2FA configuration and reset tools.
- **Public Interactive Forms**:
  - Contact Inquiry with optional specification/document upload.
  - Career Application with role selection and resume upload (.pdf, .doc, .docx).
  - Newsletter subscription with instant email verification.
- **Security Hardened**:
  - Helmet HTTP security headers.
  - Strict CORS whitelist validation.
  - Multi-tier Rate Limiting (Auth brute-force protection, public spam prevention, API throttling).
  - Safe Multer file uploads with dual extension + MIME verification, cryptographic random filenames, and path traversal prevention.
  - Fail-fast environment variable validation.
- **Production & Hosting Ready**:
  - Nginx configuration with SPA routing, Gzip compression, and asset caching.
  - Multi-stage Dockerfiles and Docker Compose orchestration.
  - Automated Node.js test suite for APIs and security services.
  - SEO optimization with OpenGraph, Twitter cards, JSON-LD Schema, sitemap.xml, and robots.txt.

---

## 🏢 Company Profile

- **Organization**: NEXTGEM-TECHNOLOGY
- **Tagline**: *Precious Solutions. Limitless Future.*
- **Founded**: 2026
- **Location**: Indore, Madhya Pradesh, India
- **Work Model**: Remote / Distributed
- **Phone**: +91 6266572529
- **Email**: [nextgemtechno@gmail.com](mailto:nextgemtechno@gmail.com)
- **LinkedIn**: [NEXTGEM LinkedIn](https://www.linkedin.com/company/139843904/)
- **GitHub**: [NEXTGEM GitHub](https://github.com/NextGemTechnology)

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- Node.js >= 20.x
- MongoDB (local instance or MongoDB Atlas cluster)

### 2. Backend Setup
```bash
cd server
cp .env.example .env
# Edit .env and configure MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run seed:admin   # Seeds bootstrap admin and outputs 2FA secret key
npm run test         # Runs automated test suite
npm run dev          # Starts development server on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd client
cp .env.example .env
npm install
npm run build        # Verifies production build
npm run dev          # Starts Vite dev server on http://localhost:5173
```

---

## 🔐 Admin Login & 2FA Setup

1. Navigate to `/admin` in your browser.
2. Enter the administrator credentials configured in `server/.env`.
3. If this is the initial login or 2FA is being configured:
   - Copy the displayed **2FA Secret Key** and add it to **Google Authenticator** or your preferred authenticator app.
   - Enter the generated 6-digit verification code.
4. Access the protected Admin Dashboard.

> **Tip:** You can re-generate or reset the 2FA secret key anytime from the command line:
> ```bash
> npm run seed:admin -- --reset-2fa
> ```

---

## 🐳 Docker Deployment

To launch the complete stack with Docker Compose:

```bash
docker compose up --build -d
```

Services started:
- **MongoDB**: `localhost:27017`
- **Backend API**: `localhost:5000`
- **Frontend Web (Nginx)**: `localhost:8080`

---

## 📁 Project Structure

```
NEXTGEM-TECHNOLOGY/
├── .github/workflows/ci.yml       # Automated CI build & test pipeline
├── docker-compose.yml             # Container orchestration
├── DEPLOYMENT.md                  # Step-by-step production hosting guide
├── SECURITY.md                    # Security policies and hardening guide
├── client/
│   ├── nginx.conf                 # Production Nginx configuration
│   ├── Dockerfile                 # Multi-stage production Dockerfile
│   ├── index.html                 # SEO, OpenGraph & JSON-LD metadata
│   └── src/
│       ├── components/            # Reusable UI components & modals
│       ├── config/                # Site details, catalogs & constants
│       ├── context/               # AuthContext & ThemeContext
│       ├── pages/                 # Home, About, Services, Admin, etc.
│       ├── services/              # API and authentication services
│       ├── styles/                # Modular CSS architecture
│       └── utils/                 # Helpers and formatters
└── server/
    ├── Dockerfile                 # Production backend Dockerfile
    ├── test/                      # Automated test suite (node:test)
    └── src/
        ├── config/                # Database, environment & constants
        ├── controllers/           # Auth, Public & Admin controllers
        ├── middleware/            # Auth, RateLimiter, Upload, Validate, Error
        ├── models/                # Mongoose models (Admin, Project, Contact...)
        ├── routes/                # Route definitions & aggregator
        ├── services/              # TOTP 2FA & JWT token services
        ├── seedAdmin.js           # CLI admin bootstrap script
        ├── app.js                 # Express application setup
        └── server.js              # Server entrypoint & graceful shutdown
```
