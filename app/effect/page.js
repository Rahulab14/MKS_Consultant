'use client';

import React from 'react';
import SplashCursor from '../components/SplashCourser'; // Ensure path is correct

const HomePage = () => {
  // We no longer need the complex physics engine for the mask
  // because the "ball" is gone. The SplashCursor handles its own mouse tracking.

  // Shared Content Layout (Dark Theme Only)
  const ContentLayout = () => (
    <div className="layout-container theme-dark">
      <nav className="nav">
        <div className="logo">CAPPEN</div>
        <div className="nav-links">
          <span>Works</span>
          <span>About</span>
          <span>Updates</span>
        </div>
        <div className="cta">Start a Project</div>
      </nav>

      <main className="hero">
        <div className="desc">
          A multi-awarded digital studio crafting immersive & interactive experiences for global brands since 2006.
        </div>
        <div className="headline">
          <div className="row">BUILDING</div>
          <div className="row indent">TOMORROW</div>
          <div className="row flex-center">
            <span>FOR</span>
            {/* Standard Torus Image */}
            <div className="torus-img"></div>
            <span>TODAY</span>
          </div>
        </div>
      </main>

      <footer className="footer-stripes">
        <div className="line thin"></div>
        <div className="line med"></div>
        <div className="line thick"></div>
      </footer>
    </div>
  );

  return (
    <div className="page-wrapper">
      <style jsx global>{`
        /* --- RESET & BASE --- */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          background: #000; 
          font-family: 'Inter', sans-serif; 
          overflow: hidden; 
          width: 100vw; height: 100vh;
        }

        .page-wrapper { position: relative; width: 100%; height: 100%; }

        /* --- LAYOUT --- */
        .layout-container {
          width: 100vw; height: 100vh;
          display: flex; flex-direction: column; justify-content: space-between;
          padding: 30px;
          position: relative; z-index: 1;
        }

        /* --- DARK THEME STYLING --- */
        .theme-dark { background: #000; color: #EAEAEA; }
        .theme-dark .line { background: #EAEAEA; }
        .theme-dark .torus-img { 
          background: #111; 
          border: 1px solid #333; 
          width: 17vw; height: 11vw; border-radius: 50%;
        }

        /* --- UI ELEMENTS --- */
        .nav { display: flex; justify-content: space-between; font-weight: 800; font-size: 0.8rem; letter-spacing: 1px; text-transform: uppercase; }
        .nav-links { display: flex; gap: 40px; }
        .hero { flex-grow: 1; display: flex; flex-direction: column; justify-content: center; position: relative; padding-left: 2vw; }
        .desc { position: absolute; top: 0; right: 2vw; width: 250px; text-align: right; font-size: 0.9rem; line-height: 1.4; font-weight: 500; }
        .headline { font-size: 15.5vw; line-height: 0.82; font-weight: 900; text-transform: uppercase; letter-spacing: -0.04em; }
        .indent { margin-left: 28vw; }
        .flex-center { display: flex; align-items: center; margin-left: 12vw; gap: 2vw; margin-top: 1vh; }
        .footer-stripes { display: flex; flex-direction: column; gap: 1vh; width: 100%; }
        .line.thin { height: 0.8vh; }
        .line.med { height: 3vh; }
        .line.thick { height: 12vh; position: relative; }

        /* Cookie Banner */
        .cookie-float { position: absolute; bottom: 4vh; left: 50%; transform: translateX(-50%); background: #000; color: #fff; padding: 10px 20px; border: 1px solid #333; border-radius: 4px; z-index: 20; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; display: flex; gap: 15px; align-items: center; }
        .cookie-btn { background: #333; border: none; padding: 5px 10px; color: #fff; cursor: pointer; font-weight: 700; }

        @media (max-width: 768px) {
           .headline { font-size: 14vw; }
           .indent { margin-left: 5vw; }
        }
      `}</style>

      {/* 1. The Website Content (Dark Theme) */}
      <ContentLayout />

      {/* 2. The Ink Simulation (FULL SCREEN OVERLAY) */}
      {/* We position this absolute over the entire screen.
          pointerEvents: 'none' ensures you can still click links underneath.
          mixBlendMode: 'exclusion' makes the colors react coolly with the white text.
      */}
      <SplashCursor 
        style={{
           position: 'fixed',
           top: 0, left: 0,
           width: '100vw', 
           height: '100vh',
           zIndex: 10,
           pointerEvents: 'none',
           mixBlendMode: 'exclusion' 
        }}
      />

      <div className="cookie-float">
        <span>We use cookies — The digital kind 🍪</span>
        <button className="cookie-btn">OK</button>
      </div>

    </div>
  );
};

export default HomePage;