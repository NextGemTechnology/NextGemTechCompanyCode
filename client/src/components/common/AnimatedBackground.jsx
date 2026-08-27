import React, { useEffect, useRef, useState } from 'react';

export function AnimatedBackground() {
  const wrapperRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorGlowRef = useRef(null);

  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Check if device supports fine mouse pointer
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsPointerFine(mediaQuery.matches);

    const handleMediaChange = (e) => setIsPointerFine(e.matches);
    mediaQuery.addEventListener('change', handleMediaChange);

    // Mouse coordinates tracking with smooth interpolation (lerp)
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let currentPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let normalized = { x: 0, y: 0 };
    let currentNorm = { x: 0, y: 0 };
    let animationFrameId;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Normalized coordinates from -1 to 1 relative to center
      normalized.x = (e.clientX / window.innerWidth) * 2 - 1;
      normalized.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    // Detect hover on interactive items for cursor expansion
    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest('a, button, input, textarea, select, .btn, .card, article, [role="button"]')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    // Smooth animation loop for 60-120fps fluid movement
    const animate = () => {
      // Lerp for smooth inertia
      const ease = 0.08;
      currentPos.x += (mouse.x - currentPos.x) * ease;
      currentPos.y += (mouse.y - currentPos.y) * ease;

      currentNorm.x += (normalized.x - currentNorm.x) * ease;
      currentNorm.y += (normalized.y - currentNorm.y) * ease;

      // Update custom cursor dot and ambient glow
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }

      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate3d(${currentPos.x}px, ${currentPos.y}px, 0) translate(-50%, -50%)`;
      }

      // Parallax shifts for the whole website background & multi-depth orbs
      if (wrapperRef.current) {
        // Set CSS variables on root wrapper for layered parallax depth
        wrapperRef.current.style.setProperty('--cursor-shift-x', `${(currentNorm.x * 28).toFixed(2)}px`);
        wrapperRef.current.style.setProperty('--cursor-shift-y', `${(currentNorm.y * 28).toFixed(2)}px`);
        wrapperRef.current.style.setProperty('--cursor-tilt-x', `${(currentNorm.x * -35).toFixed(2)}px`);
        wrapperRef.current.style.setProperty('--cursor-tilt-y', `${(currentNorm.y * -35).toFixed(2)}px`);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      mediaQuery.removeEventListener('change', handleMediaChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Interactive Cursor Spotlight Glow (Follows mouse smoothly) */}
      {isPointerFine && (
        <>
          <div
            ref={cursorGlowRef}
            className={`cursor-spotlight-glow ${isHovered ? 'hovered' : ''}`}
            aria-hidden="true"
          />
          <div
            ref={cursorDotRef}
            className={`cursor-interactive-dot ${isHovered ? 'hovered' : ''}`}
            aria-hidden="true"
          />
        </>
      )}

      {/* Reactive Parallax Background Wrapper (Entire backdrop moves with cursor) */}
      <div ref={wrapperRef} className="animated-bg-wrapper" aria-hidden="true">
        {/* Dynamic Animated Tech Dot Grid with Parallax Movement */}
        <div className="animated-grid-overlay parallax-grid" />

        {/* Multi-depth floating orbs shifting according to cursor position */}
        <div className="aurora-orb orb-purple parallax-depth-1" />
        <div className="aurora-orb orb-gold parallax-depth-2" />
        <div className="aurora-orb orb-cyan parallax-depth-3" />
        <div className="aurora-orb orb-center parallax-depth-4" />

        {/* Subtle Ambient Light Beam */}
        <div className="aurora-beam" />
      </div>
    </>
  );
}
