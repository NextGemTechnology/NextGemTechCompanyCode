import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import { generateSecret, verifyTOTP, generateOtpAuthUrl } from '../services/otpService.js';
import { signAdminToken, sign2FATempToken, verifyToken } from '../services/tokenService.js';

/**
 * Step 1: Validate Email + Password
 */
export async function loginStep1(req, res, next) {
  try {
    const { email, password } = req.body;
    const normalizedEmail = (email || '').trim().toLowerCase();

    const admin = await Admin.findOne({ email: normalizedEmail, active: true });
    if (!admin) {
      console.warn(`⚠️ [Auth] No active admin found with email: ${normalizedEmail}`);
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      console.warn(`⚠️ [Auth] Password does not match for email: ${normalizedEmail}`);
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Check if 2FA is configured
    if (!admin.twoFactorSecret) {
      // Generate a new 2FA secret for initial setup
      const newSecret = generateSecret();
      admin.twoFactorTempSecret = newSecret;
      await admin.save();

      const tempToken = sign2FATempToken(admin._id);
      const otpAuthUrl = generateOtpAuthUrl(admin.email, newSecret);

      return res.json({
        success: true,
        require2FASetup: true,
        tempToken,
        secret: newSecret,
        otpAuthUrl,
        message: 'First-time 2FA setup required. Scan QR code or enter secret in your authenticator app.'
      });
    }

    // 2FA is already configured, issue temporary challenge token
    const tempToken = sign2FATempToken(admin._id);
    return res.json({
      success: true,
      require2FA: true,
      tempToken,
      message: 'Please enter the 6-digit code from your authenticator app.'
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Step 2: Verify 2FA OTP & Issue Access Token
 */
export async function verify2FA(req, res, next) {
  try {
    const { tempToken, otp, isSetup } = req.body;

    let payload;
    try {
      payload = verifyToken(tempToken);
    } catch {
      return res.status(401).json({ success: false, message: '2FA challenge session has expired or is invalid. Please log in again.' });
    }

    if (payload.type !== '2FA_CHALLENGE') {
      return res.status(401).json({ success: false, message: 'Invalid challenge token.' });
    }

    const admin = await Admin.findById(payload.sub);
    if (!admin || !admin.active) {
      return res.status(401).json({ success: false, message: 'Admin account not found or inactive.' });
    }

    const secretToVerify = (isSetup || !admin.twoFactorSecret) ? admin.twoFactorTempSecret : admin.twoFactorSecret;
    if (!secretToVerify) {
      return res.status(400).json({ success: false, message: 'No 2FA secret configured for this account.' });
    }

    const isValid = verifyTOTP(secretToVerify, otp);
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Invalid 2FA OTP code. Please check your authenticator app.' });
    }

    // If this was initial setup, commit the secret
    if (isSetup || !admin.twoFactorSecret) {
      admin.twoFactorSecret = admin.twoFactorTempSecret;
      admin.twoFactorTempSecret = '';
      admin.twoFactorEnabled = true;
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const accessToken = signAdminToken(admin._id, admin.role);

    return res.json({
      success: true,
      message: 'Authentication successful.',
      token: accessToken,
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
        twoFactorEnabled: admin.twoFactorEnabled
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get current authenticated admin info
 */
export async function getMe(req, res, next) {
  try {
    const admin = await Admin.findById(req.admin._id).select('_id email role active twoFactorEnabled lastLoginAt createdAt');
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found.' });
    }

    res.json({
      success: true,
      admin
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Generate fresh 2FA setup details for existing logged-in admin
 */
export async function setup2FA(req, res, next) {
  try {
    const admin = await Admin.findById(req.admin._id);
    const newSecret = generateSecret();
    admin.twoFactorTempSecret = newSecret;
    await admin.save();

    const otpAuthUrl = generateOtpAuthUrl(admin.email, newSecret);

    res.json({
      success: true,
      secret: newSecret,
      otpAuthUrl,
      message: 'Scan the QR code or enter secret into your authenticator app, then confirm with a 6-digit code.'
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Confirm and activate newly setup 2FA
 */
export async function confirm2FA(req, res, next) {
  try {
    const { otp } = req.body;
    if (!otp || !/^\d{6}$/.test(String(otp).trim())) {
      return res.status(400).json({ success: false, message: 'Valid 6-digit OTP code is required.' });
    }

    const admin = await Admin.findById(req.admin._id);
    if (!admin.twoFactorTempSecret) {
      return res.status(400).json({ success: false, message: 'No 2FA setup in progress.' });
    }

    const isValid = verifyTOTP(admin.twoFactorTempSecret, otp);
    if (!isValid) {
      return res.status(400).json({ success: false, message: 'Invalid OTP code. Please try again.' });
    }

    admin.twoFactorSecret = admin.twoFactorTempSecret;
    admin.twoFactorTempSecret = '';
    admin.twoFactorEnabled = true;
    await admin.save();

    res.json({
      success: true,
      message: '2FA has been successfully configured and activated.'
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Direct seed / init endpoint for admin credentials
 */
export async function initAdminAccount(req, res, next) {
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
    } else {
      admin.passwordHash = passwordHash;
      admin.active = true;
      admin.role = 'ADMIN';
      await admin.save();
    }

    res.json({
      success: true,
      message: `Admin account initialized for ${adminEmail}`,
      email: adminEmail
    });
  } catch (error) {
    next(error);
  }
}

