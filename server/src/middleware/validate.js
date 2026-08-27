import validator from 'validator';

function isNonEmptyString(val, maxLength = 1000) {
  return typeof val === 'string' && val.trim().length > 0 && val.trim().length <= maxLength;
}

export function validateContactInput(req, res, next) {
  const { name, email, phone, subject, message } = req.body;

  if (!isNonEmptyString(name, 100)) {
    return res.status(400).json({ success: false, message: 'Full name is required (max 100 characters).' });
  }

  if (!email || !validator.isEmail(String(email).trim())) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }

  if (!isNonEmptyString(phone, 25)) {
    return res.status(400).json({ success: false, message: 'A valid phone number is required (max 25 characters).' });
  }

  if (!isNonEmptyString(subject, 200)) {
    return res.status(400).json({ success: false, message: 'Subject is required (max 200 characters).' });
  }

  if (!isNonEmptyString(message, 5000)) {
    return res.status(400).json({ success: false, message: 'Message content is required (max 5000 characters).' });
  }

  next();
}

export function validateApplicationInput(req, res, next) {
  const { name, email, phone, role, message } = req.body;

  if (!isNonEmptyString(name, 100)) {
    return res.status(400).json({ success: false, message: 'Full name is required (max 100 characters).' });
  }

  if (!email || !validator.isEmail(String(email).trim())) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }

  if (!isNonEmptyString(phone, 25)) {
    return res.status(400).json({ success: false, message: 'A valid phone number is required.' });
  }

  if (!isNonEmptyString(role, 150)) {
    return res.status(400).json({ success: false, message: 'Role selection is required.' });
  }

  if (!isNonEmptyString(message, 3000)) {
    return res.status(400).json({ success: false, message: 'Application statement is required (max 3000 characters).' });
  }

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Resume document (.pdf, .doc, or .docx) is required.' });
  }

  next();
}

export function validateNewsletterInput(req, res, next) {
  const email = (req.body.email || '').trim().toLowerCase();

  if (!email || !validator.isEmail(email)) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }

  req.body.email = email;
  next();
}

export function validateLoginInput(req, res, next) {
  const { email, password } = req.body;

  if (!email || !validator.isEmail(String(email).trim())) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }

  if (!password || typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ success: false, message: 'Password is required and must be at least 8 characters.' });
  }

  req.body.email = String(email).trim().toLowerCase();
  next();
}

export function validate2FAInput(req, res, next) {
  const { tempToken, otp } = req.body;

  if (!tempToken || typeof tempToken !== 'string') {
    return res.status(400).json({ success: false, message: 'Temporary 2FA challenge token is required.' });
  }

  if (!otp || !/^\d{6}$/.test(String(otp).trim())) {
    return res.status(400).json({ success: false, message: 'A valid 6-digit OTP code is required.' });
  }

  req.body.otp = String(otp).trim();
  next();
}
