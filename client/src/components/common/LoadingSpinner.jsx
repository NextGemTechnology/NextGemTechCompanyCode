import React from 'react';

export function LoadingSpinner({ text = 'Loading...', size = 'medium' }) {
  const spinnerStyle = size === 'large' ? { width: '36px', height: '36px', borderWidth: '4px' } : {};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '30px' }}>
      <div className="spinner" style={spinnerStyle} />
      {text && <small style={{ color: 'var(--muted)', fontSize: '12px' }}>{text}</small>}
    </div>
  );
}
