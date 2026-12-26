import { useEffect, useRef } from 'react';

export default function MissionFlightCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawFrame = (tSec: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      // B-spline interception arc sweeping across aerospace grid
      ctx.save();
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.24)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      const startX = width * 0.06;
      const startY = height * 0.84;
      const cp1X = width * 0.34;
      const cp1Y = height * 0.32 + Math.sin(tSec * 0.65) * 18;
      const cp2X = width * 0.66;
      const cp2Y = height * 0.62 + Math.cos(tSec * 0.55) * 14;
      const endX = width * 0.92;
      const endY = height * 0.2;
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
      ctx.stroke();

      // Secondary drone pursuit convergence curve (amber trajectory)
      ctx.strokeStyle = 'rgba(232, 145, 60, 0.2)';
      ctx.setLineDash([5, 8]);
      ctx.beginPath();
      ctx.moveTo(width * 0.14, height * 0.22);
      ctx.bezierCurveTo(
        width * 0.42,
        height * 0.28,
        width * 0.64,
        height * 0.48,
        endX,
        endY
      );
      ctx.stroke();
      ctx.setLineDash([]);

      // Traveling waypoint node along primary Bezier arc
      const progress = reducedMotion ? 0.62 : (tSec * 0.14) % 1;
      const u = 1 - progress;
      const px =
        u * u * u * startX +
        3 * u * u * progress * cp1X +
        3 * u * progress * progress * cp2X +
        progress * progress * progress * endX;
      const py =
        u * u * u * startY +
        3 * u * u * progress * cp1Y +
        3 * u * progress * progress * cp2Y +
        progress * progress * progress * endY;

      // Reticle rings
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(px, py, 14, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Target intercept anchor
      ctx.strokeStyle = 'rgba(232, 145, 60, 0.48)';
      ctx.beginPath();
      ctx.arc(endX, endY, 18 + Math.sin(tSec * 2) * 3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#E8913C';
      ctx.beginPath();
      ctx.arc(endX, endY, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    if (reducedMotion) {
      drawFrame(1.4);
    } else {
      const start = performance.now();
      const loop = (now: number) => {
        drawFrame((now - start) / 1000);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-90"
    />
  );
}
