import React, { useState } from 'react';
import { CONFIG } from '../config';
import { playClickSound } from '../utils/sound';
import envelopeSfx from '../assets/envelope.mp3';

const envelopeAudio = new Audio(envelopeSfx);

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleEnvelope = () => {
    playClickSound();
    if (!isOpen) {
      envelopeAudio.currentTime = 0;
      envelopeAudio.play().catch(() => {});
      setTimeout(() => {
        envelopeAudio.pause();
        envelopeAudio.currentTime = 0;
      }, 1000);
    }
    setIsOpen(!isOpen);
  };

  return (
    <section id="letter-section" className="letter-section">
      <div className="container letter-container">
        <h2 className="section-title">A Message For You 💌</h2>
        
        <p className="letter-helper-text">
          {isOpen ? "Klik amplop untuk menutupnya kembali..." : "Klik amplop di bawah ini untuk membuka surat..."}
        </p>

        <div className={`envelope-wrapper ${isOpen ? 'open' : ''}`} onClick={toggleEnvelope}>
          {/* Main Envelope Body */}
          <div className="envelope">
            {/* Top flap */}
            <div className="flap"></div>
            
            {/* Front pockets */}
            <div className="pocket"></div>
            
            {/* Letter insert */}
            <div className="letter">
              <div className="letter-paper">
                <h3 className="letter-title">{CONFIG.loveLetter.letterTitle}</h3>
                <div className="letter-content">
                  {CONFIG.loveLetter.paragraphs.map((para, index) => (
                    <p key={index} className="letter-paragraph">
                      {para.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i < para.split('\n').length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Heart Seal Sticker */}
            <div className="envelope-seal">
              <svg width="24" height="24" viewBox="0 0 8 8" fill="currentColor">
                <rect x="2" y="1" width="1" height="1" />
                <rect x="5" y="1" width="1" height="1" />
                <rect x="1" y="2" width="3" height="1" />
                <rect x="4" y="2" width="3" height="1" />
                <rect x="1" y="3" width="6" height="1" />
                <rect x="2" y="4" width="5" height="1" />
                <rect x="3" y="5" width="3" height="1" />
                <rect x="4" y="6" width="1" height="1" />
              </svg>
            </div>
            
            {/* Envelope label text */}
            <div className="envelope-label">
              <span>{CONFIG.loveLetter.envelopeTitle}</span>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .letter-section {
          background: linear-gradient(180deg, var(--pastel-purple) 0%, var(--pastel-cream) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .letter-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .letter-helper-text {
          font-family: var(--font-body);
          font-size: 16px;
          margin-bottom: 40px;
          font-weight: 500;
          color: var(--pixel-border-color);
          text-align: center;
        }

        /* 3D Envelope container */
        .envelope-wrapper {
          position: relative;
          width: 320px;
          height: 220px;
          cursor: pointer;
          margin: 80px 0;
          perspective: 1000px;
        }

        .envelope {
          position: relative;
          width: 100%;
          height: 100%;
          background: var(--accent-pink);
          border: 4px solid var(--pixel-border-color);
          box-shadow: 0 8px 0 rgba(0, 0, 0, 0.1);
        }

        /* Flap of the envelope */
        .flap {
          position: absolute;
          top: -4px;
          left: -4px;
          width: calc(100% + 8px);
          height: 0;
          border-left: 156px solid transparent;
          border-right: 156px solid transparent;
          border-top: 110px solid var(--accent-pink);
          border-bottom: 0 solid transparent;
          z-index: 5;
          transform-origin: top;
          transition: transform 0.4s ease-in-out, border-top-color 0.4s;
          /* Filter border for retro pixel art line */
          filter: drop-shadow(0px -4px 0px var(--pixel-border-color))
                  drop-shadow(4px 0px 0px var(--pixel-border-color))
                  drop-shadow(-4px 0px 0px var(--pixel-border-color));
        }

        /* Front pocket shapes covering the letter when closed */
        .pocket {
          position: absolute;
          bottom: -4px;
          left: -4px;
          width: calc(100% + 8px);
          height: calc(100% + 8px);
          background: transparent;
          border-left: 156px solid var(--primary-pink);
          border-right: 156px solid var(--primary-pink);
          border-bottom: 110px solid var(--primary-pink-hover);
          border-top: 110px solid transparent;
          z-index: 4;
          filter: drop-shadow(0px 4px 0px var(--pixel-border-color))
                  drop-shadow(4px 0px 0px var(--pixel-border-color))
                  drop-shadow(-4px 0px 0px var(--pixel-border-color));
        }

        /* The actual letter paper sliding up */
        .letter {
          position: absolute;
          top: 10px;
          left: 15px;
          width: 290px;
          height: 200px;
          background: var(--pastel-cream);
          border: 4px solid var(--pixel-border-color);
          z-index: 3;
          transition: transform 0.5s ease-in-out, height 0.5s ease-in-out;
          transform: translateY(0);
          overflow: hidden;
          padding: 10px;
        }

        .letter-paper {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow-y: auto;
          /* Hide scrollbar but keep scrollable */
          scrollbar-width: none; 
        }

        .letter-paper::-webkit-scrollbar {
          display: none; 
        }

        .letter-title {
          font-family: var(--font-heading);
          font-size: 12px;
          color: var(--pixel-border-color);
          border-bottom: 3px dashed var(--primary-pink);
          padding-bottom: 6px;
          text-align: center;
        }

        .letter-content {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--pixel-border-color);
          line-height: 1.5;
          text-align: left;
        }

        .letter-paragraph {
          margin-bottom: 12px;
          font-weight: 500;
        }

        /* 8-bit Heart Seal Sticker */
        .envelope-seal {
          position: absolute;
          top: 96px;
          left: 50%;
          transform: translateX(-50%);
          color: var(--accent-pink);
          z-index: 6;
          transition: transform 0.4s ease-in-out, opacity 0.3s;
          filter: drop-shadow(2px 2px 0 var(--pixel-border-color)) 
                  drop-shadow(-2px -2px 0 var(--pixel-border-color)) 
                  drop-shadow(2px -2px 0 var(--pixel-border-color)) 
                  drop-shadow(-2px 2px 0 var(--pixel-border-color));
          animation: bounceSlow 2s infinite ease-in-out;
        }

        .envelope-label {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          font-family: var(--font-heading);
          font-size: 10px;
          color: var(--pixel-border-color);
          z-index: 6;
          background-color: var(--pastel-yellow);
          padding: 6px 12px;
          border: 2px solid var(--pixel-border-color);
          box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.15);
          pointer-events: none;
        }

        /* Open State classes */
        .envelope-wrapper.open .flap {
          transform: rotateX(180deg);
          z-index: 2; /* behind the letter now */
          border-top-color: var(--primary-pink); /* lighter interior colors */
        }

        .envelope-wrapper.open .letter {
          transform: translateY(-160px);
          height: 320px;
          z-index: 4; /* slides in front */
          box-shadow: 0 10px 0 rgba(0, 0, 0, 0.1);
        }

        .envelope-wrapper.open .envelope-seal {
          transform: translateX(-50%) translateY(20px) scale(0);
          opacity: 0;
          pointer-events: none;
        }

        @media (max-width: 600px) {
          .envelope-wrapper {
            transform: scale(0.9);
            margin: 60px 0;
          }
          
          .envelope-wrapper.open .letter {
            transform: translateY(-130px);
            height: 280px;
          }
        }
      `}} />
    </section>
  );
}
