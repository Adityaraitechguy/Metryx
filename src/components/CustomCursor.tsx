import React, { useEffect, useRef, useState } from 'react';

/**
 * Desktop Custom Cursor:
 * Smooth-lerped soft sage square follower that scales cleanly over interactive
 * controls and adapts seamlessly across Light Mode, Dark Mode, and the editorial footer.
 */
export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [onFooterSurface, setOnFooterSurface] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: target.x, y: target.y };
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (el) {
        const interactive = Boolean(
          el.closest(
            'a, button, [role="button"], input, select, textarea, label, [data-cursor="interactive"]'
          )
        );
        const footer = Boolean(el.closest('[data-cursor-theme="footer"]'));
        setHoverInteractive(interactive);
        setOnFooterSurface(footer);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x - 7}px, ${pos.y - 7}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!enabled) return null;

  const scale = pressed ? 0.8 : hoverInteractive ? 1.6 : 1;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 180ms ease',
      }}
    >
      <div
        className="h-3.5 w-3.5 rounded-[3px] transition-[transform,background-color,border-color] duration-150 ease-out"
        style={{
          transform: `scale(${scale})`,
          backgroundColor: onFooterSurface
            ? 'transparent'
            : hoverInteractive
            ? 'var(--accent-soft)'
            : 'var(--accent)',
          border: onFooterSurface
            ? '1.5px solid var(--footer-text)'
            : '1.5px solid var(--accent)',
        }}
      />
    </div>
  );
};
