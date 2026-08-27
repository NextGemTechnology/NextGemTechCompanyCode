import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

export function ConfirmModal({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Delete', isDanger = true }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '440px' }}>
        <div className="modal-header">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={20} color={isDanger ? 'var(--danger)' : 'var(--warning)'} />
            {title}
          </h3>
          <button onClick={onCancel} style={{ color: 'var(--muted)' }} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <p style={{ margin: '15px 0 25px', fontSize: '14px', lineHeight: '1.6' }}>{message}</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button className="btn ghost small" onClick={onCancel}>
            Cancel
          </button>
          <button className={`btn small ${isDanger ? 'danger' : ''}`} onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
