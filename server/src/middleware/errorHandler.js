import { config } from '../config/env.js';

export function errorHandler(err, req, res, next) {
  if (config.env !== 'test') {
    console.error(`[Error] ${err.name}: ${err.message}`);
  }

  // Multer Errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      success: false,
      message: `File size exceeds the maximum allowed limit of ${config.upload.maxMb}MB.`
    });
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({
      success: false,
      message: 'Unexpected file field in upload request.'
    });
  }

  // Custom Allowed Filetype Error
  if (err.message && (err.message.includes('allowed') || err.message.includes('allowed.'))) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  // CORS Error
  if (err.message && err.message.includes('CORS')) {
    return res.status(403).json({
      success: false,
      message: 'CORS request rejected: Origin not allowed.'
    });
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: messages
    });
  }

  // Mongoose Cast Error (Invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid resource identifier format for ${err.path}.`
    });
  }

  // JWT Errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session token.'
    });
  }

  // Default Internal Error (safe in production)
  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? 'An unexpected server error occurred.' : err.message,
    ...(config.env === 'development' && { stack: err.stack })
  });
}
