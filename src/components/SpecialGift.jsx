import React, { useState, useRef, useEffect } from 'react';
import { CONFIG } from '../config';
import { playClickSound } from '../utils/sound';

// 5x5 Mini Pixel Heart Map for Confetti
const MINI_HEART = [
  [0, 1, 0, 1, 0],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [0, 1, 1, 1, 0],
  [0, 0, 1, 0, 0]
];

export default function SpecialGift() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  const handleOpen = () => {
    if (isOpen) return;
    playClickSound();
    setIsOpen(true);
    
    // Slide up card after lid animation
    setTimeout(() => {
      setShowCard(true);
    }, 600);

    // Trigger confetti burst
    triggerConfetti();
  };

  const triggerConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const colors = ['#ffc2d1', '#ff80a0', '#ebdcfc', '#fff2b2', '#80ffdf', '#ffb280'];
    const particles = [];
    const sourceX = canvas.width / 2;
    const sourceY = canvas.height / 2 + 30;

    // Create 8-bit particles
    for (let i = 0; i < CONFIG.specialGift.confettiCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 4;
      const size = Math.floor(Math.random() * 2) + 2; // pixel size for drawing
      const isHeart = Math.random() > 0.4; // 60% hearts, 40% square blocks

      particles.push({
        x: sourceX,
        y: sourceY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 3 + 2), // upward bias
        gravity: 0.18,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.015 + 0.01,
        size: size,
        isHeart: isHeart,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.1
      });
    }

    particlesRef.current = particles;

    const drawMiniHeart = (ctx, x, y, size, color) => {
      ctx.fillStyle = color;
      for (let r = 0; r < MINI_HEART.length; r++) {
        for (let c = 0; c < MINI_HEART[r].length; c++) {
          if (MINI_HEART[r][c] === 1) {
            ctx.fillRect(x + c * size, y + r * size, size, size);
          }
        }
      }
    };

    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const activeParticles = particlesRef.current;

      for (let i = 0; i < activeParticles.length; i++) {
        const p = activeParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        
        if (p.isHeart) {
          drawMiniHeart(ctx, p.x, p.y, p.size, p.color);
        } else {
          // Draw a standard 8-bit confetti rectangle block
          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillRect(-p.size * 2, -p.size * 2, p.size * 4, p.size * 4);
        }
        
        ctx.restore();
      }

      // Filter out dead particles
      particlesRef.current = activeParticles.filter(p => p.alpha > 0);

      if (particlesRef.current.length > 0) {
        animationRef.current = requestAnimationFrame(update);
      }
    };

    update();
  };

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <section id="gift-section" className="gift-section">
      <div className="container gift-container">
        <h2 className="section-title">Selamat Ulang Tahun Kanza Fathiya Agustin. World will be forever know ur name, trully from my heart I would love to say I love u everyday. Happy Birthday Love</h2>
        
        <div className="gift-interactive-area">
          {/* Canvas for particle burst */}
          <canvas ref={canvasRef} className="confetti-canvas"></canvas>

          {/* Gift Box Graphic */}
          <div 
            className={`gift-box-wrapper ${isOpen ? 'opened' : 'shake-hover'}`}
            onClick={handleOpen}
          >
            {/* Gift lid */}
            <div className="gift-lid-container">
              {/* Bow details */}
              <div className="gift-bow"></div>
              <div className="gift-lid"></div>
            </div>
            {/* Gift body */}
            <div className="gift-body">
              {!isOpen && <span className="gift-label">{CONFIG.specialGift.boxTitle}</span>}
            </div>
          </div>

          {/* Card slide up reveal */}
          {showCard && (
            <div className="gift-card-reveal">
              <div className="pixel-border-pink revealed-card bounce-slow">
                <h3 className="revealed-header">{CONFIG.specialGift.revealedMessage}</h3>
                <p className="revealed-message">{CONFIG.specialGift.longMessage}</p>
                <div className="card-decor">💝✨💝</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .gift-section {
          background: linear-gradient(180deg, var(--pastel-cream) 0%, var(--pastel-purple) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .gift-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .gift-interactive-area {
          position: relative;
          width: 100%;
          max-width: 600px;
          height: 500px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .confetti-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 12;
        }

        /* 8-bit Gift Box styling */
        .gift-box-wrapper {
          position: relative;
          width: 120px;
          height: 120px;
          cursor: pointer;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          margin-top: 100px;
        }

        /* Lid wrapper for translation animations */
        .gift-lid-container {
          width: 130px;
          position: relative;
          z-index: 11;
          transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          transform-origin: bottom right;
        }

        .gift-bow {
          width: 32px;
          height: 16px;
          background: var(--pastel-yellow);
          border: 4px solid var(--pixel-border-color);
          margin: 0 auto -4px;
          position: relative;
          box-shadow: 
            -16px 4px 0 -4px var(--pastel-yellow),
            -16px 4px 0 0 var(--pixel-border-color),
            16px 4px 0 -4px var(--pastel-yellow),
            16px 4px 0 0 var(--pixel-border-color);
        }

        .gift-lid {
          height: 24px;
          width: 100%;
          background: var(--accent-pink);
          border: 4px solid var(--pixel-border-color);
          box-shadow: inset 0 4px 0 var(--primary-pink);
        }

        .gift-body {
          width: 110px;
          height: 80px;
          background: var(--primary-pink);
          border: 4px solid var(--pixel-border-color);
          margin-top: -4px;
          box-shadow: 
            inset 0 6px 0 var(--primary-pink-hover),
            inset 36px 0 0 var(--accent-pink),
            inset 48px 0 0 var(--pastel-yellow),
            inset 60px 0 0 var(--pastel-yellow),
            inset 72px 0 0 var(--accent-pink);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .gift-label {
          font-family: var(--font-heading);
          font-size: 8px;
          background-color: var(--pastel-cream);
          border: 2px solid var(--pixel-border-color);
          padding: 4px 8px;
          color: var(--pixel-border-color);
          box-shadow: 2px 2px 0 rgba(0,0,0,0.15);
          white-space: nowrap;
          pointer-events: none;
        }

        /* Opened State */
        .gift-box-wrapper.opened .gift-lid-container {
          transform: translateY(-80px) rotate(45deg) translateX(40px);
          opacity: 0;
        }

        .gift-box-wrapper.opened {
          cursor: default;
        }

        /* Card Slide-Up styling */
        .gift-card-reveal {
          position: absolute;
          top: 40px;
          width: 100%;
          max-width: 450px;
          z-index: 15;
          animation: cardSlideUp 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.2);
        }

        @keyframes cardSlideUp {
          0% { transform: translateY(120px) scale(0.7); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }

        .revealed-card {
          background-color: var(--pastel-cream);
          padding: 30px;
          text-align: center;
          box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.1);
        }

        .revealed-header {
          font-family: var(--font-heading);
          font-size: 16px;
          color: var(--accent-pink);
          margin-bottom: 20px;
          text-shadow: 2px 2px 0 var(--pastel-purple);
        }

        .revealed-message {
          font-family: var(--font-body);
          font-size: 18px;
          font-weight: 500;
          line-height: 1.6;
          color: var(--pixel-border-color);
          margin-bottom: 20px;
        }

        .card-decor {
          font-size: 20px;
        }

        @media (max-width: 600px) {
          .gift-interactive-area {
            height: 420px;
          }
          .gift-card-reveal {
            max-width: 90%;
          }
          .revealed-card {
            padding: 20px;
          }
          .revealed-message {
            font-size: 15px;
          }
        }
      `}} />
    </section>
  );
}
