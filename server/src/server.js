import http from 'http';
import app from './app.js';
import { config } from './config/env.js';
import { connectDB } from './config/db.js';
import Admin from './models/Admin.js';
import Project from './models/Project.js';

let server;

async function ensureDefaultAdminAndData() {
  try {
    const adminEmail = 'twdabhay@gmail.com';
    const passwordHash = '$2a$12$qlAMPga563VCAXPZm.rmB.lCilY/wiJ85WO03npUe6YW2J5417pfC'; // Abhay@2529

    let admin = await Admin.findOne({ email: adminEmail });
    if (!admin) {
      admin = await Admin.create({
        email: adminEmail,
        passwordHash,
        twoFactorSecret: '',
        twoFactorEnabled: true,
        twoFactorTempSecret: '',
        role: 'ADMIN',
        active: true
      });
      console.log(`✅ [Database Sync] Admin created in MongoDB: ${adminEmail}`);
    } else {
      admin.passwordHash = passwordHash;
      admin.active = true;
      admin.role = 'ADMIN';
      await admin.save();
      console.log(`✅ [Database Sync] Admin verified/updated in MongoDB: ${adminEmail}`);
    }

    const worldTours = await Project.findOne({ title: 'WorldTours - Travel & Hospitality Platform' });
    if (!worldTours) {
      await Project.create({
        title: 'WorldTours - Travel & Hospitality Platform',
        shortDescription: 'Completed multi-modal travel platform for booking Hotels, Flights, Buses, and Trains with seamless Razorpay payment integration.',
        description: 'WorldTours (worldtours.com) is an enterprise travel booking web application engineered and owned by NEXTGEM-TECHNOLOGY. Features multi-service search, interactive booking engines, real-time availability, and instant Razorpay checkout.',
        technologies: ['React', 'Razorpay Payment Gateway', 'JavaScript', 'REST APIs', 'Firebase Hosting', 'Responsive UI'],
        liveUrl: 'https://worldtours-app.web.app',
        githubUrl: 'https://github.com/NextGemTechnology/NextGemTechCompanyCode',
        status: 'Available',
        visibility: 'published',
        featured: true,
        createdBy: admin._id
      });
      console.log(`✅ [Database Sync] WorldTours project seeded in MongoDB.`);
    }
  } catch (err) {
    console.error('⚠️ [Database Sync Error]:', err.message);
  }
}

async function startServer() {
  try {
    // 1. Connect to MongoDB
    await connectDB();

    // 2. Sync Admin Account & Initial Project
    await ensureDefaultAdminAndData();

    // 3. Start HTTP Server
    server = http.createServer(app);
    server.listen(config.port, () => {
      console.log(`🚀 NEXTGEM API Server running in [${config.env}] mode on port ${config.port}`);
      console.log(`📡 Allowed Origins: ${config.clientUrls.join(', ')}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
}

// Graceful Shutdown
function gracefulShutdown(signal) {
  console.log(`\n🛑 Received ${signal}. Starting graceful shutdown...`);
  if (server) {
    server.close(() => {
      console.log('🔒 HTTP server closed.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }

  // Force close after 10s if hanging
  setTimeout(() => {
    console.error('⚠️ Forcing process exit after timeout.');
    process.exit(1);
  }, 10000);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

startServer();
