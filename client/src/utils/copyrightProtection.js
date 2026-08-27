/**
 * ===================================================
 * NEXTGEM-TECHNOLOGY - Client Protection & Copyright
 * Copyright (c) 2026 NEXTGEM-TECHNOLOGY. All Rights Reserved.
 * ===================================================
 */

export function initCopyrightProtection() {
  if (typeof window === 'undefined') return;

  // 1. Log Official Legal Notice to Developer Console
  const titleStyle = 'color: #9d51ff; font-size: 24px; font-weight: 900; text-shadow: 0 0 10px rgba(157, 81, 255, 0.5);';
  const textStyle = 'color: #f59e0b; font-size: 14px; font-weight: bold; line-height: 1.6;';
  const subStyle = 'color: #a599b5; font-size: 12px;';

  console.log('%c⚠️ NEXTGEM-TECHNOLOGY — PROPRIETARY NOTICE', titleStyle);
  console.log(
    '%cAll source code, design systems, algorithms, and digital assets are the exclusive copyrighted property of NEXTGEM-TECHNOLOGY.\nUnauthorized copying, distribution, decompilation, scraping, or commercial use is strictly prohibited and protected by international intellectual property law.',
    textStyle
  );
  console.log('%cCopyright © 2026 NEXTGEM-TECHNOLOGY. All rights reserved.\nInquiries: nextgemtechno@gmail.com', subStyle);

  // 2. Prevent Context Menu (Right Click) on Non-Input Elements
  document.addEventListener('contextmenu', (e) => {
    const isInput = e.target.closest('input, textarea, [contenteditable="true"]');
    if (!isInput) {
      e.preventDefault();
      showCopyrightToast();
    }
  });

  // 3. Prevent Dragging of Images and Visual Assets
  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG' || e.target.closest('img, .logo-hero-card, .brand')) {
      e.preventDefault();
    }
  });

  // 4. Block Common Code Inspection Shortcuts (F12, Ctrl+U, Ctrl+Shift+I, etc.)
  document.addEventListener('keydown', (e) => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const isModifier = isMac ? e.metaKey : e.ctrlKey;

    // F12 (Developer Tools)
    if (e.key === 'F12') {
      e.preventDefault();
      showCopyrightToast();
      return;
    }

    // Ctrl/Cmd + Shift + I (Inspect)
    // Ctrl/Cmd + Shift + J (Console)
    // Ctrl/Cmd + Shift + C (Element Inspector)
    if (isModifier && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) {
      e.preventDefault();
      showCopyrightToast();
      return;
    }

    // Ctrl/Cmd + U (View Source)
    if (isModifier && e.key.toUpperCase() === 'U') {
      e.preventDefault();
      showCopyrightToast();
      return;
    }

    // Ctrl/Cmd + S (Save Page)
    if (isModifier && e.key.toUpperCase() === 'S') {
      e.preventDefault();
      return;
    }
  });

  // 5. Append Copyright Attribution on Copy
  document.addEventListener('copy', (e) => {
    const isInput = document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
    if (isInput) return;

    const selection = window.getSelection();
    if (!selection || selection.toString().length < 20) return;

    const copyrightWatermark = `\n\n© 2026 NEXTGEM-TECHNOLOGY (https://nextgemtechnology.com). All Rights Reserved.`;
    const fullText = selection.toString() + copyrightWatermark;

    if (e.clipboardData) {
      e.clipboardData.setData('text/plain', fullText);
      e.preventDefault();
    }
  });
}

let toastTimeout = null;

function showCopyrightToast() {
  let toast = document.getElementById('ng-copyright-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ng-copyright-toast';
    toast.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="color: #fbbf24; font-size: 16px;">©</span>
        <div>
          <b style="color: #ffffff; font-size: 12px; display: block;">NEXTGEM-TECHNOLOGY</b>
          <span style="color: #b6a7c7; font-size: 11px;">Content & code protected by Copyright. All rights reserved.</span>
        </div>
      </div>
    `;
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: rgba(18, 11, 34, 0.95);
      border: 1px solid rgba(245, 158, 11, 0.35);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(245, 158, 11, 0.2);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      padding: 12px 18px;
      border-radius: 12px;
      z-index: 999999;
      opacity: 0;
      transform: translateY(12px);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
      font-family: system-ui, -apple-system, sans-serif;
    `;
    document.body.appendChild(toast);
  }

  clearTimeout(toastTimeout);
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  toastTimeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
  }, 2200);
}
