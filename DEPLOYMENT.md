# Production Deployment Guide — NEXTGEM-TECHNOLOGY

This guide provides instructions for deploying and hosting the **NEXTGEM-TECHNOLOGY** platform in production for 24/7 reliability.

---

## 🏗 Recommended Production Architecture

| Layer | Recommended Hosting Providers | Description |
| :--- | :--- | :--- |
| **Frontend SPA** | Vercel, Netlify, Cloudflare Pages, AWS CloudFront + S3 | Static single-page application built with React + Vite |
| **Backend API** | Render, Railway, DigitalOcean App Platform, AWS EC2 / ECS | Node.js Express server running with PM2 or Docker |
| **Database** | MongoDB Atlas (M0 Free / M10+ Dedicated) | Managed MongoDB cluster with automated daily backups |
| **Media / Uploads** | Local persistent volume (Docker) or AWS S3 / Cloudinary | Long-term durable storage for candidate resumes & project graphics |
| **Domain & SSL** | Cloudflare / Let's Encrypt | Free automated TLS/HTTPS encryption with DDoS protection |

---

## ⚙️ Environment Variables Checklist

### 1. Backend Server (`server/.env`)

```ini
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/nextgem?retryWrites=true&w=majority
CLIENT_URL=https://nextgemtechnology.com,https://www.nextgemtechnology.com
JWT_SECRET=use-a-64-character-random-hex-key-here-for-production
JWT_EXPIRES_IN=2h
JWT_2FA_EXPIRES_IN=10m
ADMIN_EMAIL=nextgemtechno@gmail.com
ADMIN_PASSWORD=SetAStrongRandomPassword123!
UPLOAD_MAX_MB=5
```

### 2. Frontend Client (`client/.env`)

```ini
VITE_API_URL=https://api.nextgemtechnology.com/api
```

---

## 📦 Deployment Options

### Option A: Standard VPS Deployment (Ubuntu / Nginx / PM2)

1. **Clone the Repository & Install Dependencies**:
   ```bash
   git clone https://github.com/NextGemTechnology/NEXTGEM-TECHNOLOGY.git
   cd NEXTGEM-TECHNOLOGY
   ```

2. **Setup Backend with PM2**:
   ```bash
   cd server
   npm install --omit=dev
   cp .env.example .env
   # Edit .env with your production credentials
   npm run seed:admin
   pm2 start src/server.js --name "nextgem-api"
   pm2 save
   pm2 startup
   ```

3. **Build Frontend**:
   ```bash
   cd ../client
   npm install
   cp .env.example .env
   # Ensure VITE_API_URL points to https://api.nextgemtechnology.com/api
   npm run build
   ```

4. **Configure Nginx Reverse Proxy & Static Host**:
   ```nginx
   # /etc/nginx/sites-available/nextgem
   server {
       listen 80;
       server_name nextgemtechnology.com www.nextgemtechnology.com;
       root /var/www/NEXTGEM-TECHNOLOGY/client/dist;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       location /assets/ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }

   server {
       listen 80;
       server_name api.nextgemtechnology.com;

       location / {
           proxy_pass http://127.0.0.1:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```

5. **Enable HTTPS with Certbot**:
   ```bash
   sudo certbot --nginx -d nextgemtechnology.com -d www.nextgemtechnology.com -d api.nextgemtechnology.com
   ```

---

### Option B: Cloudflare Pages / Vercel + Render Deployment

1. **Frontend on Vercel / Cloudflare Pages**:
   - Framework preset: `Vite`
   - Root directory: `client`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment Variable: `VITE_API_URL=https://<your-backend-domain>/api`
   - Add single-page application fallback rewrite: `/* -> /index.html`

2. **Backend on Render / Railway**:
   - Environment: `Node`
   - Root directory: `server`
   - Build command: `npm install --omit=dev`
   - Start command: `node src/server.js`
   - Add environment variables (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, etc.)
   - Attach a persistent disk for `/app/uploads` (or use S3).

---

## 🛡 Production Verification Checklist

- [ ] HTTPS enforced on all domains.
- [ ] Database credentials restricted with IP whitelist in MongoDB Atlas.
- [ ] `ADMIN_PASSWORD` changed from defaults.
- [ ] `JWT_SECRET` generated with high entropy (`openssl rand -hex 32`).
- [ ] Admin 2FA enabled and tested with Google Authenticator.
- [ ] Automated MongoDB database backups configured.
- [ ] Inquiries and Careers test submissions verified.
- [ ] Public projects creation, editing, and publishing tested.
