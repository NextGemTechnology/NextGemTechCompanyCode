# Security Architecture & Best Practices — NEXTGEM-TECHNOLOGY

This document outlines the security controls, authentication mechanisms, and operational policies implemented across the **NEXTGEM-TECHNOLOGY** platform.

---

## 🔒 Security Architecture Overview

```
                      [ User / Admin Request ]
                                 │
                                 ▼
                     [ Reverse Proxy / TLS 1.3 ]
                                 │
                                 ▼
                 [ Express Security Middleware ]
      ┌──────────────────────────┴──────────────────────────┐
      ▼                          ▼                          ▼
 [ Helmet Headers ]      [ CORS Allowlist ]       [ Rate Limiters ]
 (X-Frame, CSP, NoSniff) (Strict Origin Match)  (Auth: 10/15m, Public: 20/15m)
      └──────────────────────────┬──────────────────────────┘
                                 │
                                 ▼
                [ Authentication & Authorization ]
      ┌──────────────────────────┴──────────────────────────┐
      ▼                                                     ▼
[ Public Routes ]                             [ Admin Routes (Strict) ]
(Validated Payloads & File Filters)            ├── Bearer Token Verification
                                               ├── 2FA TOTP Validation
                                               └── Role & Active Check
```

---

## 🛡 Implemented Security Controls

### 1. Two-Factor Authentication (2FA TOTP)
- Implements RFC 6238 standard Time-based One-Time Passwords.
- Compatible with all standard authenticator apps (Google Authenticator, Microsoft Authenticator, Apple Passwords, 1Password, Authy).
- Enforces a 2-step verification workflow for administrative access.
- Uses crypto timing-safe comparison to prevent timing attacks.

### 2. Password & Credential Security
- Passwords are encrypted using **bcrypt** with 12 salt rounds.
- Passwords are never stored or logged in plain text.
- Minimum 12-character requirement enforced for bootstrap administrator accounts.

### 3. Session & JWT Protection
- Signed with HMAC-SHA256 and verified using a 32+ character secret key.
- Distinct token types (`ACCESS` vs `2FA_CHALLENGE`) prevent token misuse.
- Short expiration windows configured to limit token replay window.

### 4. Rate Limiting & Abuse Prevention
- `authLimiter`: Max 10 attempts per 15 minutes to defeat credential stuffing and brute-force attacks.
- `publicFormLimiter`: Max 20 submissions per 15 minutes to prevent spamming of Contact, Careers, and Newsletter endpoints.
- `apiLimiter`: Max 400 requests per 15 minutes for general API endpoints.

### 5. File Upload Safeguards
- **Dual Whitelist Validation**: Verifies both MIME type and file extension.
- **Upload Types**:
  - Resumes: `.pdf`, `.doc`, `.docx` (`application/pdf`, `application/msword`, etc.)
  - Project graphics: `.jpg`, `.jpeg`, `.png`, `.webp` (`image/jpeg`, etc.)
- **Randomized Naming**: All files renamed with timestamp + cryptographic random bytes (`crypto.randomBytes(12)`).
- **Directory Traversal Prevention**: Fixed destination paths and `dotfiles: 'deny'`.
- **Max File Size**: Enforced at 5MB (configurable via `UPLOAD_MAX_MB`).

### 6. HTTP & Transport Security
- Helmet integration setting `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and restrictive referrer policies.
- CORS policy restricting access strictly to verified origins configured in `CLIENT_URL`.
- Express body parsing size caps (200KB) to prevent Denial of Service via large payloads.

---

## 🚨 Security Incident Reporting

If you discover a security vulnerability in this project, please report it directly to:
**[nextgemtechno@gmail.com](mailto:nextgemtechno@gmail.com)**
