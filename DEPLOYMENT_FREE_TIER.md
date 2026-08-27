# 100% Free-Tier Zero-Cost (₹0 / $0) Production Deployment Guide
## NEXTGEM-TECHNOLOGY Platform

This architecture uses **only verified 100% free-tier services** with **no credit card / billing required**.

---

## 🏗 System Architecture & Free Service Mapping

| Component | Free-Tier Service | Free Limits | Cost |
| :--- | :--- | :--- | :--- |
| **Frontend** | **Firebase Hosting** | 10 GB storage, 360 MB/day bandwidth, custom domain, SSL | **₹0 / $0** |
| **Backend API** | **Render (Web Service)** | 512 MB RAM, 0.1 CPU, auto-SSL, 750 free hours/month | **₹0 / $0** |
| **Database** | **MongoDB Atlas M0** | 512 MB storage, shared RAM, TLS 1.3 encryption, auto-patch | **₹0 / $0** |
| **Media / Uploads** | **Cloudinary (Free)** | 25 GB storage & monthly transformations, global CDN | **₹0 / $0** |
| **Git Repository** | **GitHub (Private)** | Unlimited private repo storage, free CI actions | **₹0 / $0** |

---

## 📋 Step-by-Step Deployment Execution

### Step 1: MongoDB Atlas M0 (Free Forever — No Credit Card)
1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register) (or log in).
2. Choose **M0 Free** (Shared) cluster.
3. Provider: **AWS** or **Google Cloud**, Region: **Mumbai (ap-south-1)** or closest.
4. Cluster Name: `nextgem-cluster` -> Click **Create**.
5. Security Quickstart:
   - Create Database User: Username `nextgem_admin`, Password (generate strong password).
   - Network Access: Add IP Address -> Select **"Allow Access from Anywhere" (`0.0.0.0/0`)** so Render can connect.
6. Under **Database** -> Click **Connect** -> Choose **Drivers (Node.js)**:
   - Copy connection string:
     ```
     mongodb+srv://nextgem_admin:<password>@nextgem-cluster.xxxx.mongodb.net/nextgemtechnology?retryWrites=true&w=majority
     ```

---

### Step 2: Cloudinary Free Account (Persistent Media Storage — No Credit Card)
1. Go to [https://cloudinary.com/users/register_free](https://cloudinary.com/users/register_free).
2. In your Cloudinary Dashboard, copy these 3 credentials:
   - **Cloud Name**: (e.g. `nextgem-cloud`)
   - **API Key**: (e.g. `123456789012345`)
   - **API Secret**: (e.g. `abcdefghijklmnopqrstuvwx`)

---

### Step 3: Deploy Backend on Render (Free Web Service)
1. Go to [https://dashboard.render.com/](https://dashboard.render.com/) and sign up / log in with GitHub.
2. Click **New +** -> **Web Service**.
3. Connect your GitHub repository: `NextGemTechnology/NextGemTechCompanyCode`.
4. Configure service:
   - **Name**: `nextgem-api`
   - **Region**: Singapore or Frankfurt (fastest for India)
   - **Branch**: `main`
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install --omit=dev`
   - **Start Command**: `node src/server.js`
   - **Instance Type**: **Free** (₹0)
5. Under **Environment Variables**, add:
   ```ini
   NODE_ENV=production
   PORT=10000
   MONGO_URI=mongodb+srv://nextgem_admin:<password>@nextgem-cluster.xxxx.mongodb.net/nextgemtechnology?retryWrites=true&w=majority
   CLIENT_URL=https://<your-firebase-app>.web.app,https://<your-firebase-app>.firebaseapp.com
   JWT_SECRET=<generate-a-64-character-random-secret>
   JWT_EXPIRES_IN=2h
   JWT_2FA_EXPIRES_IN=10m
   ADMIN_EMAIL=nextgemtechno@gmail.com
   ADMIN_PASSWORD=SetYourAdminPasswordMin12Chars!
   UPLOAD_MAX_MB=5
   CLOUDINARY_CLOUD_NAME=<your-cloudinary-cloud-name>
   CLOUDINARY_API_KEY=<your-cloudinary-api-key>
   CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
   ```
6. Click **Create Web Service**.
   Render will deploy your backend and give you an API URL (e.g. `https://nextgem-api.onrender.com`).

---

### Step 4: Seed Admin on Render
Once the backend is live on Render:
1. Go to your Render Service -> Click **Shell** tab on the right.
2. Run:
   ```bash
   node src/seedAdmin.js
   ```
3. Copy the **2FA Secret Key** and scan/add it to **Google Authenticator**.

---

### Step 5: Deploy Frontend to Firebase Hosting
1. On your Mac terminal, login to Firebase:
   ```bash
   npx firebase-tools login
   ```
2. Set the backend API URL in `client/.env`:
   ```ini
   VITE_API_URL=https://nextgem-api.onrender.com/api
   ```
3. Build the production React frontend:
   ```bash
   cd client && npm run build && cd ..
   ```
4. Deploy to Firebase:
   ```bash
   npx firebase-tools deploy --only hosting
   ```
5. Firebase will provide your live URL (e.g. `https://nextgem-technology.web.app`).

---

### Step 6: Update CORS Whitelist on Render
1. Go back to Render -> **Environment**.
2. Update `CLIENT_URL` with your exact Firebase URL:
   ```ini
   CLIENT_URL=https://<your-project>.web.app,https://<your-project>.firebaseapp.com
   ```
3. Render will auto-redeploy with the new CORS origin.
