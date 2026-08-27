import React, { useState, useEffect } from 'react';
import { ShieldCheck, KeyRound, AlertCircle, Copy, ArrowRight, Check } from 'lucide-react';
import { authService } from '../services/auth.service.js';
import { useAuth } from '../context/AuthContext.jsx';
import { companyConfig } from '../config/site.config.js';

export function AdminLogin() {
  const { login } = useAuth();

  // Login step state: 'credentials' | 'otp' | 'otp_setup'
  const [step, setStep] = useState('credentials');
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [tempToken, setTempToken] = useState('');
  const [setupSecret, setSetupSecret] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = `Admin Security Login | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, []);

  async function handleCredentialsSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await authService.loginStep1(credentials.email, credentials.password);

      if (res.require2FASetup) {
        setTempToken(res.tempToken);
        setSetupSecret(res.secret);
        setStep('otp_setup');
      } else if (res.require2FA) {
        setTempToken(res.tempToken);
        setStep('otp');
      } else if (res.token) {
        login(res.token, res.admin);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  async function handleOtpSubmit(e) {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP code.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const isSetup = step === 'otp_setup';
      const res = await authService.verify2FA(tempToken, otp, isSetup);

      if (res.success && res.token) {
        login(res.token, res.admin);
      }
    } catch (err) {
      setError(err.message || 'Invalid 2FA verification code.');
    } finally {
      setLoading(false);
    }
  }

  function copySecret() {
    if (setupSecret) {
      navigator.clipboard.writeText(setupSecret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <div className="container admin-login-wrapper">
      <div className="admin-login">
        <div className="admin-login-visual">
          <img src="/nextgem-logo.jpg" alt="NEXTGEM Admin Security Gateway" />
        </div>

        <div>
          {step === 'credentials' && (
            <form onSubmit={handleCredentialsSubmit}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <KeyRound size={26} color="var(--purple)" />
                <h1 style={{ fontSize: '26px' }}>Admin Portal</h1>
              </div>
              <p style={{ fontSize: '13.5px', margin: '-4px 0 12px' }}>
                Sign in to manage projects, inquiries, job applications, and security.
              </p>

              {error && (
                <div className="err-msg">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <label>
                Administrator Email
                <input
                  type="email"
                  required
                  autoFocus
                  value={credentials.email}
                  onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                  placeholder="admin@nextgemtechnology.com"
                />
              </label>

              <label>
                Master Password
                <input
                  type="password"
                  required
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="••••••••••••"
                />
              </label>

              <button type="submit" className="btn" disabled={loading} style={{ marginTop: '10px' }}>
                {loading ? 'Verifying...' : <><span>Continue to 2FA</span> <ArrowRight size={15} /></>}
              </button>
            </form>
          )}

          {step === 'otp_setup' && (
            <form onSubmit={handleOtpSubmit}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ShieldCheck size={26} color="var(--gold)" />
                <h1 style={{ fontSize: '24px' }}>Initial 2FA Setup</h1>
              </div>
              <p style={{ fontSize: '13.5px', margin: '-4px 0 12px' }}>
                Add the key below into Google Authenticator or your password manager.
              </p>

              {error && (
                <div className="err-msg">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <div className="otp-box">
                <small style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '6px', fontWeight: 600 }}>
                  Authenticator Secret Key:
                </small>
                <div className="otp-secret-key" style={{ position: 'relative' }}>
                  {setupSecret}
                  <button
                    type="button"
                    onClick={copySecret}
                    style={{
                      position: 'absolute',
                      right: '8px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      padding: '5px 9px',
                      background: 'var(--panel2)',
                      color: 'var(--text)',
                      borderRadius: '6px',
                      fontSize: '11px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      border: '1px solid var(--line)'
                    }}
                  >
                    {copied ? <Check size={12} color="var(--good)" /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <label>
                Enter 6-Digit Verification Code
                <input
                  type="text"
                  maxLength={6}
                  required
                  autoFocus
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  style={{ textAlign: 'center', letterSpacing: '6px', fontSize: '20px', fontWeight: 'bold' }}
                />
              </label>

              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => {
                    setStep('credentials');
                    setError('');
                  }}
                >
                  Back
                </button>
                <button type="submit" className="btn" style={{ flex: 1 }} disabled={loading || otp.length !== 6}>
                  {loading ? 'Verifying...' : 'Verify & Enter'}
                </button>
              </div>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ShieldCheck size={26} color="var(--gold)" />
                <h1 style={{ fontSize: '24px' }}>Two-Factor Security</h1>
              </div>
              <p style={{ fontSize: '13.5px', margin: '-4px 0 12px' }}>
                Please enter the 6-digit code from your authenticator app.
              </p>

              {error && (
                <div className="err-msg">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <label>
                6-Digit Security Code
                <input
                  type="text"
                  maxLength={6}
                  required
                  autoFocus
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  style={{ textAlign: 'center', letterSpacing: '6px', fontSize: '22px', fontWeight: 'bold' }}
                />
              </label>

              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => {
                    setStep('credentials');
                    setError('');
                  }}
                >
                  Back
                </button>
                <button type="submit" className="btn" style={{ flex: 1 }} disabled={loading || otp.length !== 6}>
                  {loading ? 'Authenticating...' : 'Sign In'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
