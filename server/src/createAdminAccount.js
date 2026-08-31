import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Admin from './models/Admin.js';
import { generateSecret, generateOtpAuthUrl } from './services/otpService.js';

const email = 'twdabhay@gmail.com';
const password = 'Abhay@2529';

async function createAdmin() {
  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);
  const twoFactorSecret = generateSecret();

  console.log('--------------------------------------------------');
  console.log('👤 Admin Credentials Generated:');
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
  console.log(`Password Hash (Bcrypt): ${passwordHash}`);
  console.log(`2FA Secret Key: ${twoFactorSecret}`);
  console.log(`2FA Authenticator URL: ${generateOtpAuthUrl(email, twoFactorSecret)}`);
  console.log('--------------------------------------------------');

  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nextgemtechnology';

  try {
    console.log(`Connecting to MongoDB at: ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB.');

    let admin = await Admin.findOne({ email });

    if (!admin) {
      admin = await Admin.create({
        email,
        passwordHash,
        twoFactorSecret,
        twoFactorEnabled: true,
        twoFactorTempSecret: '',
        role: 'ADMIN',
        active: true
      });
      console.log(`🎉 Admin account successfully created in database for: ${email}`);
    } else {
      admin.passwordHash = passwordHash;
      admin.twoFactorSecret = twoFactorSecret;
      admin.twoFactorEnabled = true;
      admin.role = 'ADMIN';
      admin.active = true;
      await admin.save();
      console.log(`🔄 Admin account successfully updated in database for: ${email}`);
    }

    await mongoose.disconnect();
    console.log('🏁 Database disconnected.');
  } catch (err) {
    console.log('ℹ️ Database connection error (will display direct Atlas insert JSON):', err.message);
  }
}

createAdmin();
