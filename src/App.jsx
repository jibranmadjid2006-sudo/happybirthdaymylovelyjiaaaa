import React from 'react';
import PixelBackground from './components/PixelBackground';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Timeline from './components/Timeline';
import LoveLetter from './components/LoveLetter';
import SpecialGift from './components/SpecialGift';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="app-container">
      {/* 8-bit Floating Hearts Background */}
      <PixelBackground />

      {/* Hero Presentation */}
      <Hero />

      {/* Moments Photo Gallery Grid */}
      <Gallery />

      {/* Memory Timeline Road */}
      <Timeline />

      {/* Interactive Envelope Letter */}
      <LoveLetter />

      {/* Surprise Gift Box Confetti Burst */}
      <SpecialGift />

      {/* Gamified Retro Music Console */}
      <MusicPlayer />

      {/* Footer message */}
      <footer className="pixel-footer">
        <div className="container">
          <p className="footer-text">Made with ❤️ especially for you.</p>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        .app-container {
          position: relative;
          z-index: 1;
        }

        .pixel-footer {
          background-color: var(--pixel-border-color);
          color: var(--pastel-cream);
          padding: 30px 0;
          text-align: center;
          border-top: 4px solid var(--accent-pink);
          box-shadow: 0 -4px 0 var(--pixel-border-color);
          position: relative;
          z-index: 10;
        }

        .footer-text {
          font-family: var(--font-heading);
          font-size: 11px;
          line-height: 1.6;
        }

        @media (max-width: 600px) {
          .footer-text {
            font-size: 9px;
          }
        }
      `}} />
    </div>
  );
}
