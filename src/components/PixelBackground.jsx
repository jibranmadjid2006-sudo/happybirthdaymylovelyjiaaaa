import React, { useEffect, useRef } from 'react';

// 9x9 Pixel Heart Map: 1 means pixel color, 0 means transparent
const PIXEL_HEART = [
  [0, 0, 1, 1, 0, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0],
];

export default function PixelBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let hearts = [];

    // Colors used for floating hearts
    const heartColors = [
      '#ffc2d1', // soft pink
      '#ff80a0', // accent pink
      '#ebdcfc', // pastel purple
      '#fff2b2', // pastel yellow
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Create single heart particle
    const createHeart = (yInitial = false) => {
      const size = Math.floor(Math.random() * 3) + 2; // pixel block size (2px to 4px)
      return {
        x: Math.random() * canvas.width,
        y: yInitial ? Math.random() * canvas.height : canvas.height + 20,
        speed: Math.random() * 0.5 + 0.3, // slow speed
        size: size,
        color: heartColors[Math.floor(Math.random() * heartColors.length)],
        opacity: Math.random() * 0.4 + 0.3, // soft transparency
        wiggle: Math.random() * 360,
        wiggleSpeed: Math.random() * 0.02 + 0.01,
        wiggleRange: Math.random() * 1.5 + 0.5,
      };
    };

    // Initialize initial heart batch
    for (let i = 0; i < 40; i++) {
      hearts.push(createHeart(true));
    }

    // Drawing a single heart pixel-by-pixel
    const drawHeart = (ctx, heart) => {
      ctx.save();
      ctx.globalAlpha = heart.opacity;
      ctx.fillStyle = heart.color;

      const xOffset = Math.sin(heart.wiggle) * heart.wiggleRange;
      const startX = heart.x + xOffset;
      const startY = heart.y;

      for (let r = 0; r < PIXEL_HEART.length; r++) {
        for (let c = 0; c < PIXEL_HEART[r].length; c++) {
          if (PIXEL_HEART[r][c] === 1) {
            ctx.fillRect(
              startX + c * heart.size,
              startY + r * heart.size,
              heart.size,
              heart.size
            );
          }
        }
      }
      ctx.restore();
    };

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];
        h.y -= h.speed;
        h.wiggle += h.wiggleSpeed;

        drawHeart(ctx, h);

        // Reset heart if it goes off-screen
        if (h.y < -50) {
          hearts[i] = createHeart(false);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        display: 'block',
      }}
    />
  );
}
