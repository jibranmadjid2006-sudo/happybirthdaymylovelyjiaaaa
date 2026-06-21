import React from 'react';
import { CONFIG } from '../config';
import { playClickSound } from '../utils/sound';

export default function Hero() {
  const handleStart = () => {
    playClickSound();
    const nextSection = document.getElementById('gallery-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="pixel-border-pink hero-box bounce-slow">
          <div className="hero-decorations">
            <span className="decor-heart left">💖</span>
            <span className="decor-star right">⭐</span>
          </div>
          
          <h1 className="hero-title">{CONFIG.hero.title}</h1>
          <p className="hero-subtitle">{CONFIG.hero.message}</p>
          
          <div className="hero-action">
            <button className="pixel-btn pixel-btn-pink shake-hover" onClick={handleStart}>
              {CONFIG.hero.buttonText}
            </button>
          </div>

          <div className="hero-decorations-bottom">
            <span className="decor-star-small left">⭐</span>
            <span className="decor-heart-small right">💝</span>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hero-section {
          background: linear-gradient(180deg, var(--pastel-cream) 0%, var(--pastel-purple) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          text-align: center;
          position: relative;
        }

        .hero-container {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          z-index: 10;
        }

        .hero-box {
          max-width: 700px;
          width: 100%;
          padding: 50px 30px;
          background: var(--primary-pink);
          position: relative;
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: 28px;
          color: var(--pixel-border-color);
          line-height: 1.6;
          margin-bottom: 24px;
          text-shadow: 3px 3px 0 var(--pastel-cream);
          word-break: break-word;
        }

        .hero-subtitle {
          font-family: var(--font-body);
          font-size: 20px;
          color: var(--pixel-border-color);
          line-height: 1.6;
          margin-bottom: 36px;
          font-weight: 500;
        }

        .hero-action {
          display: flex;
          justify-content: center;
        }

        /* Cute decorative elements positioning */
        .hero-decorations, .hero-decorations-bottom {
          position: absolute;
          width: calc(100% - 20px);
          display: flex;
          justify-content: space-between;
          pointer-events: none;
          font-size: 24px;
        }

        .hero-decorations {
          top: 15px;
          left: 10px;
        }

        .hero-decorations-bottom {
          bottom: 15px;
          left: 10px;
        }

        .decor-heart, .decor-star, .decor-star-small, .decor-heart-small {
          display: inline-block;
          animation: floatEffect 2s infinite ease-in-out;
        }

        .decor-star { animation-delay: 0.5s; }
        .decor-star-small { animation-delay: 1s; }
        .decor-heart-small { animation-delay: 1.5s; }

        @keyframes floatEffect {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-5px) scale(1.1); }
        }

        /* Responsive fonts */
        @media (max-width: 600px) {
          .hero-title {
            font-size: 18px;
            line-height: 1.8;
          }
          .hero-subtitle {
            font-size: 16px;
          }
          .hero-box {
            padding: 35px 20px;
          }
          .pixel-btn {
            font-size: 11px;
            padding: 10px 18px;
          }
        }
      `}} />
    </section>
  );
}
