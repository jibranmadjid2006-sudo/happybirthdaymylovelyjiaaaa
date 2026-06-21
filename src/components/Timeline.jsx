import React from 'react';
import { CONFIG } from '../config';

const getIcon = (type) => {
  const props = { width: "20", height: "20", fill: "currentColor" };
  switch (type) {
    case 'heart':
      return (
        <svg {...props} viewBox="0 0 8 8">
          <rect x="2" y="1" width="1" height="1" />
          <rect x="5" y="1" width="1" height="1" />
          <rect x="1" y="2" width="3" height="1" />
          <rect x="4" y="2" width="3" height="1" />
          <rect x="1" y="3" width="6" height="1" />
          <rect x="2" y="4" width="5" height="1" />
          <rect x="3" y="5" width="3" height="1" />
          <rect x="4" y="6" width="1" height="1" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...props} viewBox="0 0 8 8">
          <rect x="3" y="1" width="2" height="1" />
          <rect x="2" y="2" width="4" height="1" />
          <rect x="1" y="3" width="6" height="1" />
          <rect x="2" y="4" width="4" height="1" />
          <rect x="3" y="5" width="2" height="1" />
        </svg>
      );
    case 'star':
      return (
        <svg {...props} viewBox="0 0 8 8">
          <rect x="3" y="0" width="2" height="1" />
          <rect x="3" y="1" width="2" height="1" />
          <rect x="0" y="2" width="8" height="1" />
          <rect x="1" y="3" width="6" height="1" />
          <rect x="2" y="4" width="4" height="1" />
          <rect x="2" y="5" width="4" height="1" />
          <rect x="1" y="6" width="2" height="1" />
          <rect x="5" y="6" width="2" height="1" />
          <rect x="0" y="7" width="1" height="1" />
          <rect x="7" y="7" width="1" height="1" />
        </svg>
      );
    case 'cake':
      return (
        <svg {...props} viewBox="0 0 8 8">
          <rect x="3" y="0" width="2" height="1" />
          <rect x="3" y="1" width="2" height="1" />
          <rect x="1" y="2" width="6" height="1" />
          <rect x="1" y="3" width="6" height="2" />
          <rect x="0" y="5" width="8" height="3" />
        </svg>
      );
    default:
      return (
        <svg {...props} viewBox="0 0 8 8">
          <rect x="2" y="2" width="4" height="4" />
        </svg>
      );
  }
};

export default function Timeline() {
  return (
    <section id="timeline-section" className="timeline-section">
      <div className="container">
        <h2 className="section-title">Our Story Timeline 🗺️</h2>
        
        <div className="timeline-container">
          {/* Central vertical line */}
          <div className="timeline-line"></div>
          
          {CONFIG.timeline.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div 
                key={index} 
                className={`timeline-item ${isLeft ? 'left-item' : 'right-item'}`}
              >
                {/* Node Point */}
                <div className="timeline-node pixel-border-pink">
                  <div className="node-icon">
                    {getIcon(event.iconType)}
                  </div>
                </div>
                
                {/* Event Card */}
                <div className="timeline-content-wrapper">
                  <div className="pixel-border-cream timeline-card">
                    <span className="event-date">{event.date}</span>
                    <h3 className="event-title">{event.title}</h3>
                    <p className="event-description">{event.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .timeline-section {
          background-color: var(--pastel-cream);
          overflow: hidden;
        }

        .timeline-container {
          position: relative;
          max-width: 900px;
          margin: 60px auto 0;
          padding: 20px 0;
        }

        /* Central line */
        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 8px;
          background-color: var(--pixel-border-color);
          transform: translateX(-50%);
          box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.05);
        }

        .timeline-item {
          display: flex;
          align-items: center;
          margin-bottom: 60px;
          width: 100%;
          position: relative;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }

        /* Side content layout */
        .timeline-content-wrapper {
          width: 45%;
        }

        .left-item {
          justify-content: flex-start;
        }

        .right-item {
          justify-content: flex-end;
        }

        .left-item .timeline-content-wrapper {
          text-align: right;
        }

        .right-item .timeline-content-wrapper {
          text-align: left;
        }

        /* Timeline Card */
        .timeline-card {
          background: #ffffff;
          padding: 24px;
          display: inline-block;
          width: 100%;
          transition: transform 0.2s;
        }

        .timeline-card:hover {
          transform: translateY(-4px);
        }

        .event-date {
          display: inline-block;
          font-family: var(--font-heading);
          font-size: 10px;
          color: var(--accent-pink);
          background-color: var(--pastel-purple);
          padding: 4px 8px;
          border: 2px solid var(--pixel-border-color);
          margin-bottom: 12px;
        }

        .event-title {
          font-family: var(--font-heading);
          font-size: 14px;
          color: var(--pixel-border-color);
          margin-bottom: 10px;
        }

        .event-description {
          font-family: var(--font-body);
          font-size: 16px;
          color: var(--pixel-border-color);
          line-height: 1.5;
          font-weight: 500;
        }

        /* Node icon styling */
        .timeline-node {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 40px;
          height: 40px;
          border-radius: 0;
          background: var(--primary-pink);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          box-shadow: 0 4px 0 var(--pixel-border-color);
        }

        .node-icon {
          color: var(--pixel-border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Responsive timeline */
        @media (max-width: 768px) {
          .timeline-line {
            left: 24px;
            transform: none;
          }
          
          .timeline-item {
            flex-direction: row !important;
            justify-content: flex-start !important;
            padding-left: 60px;
            margin-bottom: 40px;
          }
          
          .timeline-content-wrapper {
            width: 100%;
            text-align: left !important;
          }
          
          .timeline-node {
            left: 24px;
            transform: translateX(-50%);
          }
        }
      `}} />
    </section>
  );
}
