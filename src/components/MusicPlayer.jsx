import React, { useState, useEffect, useRef } from 'react';
import { CONFIG } from '../config';
import { playClickSound } from '../utils/sound';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [trackName, setTrackName] = useState(CONFIG.music.title);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create audio instance
    const audio = new Audio(CONFIG.music.src);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Browser Autoplay Policy: Listen for first interaction to attempt playback
    const startAudioOnInteraction = () => {
      audio.play()
        .then(() => {
          setIsPlaying(true);
          cleanupEvents();
        })
        .catch((err) => {
          console.log("Autoplay waiting for user gesture:", err.message);
        });
    };

    const cleanupEvents = () => {
      window.removeEventListener('click', startAudioOnInteraction);
      window.removeEventListener('scroll', startAudioOnInteraction);
      window.removeEventListener('keydown', startAudioOnInteraction);
    };

    window.addEventListener('click', startAudioOnInteraction);
    window.addEventListener('scroll', startAudioOnInteraction);
    window.addEventListener('keydown', startAudioOnInteraction);

    return () => {
      cleanupEvents();
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Sync volume level
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    playClickSound();
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Failed to play:", err));
    }
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  return (
    <div className="music-player-container">
      <div className="pixel-border-purple music-box">
        <div className="music-icon-8bit">
          <svg width="24" height="24" viewBox="0 0 8 8" fill="currentColor">
            {/* 8-bit Music Note Icon */}
            <rect x="4" y="1" width="3" height="1" />
            <rect x="4" y="2" width="1" height="3" />
            <rect x="6" y="2" width="1" height="3" />
            <rect x="2" y="4" width="3" height="1" />
            <rect x="1" y="5" width="2" height="2" />
            <rect x="5" y="5" width="2" height="2" />
          </svg>
        </div>
        <div className="music-details">
          <div className="track-scroll-container">
            <span className="track-title">{trackName}</span>
          </div>
          <div className="music-controls">
            <button className="ctrl-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
              {isPlaying ? (
                // 8-bit Pause symbol
                <svg width="14" height="14" viewBox="0 0 8 8" fill="currentColor">
                  <rect x="1" y="1" width="2" height="6" />
                  <rect x="5" y="1" width="2" height="6" />
                </svg>
              ) : (
                // 8-bit Play symbol
                <svg width="14" height="14" viewBox="0 0 8 8" fill="currentColor">
                  <rect x="1" y="1" width="2" height="6" />
                  <rect x="3" y="2" width="2" height="4" />
                  <rect x="5" y="3" width="2" height="2" />
                </svg>
              )}
            </button>
            
            <div className="volume-slider-container">
              <span className="vol-icon">
                <svg width="14" height="14" viewBox="0 0 8 8" fill="currentColor">
                  <rect x="1" y="2" width="2" height="4" />
                  <rect x="3" y="1" width="1" height="6" />
                  <rect x="4" y="0" width="1" height="8" />
                  {volume > 0 ? (
                    <>
                      <rect x="6" y="2" width="1" height="4" />
                      <rect x="7" y="3" width="1" height="2" />
                    </>
                  ) : (
                    <rect x="6" y="3" width="2" height="2" fill="#7c4a55" opacity="0.3"/>
                  )}
                </svg>
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="pixel-volume-slider"
              />
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .music-player-container {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 100;
          max-width: 300px;
          width: calc(100% - 40px);
        }
        .music-box {
          display: flex;
          align-items: center;
          padding: 10px 14px;
          gap: 12px;
          background: var(--pastel-purple);
        }
        .music-icon-8bit {
          flex-shrink: 0;
          color: var(--pixel-border-color);
          animation: bounceSlow 2s infinite ease-in-out;
        }
        .music-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex-grow: 1;
          overflow: hidden;
        }
        .track-scroll-container {
          overflow: hidden;
          white-space: nowrap;
          width: 100%;
        }
        .track-title {
          display: inline-block;
          font-size: 11px;
          font-family: var(--font-heading);
          color: var(--pixel-border-color);
          animation: textScroll 10s linear infinite;
        }
        .music-controls {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 2px;
        }
        .ctrl-btn {
          background: var(--pastel-yellow);
          border: 2px solid var(--pixel-border-color);
          box-shadow: 2px 2px 0 var(--pixel-border-color);
          color: var(--pixel-border-color);
          cursor: pointer;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          image-rendering: pixelated;
        }
        .ctrl-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 0px 0px 0 var(--pixel-border-color);
        }
        .volume-slider-container {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-grow: 1;
        }
        .vol-icon {
          color: var(--pixel-border-color);
          display: flex;
          align-items: center;
        }
        .pixel-volume-slider {
          -webkit-appearance: none;
          appearance: none;
          background: var(--pastel-cream);
          border: 2px solid var(--pixel-border-color);
          height: 10px;
          width: 100%;
          outline: none;
        }
        .pixel-volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 8px;
          height: 12px;
          background: var(--accent-pink);
          border: 2px solid var(--pixel-border-color);
          cursor: pointer;
        }
        .pixel-volume-slider::-moz-range-thumb {
          width: 8px;
          height: 12px;
          background: var(--accent-pink);
          border: 2px solid var(--pixel-border-color);
          cursor: pointer;
        }

        @keyframes textScroll {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}} />
    </div>
  );
}
