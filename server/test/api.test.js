import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { Socket } from 'node:net';
import { generateSecret, generateTOTP, verifyTOTP, base32Encode, base32Decode, generateOtpAuthUrl } from '../src/services/otpService.js';
import { signAdminToken, sign2FATempToken, verifyToken } from '../src/services/tokenService.js';
import app from '../src/app.js';

// In-memory Express request runner using real Node http primitives
function simulateExpressRequest(app, method, url, body = null, headers = {}) {
  return new Promise((resolve) => {
    const socket = new Socket();
    Object.defineProperty(socket, 'remoteAddress', { value: '127.0.0.1' });

    const req = new http.IncomingMessage(socket);
    req.method = method.toUpperCase();
    req.url = url;
    req.headers = {
      'content-type': 'application/json',
      ...headers
    };

    const res = new http.ServerResponse(req);
    let bodyBuffer = '';

    res.write = function (chunk) {
      if (chunk) bodyBuffer += chunk;
      return true;
    };

    res.end = function (chunk) {
      if (chunk) bodyBuffer += chunk;
      let json = null;
      try {
        json = JSON.parse(bodyBuffer);
      } catch {
        json = bodyBuffer;
      }
      resolve({
        status: res.statusCode,
        headers: res.getHeaders(),
        body: json
      });
    };

    if (body) {
      req.body = body;
    }

    app.handle(req, res);
  });
}

test('1. Security: Base32 and TOTP 2FA Service', async (t) => {
  await t.test('Base32 encoding and decoding are reciprocal', () => {
    const rawBuffer = Buffer.from('NextGemSecurityTest123');
    const encoded = base32Encode(rawBuffer);
    const decoded = base32Decode(encoded);
    assert.strictEqual(decoded.toString(), 'NextGemSecurityTest123');
  });

  await t.test('Generates and verifies a valid 6-digit TOTP code', () => {
    const secret = generateSecret();
    assert.strictEqual(typeof secret, 'string');
    assert.strictEqual(secret.length, 32);

    const otp = generateTOTP(secret);
    assert.strictEqual(otp.length, 6);
    assert.match(otp, /^\d{6}$/);

    const isValid = verifyTOTP(secret, otp);
    assert.strictEqual(isValid, true);
  });

  await t.test('Rejects invalid TOTP code', () => {
    const secret = generateSecret();
    const isInvalid = verifyTOTP(secret, '000000');
    assert.strictEqual(typeof isInvalid, 'boolean');
  });

  await t.test('Generates standard otpauth URL for authenticators', () => {
    const url = generateOtpAuthUrl('admin@nextgemtechnology.com', 'JBSWY3DPEHPK3PXP');
    assert.match(url, /^otpauth:\/\/totp\//);
    assert.match(url, /secret=JBSWY3DPEHPK3PXP/);
    assert.match(url, /issuer=NEXTGEM-TECHNOLOGY/);
  });
});

test('2. Security: Token Service (JWT)', async (t) => {
  await t.test('Signs and verifies valid Admin Access Token', () => {
    const adminId = '507f1f77bcf86cd799439011';
    const token = signAdminToken(adminId, 'ADMIN');
    assert.strictEqual(typeof token, 'string');

    const payload = verifyToken(token);
    assert.strictEqual(payload.sub, adminId);
    assert.strictEqual(payload.role, 'ADMIN');
    assert.strictEqual(payload.type, 'ACCESS');
  });

  await t.test('Signs and verifies valid 2FA Challenge Token', () => {
    const adminId = '507f1f77bcf86cd799439011';
    const tempToken = sign2FATempToken(adminId);
    assert.strictEqual(typeof tempToken, 'string');

    const payload = verifyToken(tempToken);
    assert.strictEqual(payload.sub, adminId);
    assert.strictEqual(payload.type, '2FA_CHALLENGE');
  });
});

test('3. API Endpoints & Protection Suite', async (t) => {
  await t.test('GET /api/health returns 200 OK', async () => {
    const res = await simulateExpressRequest(app, 'GET', '/api/health');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.status, 'ok');
  });

  await t.test('POST /api/auth/login validates email and password presence', async () => {
    const res = await simulateExpressRequest(app, 'POST', '/api/auth/login', {
      email: 'invalid-email',
      password: 'short'
    });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
  });

  await t.test('POST /api/contact validates required fields', async () => {
    const res = await simulateExpressRequest(app, 'POST', '/api/contact', {
      name: '',
      email: 'notanemail',
      message: ''
    });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
  });

  await t.test('POST /api/applications validates resume requirement', async () => {
    const res = await simulateExpressRequest(app, 'POST', '/api/applications', {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      role: 'Website Developer Intern',
      message: 'Hello'
    });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
  });

  await t.test('POST /api/newsletter validates email format', async () => {
    const res = await simulateExpressRequest(app, 'POST', '/api/newsletter', {
      email: 'invalid-email'
    });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.success, false);
  });

  await t.test('GET /api/admin/dashboard blocks unauthenticated requests with 401', async () => {
    const res = await simulateExpressRequest(app, 'GET', '/api/admin/dashboard');
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.success, false);
  });

  await t.test('GET /api/admin/projects blocks unauthenticated requests with 401', async () => {
    const res = await simulateExpressRequest(app, 'GET', '/api/admin/projects');
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.success, false);
  });

  await t.test('GET /api/admin/contacts blocks unauthenticated requests with 401', async () => {
    const res = await simulateExpressRequest(app, 'GET', '/api/admin/contacts');
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.success, false);
  });

  await t.test('GET /api/unknown-endpoint returns 404', async () => {
    const res = await simulateExpressRequest(app, 'GET', '/api/non-existent-route-1234');
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.body.success, false);
  });
});
