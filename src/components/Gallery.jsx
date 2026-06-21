import React, { useState } from 'react';
import { CONFIG } from '../config';
import { playClickSound } from '../utils/sound';

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const openModal = (photo) => {
    playClickSound();
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    playClickSound();
    setSelectedPhoto(null);
  };

  return (
    <section id="gallery-section" className="gallery-section">
      <div className="container">
        <h2 className="section-title">Sweet Moments 📸</h2>
        
        <div className="gallery-grid">
          {CONFIG.gallery.map((photo) => (
            <div 
              key={photo.id} 
              className="photo-card-wrapper"
              onClick={() => openModal(photo)}
            >
              {/* Cute 8-bit paper tape effect */}
              <div className="pixel-tape"></div>
              
              <div className="pixel-border-pink photo-card">
                <div className="photo-inner-border">
                  <div className="photo-container">
                    <img 
                      src={photo.src} 
                      alt={`Memory ${photo.id}`} 
                      className="gallery-img"
                      onError={(e) => {
                        // Fallback placeholder image if not uploaded yet
                        e.target.src = `https://picsum.photos/400/400?random=${photo.id}`;
                      }}
                    />
                  </div>
                </div>
                <div className="photo-caption-preview">
                  <span>Memory #{photo.id} ❤️</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Retro Zoom Modal */}
      {selectedPhoto && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content-wrapper" onClick={(e) => e.stopPropagation()}>
            <div className="pixel-border-cream modal-box">
              <button className="modal-close-btn" onClick={closeModal}>
                <svg width="16" height="16" viewBox="0 0 8 8" fill="currentColor">
                  {/* 8-bit Close X Symbol */}
                  <rect x="1" y="1" width="1" height="1" />
                  <rect x="2" y="2" width="1" height="1" />
                  <rect x="3" y="3" width="2" height="2" />
                  <rect x="5" y="2" width="1" height="1" />
                  <rect x="6" y="1" width="1" height="1" />
                  
                  <rect x="1" y="6" width="1" height="1" />
                  <rect x="2" y="5" width="1" height="1" />
                  <rect x="5" y="5" width="1" height="1" />
                  <rect x="6" y="6" width="1" height="1" />
                </svg>
              </button>
              
              <div className="modal-photo-container">
                <img 
                  src={selectedPhoto.src} 
                  alt="Zoomed Memory" 
                  className="modal-img"
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/800/800?random=${selectedPhoto.id}`;
                  }}
                />
              </div>
              
              <div className="modal-caption-box">
                <p className="modal-caption-text">{selectedPhoto.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .gallery-section {
          background-color: var(--pastel-cream);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 40px;
          justify-items: center;
          margin-top: 40px;
        }

        .photo-card-wrapper {
          position: relative;
          padding-top: 15px;
          cursor: pointer;
          transition: transform 0.2s ease-in-out;
          width: 100%;
          max-width: 260px;
        }

        .photo-card-wrapper:hover {
          transform: translateY(-5px) scale(1.03) rotate(${Math.random() * 4 - 2}deg);
        }

        /* 8-bit tape design */
        .pixel-tape {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 70px;
          height: 16px;
          background-color: var(--pastel-yellow);
          border: 2px solid var(--pixel-border-color);
          box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.1);
          z-index: 2;
          opacity: 0.85;
        }

        .photo-card {
          background-color: var(--primary-pink);
          padding: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .photo-inner-border {
          border: 2px solid var(--pixel-border-color);
          background: #ffffff;
          padding: 6px;
          width: 100%;
        }

        .photo-container {
          aspect-ratio: 1 / 1;
          overflow: hidden;
          border: 2px solid var(--pixel-border-color);
          background-color: var(--pastel-cream);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: filter 0.3s;
        }

        .photo-card-wrapper:hover .gallery-img {
          filter: brightness(1.05);
        }

        .photo-caption-preview {
          margin-top: 12px;
          font-family: var(--font-heading);
          font-size: 11px;
          color: var(--pixel-border-color);
          text-align: center;
        }

        /* Modal Overlay styling */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(77, 45, 52, 0.6);
          backdrop-filter: blur(4px);
          z-index: 200;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .modal-content-wrapper {
          max-width: 500px;
          width: 100%;
          animation: modalAppear 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes modalAppear {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        .modal-box {
          background-color: var(--pastel-cream);
          padding: 24px;
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .modal-close-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          background: var(--primary-pink);
          border: 2px solid var(--pixel-border-color);
          color: var(--pixel-border-color);
          width: 28px;
          height: 28px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          box-shadow: 2px 2px 0 var(--pixel-border-color);
        }

        .modal-close-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 0px 0px 0 var(--pixel-border-color);
        }

        .modal-photo-container {
          border: 4px solid var(--pixel-border-color);
          background-color: #ffffff;
          overflow: hidden;
          width: 100%;
          aspect-ratio: 1/1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .modal-caption-box {
          border: 3px solid var(--pixel-border-color);
          background-color: var(--pastel-yellow);
          padding: 14px;
          box-shadow: inset 0 3px 0 rgba(255, 255, 255, 0.5);
        }

        .modal-caption-text {
          font-family: var(--font-body);
          font-size: 18px;
          font-weight: 500;
          line-height: 1.5;
          text-align: center;
          color: var(--pixel-border-color);
        }

        @media (max-width: 600px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .photo-card-wrapper {
            max-width: 100%;
          }
          .photo-card {
            padding: 8px;
          }
          .pixel-tape {
            width: 50px;
            height: 12px;
          }
          .modal-box {
            padding: 16px;
          }
        }
      `}} />
    </section>
  );
}
