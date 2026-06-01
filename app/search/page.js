"use client";

import React, { useRef, useEffect } from 'react';
import { useScroll, useTransform, useSpring, motion } from 'framer-motion';

/* --- STYLES (Scoped) --- */
const styles = `
  :root {
    --c-bg: #0B0B0C;
    --font-serif: "Times New Roman", serif;
    --font-sans: "Helvetica Neue", Arial, sans-serif;
  }

  .video-section {
    height: 400vh; /* Scroll length */
    position: relative;
    background-color: var(--c-bg);
    margin: 0;
    padding: 0;
  }

  .sticky-wrapper {
    position: sticky;
    top: 0;
    height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .video-container {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.7; 
    filter: contrast(110%) brightness(0.9);
  }

  .title-overlay {
    position: relative;
    z-index: 20;
    text-align: center;
    pointer-events: none;
    mix-blend-mode: overlay; /* Blends text with video highlights */
  }

  .video-title {
    font-size: 5rem;
    font-family: var(--font-serif);
    font-style: italic;
    letter-spacing: -0.02em;
    color: white;
    margin: 0;
    text-transform: uppercase;
    text-shadow: 0 10px 40px rgba(0,0,0,0.5);
  }

  .video-subtitle {
    font-family: var(--font-sans);
    font-size: 0.75rem;
    letter-spacing: 0.5em;
    color: rgba(255, 255, 255, 0.8);
    text-transform: uppercase;
    margin-top: 1rem;
    font-weight: 700;
    display: block;
  }

  @media (min-width: 768px) {
    .video-title { font-size: 12vw; }
    .video-subtitle { font-size: 0.9rem; }
  }
`;

export default function ScrollVideoSection() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  // 1. Track Scroll Progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 2. Smooth out the scroll for fluid animation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    mass: 0.2,
  });

  // 3. Animation Logic: 
  // Start Fading In at 25% -> Fully Visible at 35% -> Start Fading Out at 65% -> Gone by 75%
  const opacity = useTransform(smoothProgress, [0.25, 0.35, 0.65, 0.75], [0, 1, 1, 0]);
  
  // Scale effect strictly within the visibility window
  const scale = useTransform(smoothProgress, [0.25, 0.75], [0.95, 1.05]);

  // 4. Video Frame Sync Logic
  useEffect(() => {
    let requestID;
    const updateVideoFrame = () => {
      const video = videoRef.current;
      if (video && video.readyState >= 2) { 
        const duration = Number.isNaN(video.duration) ? 10 : video.duration;
        // Map scroll (0 to 1) to video duration
        video.currentTime = duration * smoothProgress.get();
      }
      requestID = requestAnimationFrame(updateVideoFrame);
    };

    requestID = requestAnimationFrame(updateVideoFrame);
    return () => cancelAnimationFrame(requestID);
  }, [smoothProgress]);

  return (
    <>
      <style>{styles}</style>
      <section ref={containerRef} className="video-section">
        <div className="sticky-wrapper">
          
          {/* Background Video */}
          <video
            ref={videoRef}
            src="/Video Project 720p.mp4" 
            muted
            playsInline
            preload="auto"
            className="video-container"
          />

          {/* Centered Single Word */}
          <motion.div 
            className="title-overlay"
            style={{ opacity, scale }} 
          >
            <h2 className="video-title">INNOVATION</h2>
            <span className="video-subtitle">Structural &middot; Excellence</span>
          </motion.div>

        </div>
      </section>
    </>
  );
}