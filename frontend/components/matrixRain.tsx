// src/components/MatrixRain.tsx
import { useEffect, useRef } from 'react';

// Rows painted at once for the still frame; matches the length of a visible trail.
const STILL_FRAME_STEPS = 20;
const FRAME_INTERVAL_MS = 58;

const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const glyphs = 'アァカサタナハマヤャラワガザダバパ0123456789'.split('');
    const fontSize = 16;
    const columnWidth = 16;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let drops: number[] = [];
    let animationFrame = 0;
    let previousFrame = 0;

    const draw = () => {
      const computedStyle = getComputedStyle(document.documentElement);
      const transparentMatrix = computedStyle.getPropertyValue('--transparent-matrix');
      const fillStyle = computedStyle.getPropertyValue('--fillstyle');

      ctx.fillStyle = transparentMatrix;
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      ctx.fillStyle = fillStyle;
      ctx.font = fontSize + 'px monospace';

      drops.forEach((y: number, i: number) => {
        const text = glyphs[Math.floor(Math.random() * glyphs.length)];
        ctx.fillText(text, i * columnWidth, y * fontSize);

        if (y * fontSize > window.innerHeight && Math.random() > 0.975) {
          drops[i] = Math.random() * -12;
        } else {
          drops[i]++;
        }
      });
    };

    // With reduced motion the text stays on screen as a single still picture,
    // with the trails spread over the whole window.
    const drawStillFrame = () => {
      const rows = window.innerHeight / fontSize;
      drops = drops.map(() => Math.random() * (rows + STILL_FRAME_STEPS) - STILL_FRAME_STEPS);
      for (let step = 0; step < STILL_FRAME_STEPS; step++) draw();
    };

    // Clears what was painted with the previous size or theme colors.
    const repaint = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (reducedMotion) drawStillFrame();
    };

    const resizeCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * ratio);
      canvas.height = Math.floor(window.innerHeight * ratio);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const columns = Math.ceil(window.innerWidth / columnWidth);
      drops = Array.from({ length: columns }, (_, index) => drops[index] ?? Math.random() * -30);
      repaint();
    };

    const animate = (timestamp: number) => {
      if (timestamp - previousFrame >= FRAME_INTERVAL_MS) {
        draw();
        previousFrame = timestamp;
      }
      animationFrame = window.requestAnimationFrame(animate);
    };

    resizeCanvas();
    if (!reducedMotion) animationFrame = window.requestAnimationFrame(animate);

    // next-themes switches the theme through the class on <html>.
    const themeObserver = new MutationObserver(repaint);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      themeObserver.disconnect();
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: -1,
        width: '100%',
        height: '100%',
        backgroundColor: 'transparent',
      }}
    />
  );
};

export default MatrixRain;
