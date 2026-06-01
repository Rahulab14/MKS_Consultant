'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music, Disc, MoreVertical, Heart } from 'lucide-react';

export default function MusicSquareGrid() {
  const [activeCard, setActiveCard] = useState(null);

  const cards = [
    { id: 1, title: 'Deep Resonance', genre: 'Ambient' },
    { id: 2, title: 'Cyber Pulse', genre: 'Techno' },
    { id: 3, title: 'Lofi Archive', genre: 'Chill' },
    { id: 4, title: 'Acoustic Drift', genre: 'Folk' },
  ];

  return (
    <div className="square-grid">
      {cards.map((card) => (
        <motion.div
          key={card.id}
          whileHover={{ y: -10, scale: 1.02 }}
          className={`music-card ${activeCard === card.id ? 'active' : ''}`}
          onClick={() => setActiveCard(activeCard === card.id ? null : card.id)}
        >
          <div className="card-header">
            <Heart size={16} />
            <MoreVertical size={16} />
          </div>

          <div className="visual-core">
            <motion.div
              animate={{ rotate: activeCard === card.id ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="rotating-disc"
            >
              <Disc size={50} strokeWidth={1} />
            </motion.div>
          </div>

          <div className="card-meta">
            <h4>{card.title}</h4>
            <p>{card.genre}</p>
          </div>

          <div className="card-controls">
            <div className="play-trigger">
              {activeCard === card.id ? <Pause size={24} /> : <Play size={24} />}
            </div>
          </div>
        </motion.div>
      ))}

      <style jsx>{`
        .square-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          max-width: 700px;
        }
        .music-card {
          width: 280px;
          height: 280px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          cursor: pointer;
          transition: 0.3s;
          color: white;
        }
        .music-card.active { border-color: #D2B48C; background: rgba(210, 180, 140, 0.08); }
        .card-header { display: flex; justify-content: space-between; opacity: 0.5; color: #D2B48C; }
        .visual-core { display: flex; align-items: center; justify-content: center; flex: 1; color: #D2B48C; }
        .card-meta h4 { margin: 0; font-size: 1rem; }
        .card-meta p { font-size: 0.6rem; opacity: 0.5; margin-top: 4px; letter-spacing: 2px; }
        .play-trigger { opacity: 0.8; }
      `}</style>
    </div>
  );
}