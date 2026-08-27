import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Admin from './models/Admin.js';
import { generateSecret, generateOtpAuthUrl } from './services/otpService.js';

async function seedAdmin() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('❌ MONGO_URI is missing in environment variables.');
    process.exit(1);
  }

  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const shouldReset2FA = process.argv.includes('--reset-2fa');

  if (!email || password.length < 12) {
    console.error('❌ Error: Please provide ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters) in .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB.');

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    let admin = await Admin.findOne({ email });

    if (!admin) {
      // Create fresh admin with a generated 2FA secret
      const twoFactorSecret = generateSecret();
      admin = await Admin.create({
        email,
        passwordHash,
        twoFactorSecret,
        twoFactorEnabled: true,
        role: 'ADMIN',
        active: true
      });
      console.log(`\n🎉 Admin user created successfully: ${email}`);
      console.log(`🔑 2FA Secret Key: ${twoFactorSecret}`);
      console.log(`📱 Authenticator URL: ${generateOtpAuthUrl(email, twoFactorSecret)}`);
      console.log('➡️  Enter this secret key in Google Authenticator or your authenticator app.');
    } else {
      admin.passwordHash = passwordHash;
      admin.active = true;
      admin.role = 'ADMIN';

      if (shouldReset2FA || !admin.twoFactorSecret) {
        const twoFactorSecret = generateSecret();
        admin.twoFactorSecret = twoFactorSecret;
        admin.twoFactorTempSecret = '';
        admin.twoFactorEnabled = true;
        await admin.save();
        console.log(`\n🔄 Admin password and 2FA reset successfully: ${email}`);
        console.log(`🔑 New 2FA Secret Key: ${twoFactorSecret}`);
        console.log(`📱 Authenticator URL: ${generateOtpAuthUrl(email, twoFactorSecret)}`);
      } else {
        await admin.save();
        console.log(`\n✅ Admin password updated: ${email} (2FA remained active)`);
        console.log(`💡 Tip: Run 'npm run seed:admin -- --reset-2fa' if you need a new 2FA secret.`);
      }
    }

    await mongoose.disconnect();
    console.log('🏁 Database disconnected. Done.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
}

seedAdmin();
