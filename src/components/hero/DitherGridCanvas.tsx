import React, { useEffect, useRef } from 'react';

// 4x4 Bayer Dither Matrix normalized to 0..1
const BAYER_4X4 = [
  [ 0,       8 / 16,  2 / 16, 10 / 16],
  [12 / 16,  4 / 16, 14 / 16,  6 / 16],
  [ 3 / 16, 11 / 16,  1 / 16,  9 / 16],
  [15 / 16,  7 / 16, 13 / 16,  5 / 16]
];

// Gradient stops as per reference:
// #EAF7FB (0%) — Foam [234, 247, 251]
// #7FC6E6 (38%) — Sky Blue [127, 198, 230]
// #2E7CC0 (67%) — Cobalt [46, 124, 192]
// #123A6B (100%) — Navy [18, 58, 107]
interface ColorStop {
  pos: number;
  r: number;
  g: number;
  b: number;
}

const PALETTE: ColorStop[] = [
  { pos: 0.00, r: 234, g: 247, b: 251 }, // Foam
  { pos: 0.35, r: 127, g: 198, b: 230 }, // Sky Blue
  { pos: 0.60, r:  46, g: 124, b: 192 }, // Cobalt
  { pos: 0.85, r:  18, g:  58, b: 107 }, // Navy
  { pos: 1.00, r:   8, g:  24, b:  46 }, // Midnight Deep Navy
];

function samplePalette(val: number): [number, number, number] {
  const t = Math.max(0, Math.min(1, val));
  for (let i = 0; i < PALETTE.length - 1; i++) {
    const c1 = PALETTE[i];
    const c2 = PALETTE[i + 1];
    if (t >= c1.pos && t <= c2.pos) {
      const f = (t - c1.pos) / (c2.pos - c1.pos);
      return [
        Math.round(c1.r + (c2.r - c1.r) * f),
        Math.round(c1.g + (c2.g - c1.g) * f),
        Math.round(c1.b + (c2.b - c1.b) * f),
      ];
    }
  }
  const last = PALETTE[PALETTE.length - 1];
  return [last.r, last.g, last.b];
}

interface DitherGridCanvasProps {
  interactive?: boolean;
}

export const DitherGridCanvas: React.FC<DitherGridCanvasProps> = ({
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animFrameId: number;
    let isVisible = true;
    const startTime = performance.now();

    // IntersectionObserver to pause rendering when hero is off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Grid cell size in CSS pixels: 8px on mobile for optimal GPU/battery, 6px on desktop
    const CELL_SIZE = window.innerWidth < 768 ? 8 : 6;
    let cols = 0;
    let rows = 0;

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25); // Cap DPR to 1.25 for peak performance
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const cellSize = window.innerWidth < 768 ? 8 : 6;
      cols = Math.ceil(canvas.width / (cellSize * dpr));
      rows = Math.ceil(canvas.height / (cellSize * dpr));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas || !interactive) return;
      const rect = canvas.getBoundingClientRect();
      mousePosRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mousePosRef.current.active = false;
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    // Animation loop inspired by:
    // ph = t * 0.58, amt = 0.59, dir = -1, spin = ph * dir
    const render = (now: number) => {
      if (!isVisible) {
        animFrameId = requestAnimationFrame(render);
        return;
      }

      const elapsed = (now - startTime) / 1000;
      // If prefers reduced motion, freeze time to static subtle composition
      const t = prefersReducedMotion ? 1.5 : elapsed;

      const ph = t * 0.38; // Gently scaled for serene scientific aesthetic
      const amt = 0.59;
      const dir = -1;
      const spin = ph * dir;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pixelCell = CELL_SIZE * dpr;

      const mouse = mousePosRef.current;
      const mouseX = mouse.x;
      const mouseY = mouse.y;
      const hasMouse = mouse.active && !prefersReducedMotion;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          const ny = r / rows;

          // Sinusoidal sweep across diagonal with spin phase
          // Diagonal coordinate:
          const diag = (nx + ny) * 0.707;
          // Harmonic wave motion
          const wave1 = Math.sin(diag * 3.14159 * 1.5 + spin) * 0.25;
          const wave2 = Math.cos(nx * 2.0 - spin * 0.8) * 0.15;
          
          let val = (nx * 0.4 + ny * 0.6) + wave1 + wave2;

          // Pronounced cursor interaction (creates deep, dark dimensional depression/contrast on pointer)
          if (hasMouse) {
            const dx = nx - mouseX;
            const dy = ny - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 0.32;
            if (dist < radius) {
              // Higher value pulls toward deep cobalt & midnight navy in PALETTE
              const normalizedDist = dist / radius;
              const influence = Math.cos(normalizedDist * (Math.PI / 2));
              // Shift strongly into darker navy territory
              val += influence * 0.42 * amt;
            }
          }

          // Bayer 4x4 dither threshold
          const bayerVal = BAYER_4X4[r % 4][c % 4] - 0.5;
          // Apply dither threshold modulation
          const ditheredVal = val + bayerVal * 0.22;

          const [cr, cg, cb] = samplePalette(ditheredVal);
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
          ctx.fillRect(c * pixelCell, r * pixelCell, pixelCell + 0.5, pixelCell + 0.5);
        }
      }

      animFrameId = requestAnimationFrame(render);
    };

    animFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};
