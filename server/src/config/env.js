import 'dotenv/config';

function validateEnv() {
  const errors = [];

  if (!process.env.MONGO_URI) {
    errors.push('MONGO_URI is required.');
  }

  const jwtSecret = process.env.JWT_SECRET || '';
  if (!jwtSecret || jwtSecret.length < 32) {
    errors.push('JWT_SECRET is required and must be at least 32 characters long.');
  }

  if (errors.length > 0) {
    console.error('❌ Environment Configuration Errors:\n' + errors.map(e => `  - ${e}`).join('\n'));
    throw new Error('Environment configuration validation failed');
  }
}

validateEnv();

export const config = {
  env: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: parseInt(process.env.PORT, 10) || 5000,
  mongoUri: process.env.MONGO_URI,
  clientUrls: (process.env.CLIENT_URL || 'http://localhost:5173,http://localhost:8080,https://nextgem-technology.web.app,https://nextgem-technology.firebaseapp.com')
    .split(',')
    .map(url => url.trim())
    .filter(Boolean),
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '2h',
    temp2faExpiresIn: process.env.JWT_2FA_EXPIRES_IN || '10m'
  },
  admin: {
    email: (process.env.ADMIN_EMAIL || 'nextgemtechno@gmail.com').trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || ''
  },
  upload: {
    maxMb: parseInt(process.env.UPLOAD_MAX_MB, 10) || 5,
    get maxBytes() {
      return this.maxMb * 1024 * 1024;
    }
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    get isConfigured() {
      return Boolean(this.cloudName && this.apiKey && this.apiSecret);
    }
  }
};
