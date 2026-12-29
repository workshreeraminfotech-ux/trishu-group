import React, { useEffect, useRef } from 'react';

/**
 * Exact replica of ijarogroup.com's Magic Cursor (#magic-cursor / #ball)
 * - 36x36px trailing ring, 2px solid #d9d9d9, 0.5 opacity
 * - Smooth lerp interpolation with ratio 0.15
 * - Expands softly on links, buttons, and interactive cards
 * - Automatically disabled on touch / mobile viewports (<= 1024px)
 */
export default function MagicCursor() {
  const ballRef = useRef(null);
  const cursorWrapRef = useRef(null);

  useEffect(() => {
    const isDesktop = () =>
      window.innerWidth > 1024 && !window.matchMedia('(pointer: coarse)').matches;

    if (!isDesktop()) return;

    const ball = ballRef.current;
    const wrap = cursorWrapRef.current;
    if (!ball || !wrap) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: mouse.x, y: mouse.y };
    const ratio = 0.15;
    let rafId = null;
    let hasMoved = false;

    const isInteractive = (target) => {
      if (!target || !target.closest) return false;
      return Boolean(
        target.closest(
          'a, button, input, select, textarea, .eg-card3, .cover-card, .product-card, .banner-badge-btn, .header-logo'
        )
      );
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        pos.x = e.clientX;
        pos.y = e.clientY;
        wrap.classList.add('active');
      }
      if (isInteractive(e.target)) {
        ball.classList.add('ball-hover');
      } else {
        ball.classList.remove('ball-hover');
      }
    };

    const onMouseDown = () => ball.classList.add('ball-down');
    const onMouseUp = () => ball.classList.remove('ball-down');
    const onMouseLeave = () => wrap.classList.remove('active');
    const onMouseEnter = () => {
      if (hasMoved) wrap.classList.add('active');
    };

    const tick = () => {
      pos.x += (mouse.x - pos.x) * ratio;
      pos.y += (mouse.y - pos.y) * ratio;
      ball.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div id="magic-cursor" ref={cursorWrapRef} aria-hidden="true">
      <div id="ball" ref={ballRef} />
    </div>
  );
}
