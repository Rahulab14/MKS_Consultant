"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useScroll, useTransform, useSpring, motion } from 'framer-motion';

// --- ICONS (From Home Page) ---
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
);
const VasthuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>;
const ArchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4 8 4v14"/><path d="M8 9l8 4"/><path d="M16 9l-8 4"/></svg>;
const FinanceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
const CommunityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const ConstructIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"/><path d="M6 22v-8"/><path d="M10 22V8"/><path d="M14 22v-8"/><path d="M18 22V4l-4-3-4 3v18"/></svg>;
const EduIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

/* --- STYLES (Merged) --- */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

  :root {
    --c-bg: #0B0B0C;
    --font-serif: "Times New Roman", serif;
    --font-sans: "Helvetica Neue", Arial, sans-serif;
    --font-poppins: 'Poppins', sans-serif;
  }

  body, html {
    margin: 0;
    padding: 0;
    background-color: var(--c-bg);
    font-family: var(--font-poppins);
  }

  /* --- VIDEO SCROLL CONTAINER --- */
  .video-section {
    height: 400vh; /* Scroll length */
    position: relative;
    background-color: var(--c-bg);
  }

  .sticky-wrapper {
    position: sticky;
    top: 0;
    height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    /* overflow: hidden;  <-- REMOVED TO ALLOW MEGA MENU TO SHOW */
  }

  .video-container {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 1; /* Lowest layer */
    filter: contrast(110%) brightness(0.9);
  }

  /* --- UI OVERLAY LAYER (HOME PAGE) --- */
  .ui-layer {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100vh;
    z-index: 100; /* Top layer */
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  /* --- VIDEO TEXT LAYER (INNOVATION) --- */
  .title-overlay {
    position: relative;
    transform: translate(-50%, -50%);
    z-index: 50; /* Middle layer */
    text-align: center;
    pointer-events: none;
    mix-blend-mode: overlay;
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

  /* --- HOME PAGE HEADER STYLES --- */
  .header {
    width: 95%;
    max-width: 1400px;
    margin: 30px auto 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    position: relative;
    z-index: 1000; /* Ensure header is high */
  }

  .logo-container {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    pointer-events: auto;
  }

  .logo-img { height: 32px; width: auto; }
  .logo-img1 { height: 22px; width: auto; }

  .logo-text {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: white;
  }

  .nav {
    display: flex;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    padding: 8px 32px;
    border-radius: 50px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    pointer-events: auto; /* Explicitly allow clicks */
    z-index: 50;
  }
  
  .nav-links {
    display: flex;
    gap: 40px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nav-item { position: relative; }

  .nav-item > a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.5px;
    transition: color 0.3s ease;
    text-transform: uppercase;
    padding: 12px 0;
    display: block;
  }
  
  .nav-item > a:hover { color: white; }

  /* MEGA MENU */
  .mega-menu {
    position: absolute;
    top: 100%; 
    left: 50%;
    transform: translateX(-50%) translateY(30px) scale(0.95);
    width: 900px;
    background: rgba(10, 10, 10, 0.6); 
    backdrop-filter: blur(30px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    border-radius: 24px;
    padding: 30px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    opacity: 0;
    visibility: hidden;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 2000; /* Very high Z-index */
    margin-top: 15px;
    pointer-events: auto; /* CRITICAL: Allows interaction */
  }

  .mega-menu::before {
    content: '';
    position: absolute;
    top: -20px;
    left: 0;
    width: 100%;
    height: 20px;
    background: transparent;
  }

  .nav-item:hover .mega-menu {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0) scale(1);
  }

  .service-link {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 20px;
    border-radius: 16px;
    text-decoration: none;
    color: white;
    transition: all 0.3s ease;
    background: transparent;
    border: 1px solid transparent;
    cursor: pointer;
  }

  .service-link:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
  }

  .service-icon {
    width: 44px;
    height: 44px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(255, 255, 255, 0.8);
    transition: all 0.3s ease;
    flex-shrink: 0;
  }

  .service-link:hover .service-icon {
    background: white;
    color: black;
    border-color: white;
  }

  .service-content {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .service-name { font-size: 14px; font-weight: 600; color: white; }
  .service-desc { font-size: 11px; color: rgba(255, 255, 255, 0.5); line-height: 1.4; }
  .service-link:hover .service-desc { color: rgba(255, 255, 255, 0.8); }

  /* HEADER RIGHT */
  .header-right {
    display: flex;
    align-items: center;
    gap: 20px;
    pointer-events: auto;
  }
  
  .app-links {
    display: flex;
    align-items: center;
    gap: 12px;
    color: rgba(255, 255, 255, 0.8);
    border-right: 1px solid rgba(255,255,255,0.2);
    padding-right: 20px;
    transition: opacity 0.3s ease, width 0.3s ease;
  }
  
  .app-links.hidden {
    opacity: 0;
    width: 0;
    padding: 0;
    overflow: hidden;
    border: none;
  }
  
  .app-links span { font-size: 13px; font-weight: 500; white-space: nowrap; }

  .app-icons-wrapper {
    display: flex;
    gap: 10px;
    cursor: pointer;
    position: relative;
    transition: transform 0.2s;
  }
  .app-icons-wrapper:hover { transform: scale(1.1); }

  .tooltip {
    visibility: hidden;
    background-color: #ffffff;
    color: #292929;
    text-align: center;
    padding: 5px 10px;
    border-radius: 6px;
    position: absolute;
    bottom: 125%;
    left: 50%;
    transform: translateX(-50%);
    opacity: 0;
    transition: opacity 0.3s;
    font-size: 11px;
    white-space: nowrap;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  }
  .app-icons-wrapper:hover .tooltip { visibility: visible; opacity: 1; }
  .tooltip::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 50%;
    margin-left: -5px;
    border-width: 5px;
    border-style: solid;
    border-color: #ffffff transparent transparent transparent;
  }

  .header-search-icon {
    padding: 10px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.3s;
  }
  .header-search-icon:hover { background: rgba(255, 255, 255, 0.2); }

  .search-input-container {
    display: flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    border-radius: 50px;
    padding: 5px 15px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    width: 0;
    opacity: 0;
    overflow: hidden;
    transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
  }

  .search-input-container.open { width: 250px; opacity: 1; margin-right: 10px; }

  .search-input {
    background: transparent;
    border: none;
    color: white;
    font-size: 13px;
    outline: none;
    width: 100%;
    padding: 5px;
    font-family: 'Poppins', sans-serif;
  }
  .search-input::placeholder { color: rgba(255, 255, 255, 0.6); }

  .close-search {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.7;
    padding: 5px;
  }
  .close-search:hover { opacity: 1; }

  .book-now-btn {
    background-color: white;
    color: black;
    border: none;
    padding: 12px 28px;
    border-radius: 50px;
    font-weight: 600;
    cursor: pointer;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    transition: transform 0.2s, box-shadow 0.3s;
    white-space: nowrap;
    box-shadow: 0 4px 15px rgba(255,255,255,0.15);
  }
  .book-now-btn:hover { transform: scale(1.05); box-shadow: 0 6px 20px rgba(255,255,255,0.3); }

  /* HERO CONTENT */
  .hero-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    max-width: 900px;
    width: 100%;
    padding: 20px;
    z-index: 10;
    pointer-events: none; /* Let clicks pass through empty spaces */
  }

  .hero-content h1, .hero-content p {
     pointer-events: auto; /* Re-enable for text selection */
  }

  .hero-content h1 {
    font-size: clamp(42px, 6vw, 72px);
    font-weight: 600;
    margin: 0 0 24px 0;
    line-height: 1.1;
    letter-spacing: -1.5px;
    color: #ffffff;
    text-shadow: 0 10px 30px rgba(0,0,0,0.5);
  }

  .hero-content p {
    font-size: 18px;
    font-weight: 300;
    max-width: 580px;
    margin: 0 auto;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.85);
    letter-spacing: 0.5px;
  }

  /* SCROLL DOWN */
  .scroll-down-container {
    position: absolute;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
    pointer-events: auto;
  }

  .scroll-image {
    width: 74px; 
    height: auto;
    margin-bottom: 10px;
    animation: bounce 2s infinite;
  }

  .scroll-arrows {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: -5px;
    opacity: 0.8;
  }
  
  .scroll-arrows svg { margin-bottom: -10px; }

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-15px); }
    60% { transform: translateY(-7px); }
  }

  @media (max-width: 1024px) {
    .nav { display: none; }
    .app-links { display: none; }
  }
`;

export default function IntegratedHero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Home Page Services Data
  const services = [
    { name: "Vasthu Plan", desc: "Harmonizing spaces with ancient science.", route: "/services/vasthu", icon: <VasthuIcon /> },
    { name: "Architectural Design", desc: "Blueprints for modern living.", route: "/services/architecture", icon: <ArchIcon /> },
    { name: "Financial Services", desc: "Smart investment & planning solutions.", route: "/services/financial", icon: <FinanceIcon /> },
    { name: "Communities", desc: "Building sustainable societies.", route: "/services/communities", icon: <CommunityIcon /> },
    { name: "Construction", desc: "Quality execution from base to roof.", route: "/services/construction", icon: <ConstructIcon /> },
    { name: "Education & Training", desc: "Empowering the next generation.", route: "/services/education", icon: <EduIcon /> },
  ];

  // 1. Track Scroll Progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 2. Smooth Scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    mass: 0.2,
  });

  // 3. UI HIDE ANIMATION (Immediate Fade Out)
  // Maps 0% -> 5% scroll to Opacity 1 -> 0
  const uiOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);
  const uiY = useTransform(smoothProgress, [0, 0.05], [0, -50]);
  
  // Disable clicks on UI when hidden (prevents clicking hidden nav)
  const uiPointerEvents = useTransform(smoothProgress, (value) => value > 0.05 ? 'none' : 'auto');

  // 4. INNOVATION TEXT ANIMATION (Appears later)
  const textOpacity = useTransform(smoothProgress, [0.15, 0.25, 0.65, 0.75], [0, 1, 1, 0]);
  const textScale = useTransform(smoothProgress, [0.15, 0.75], [0.95, 1.05]);

  // 5. Video Frame Sync
  useEffect(() => {
    let requestID;
    const updateVideoFrame = () => {
      const video = videoRef.current;
      if (video && video.readyState >= 2) { 
        const duration = Number.isNaN(video.duration) ? 10 : video.duration;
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
          
          {/* Background Video (Replaces Static Image) */}
          <video
            ref={videoRef}
            src="/Video Project 720p.mp4" 
            muted
            playsInline
            preload="auto"
            className="video-container"
          />

          {/* --- UI LAYER (HOME PAGE) --- 
              Fades out immediately on scroll via 'uiOpacity' 
          */}
          <motion.div 
            className="ui-layer"
            style={{ 
                opacity: uiOpacity, 
                y: uiY,
                pointerEvents: uiPointerEvents 
            }}
          >
             {/* Header */}
             <header className="header">
                <div className="logo-container">
                    <img src="/mkslogo.png" alt="MKS Logo" className="logo-img" />
                    <span className="logo-text">MKS CONSULTANT</span>
                </div>
                
                <nav className="nav">
                    <ul className="nav-links">
                        <li className="nav-item"><a href="#">Home</a></li>
                        <li className="nav-item"><a href="#">About</a></li>
                        <li className="nav-item">
                            <a href="#">Services</a>
                            <div className="mega-menu">
                                {services.map((service, index) => (
                                    <a key={index} href={service.route} className="service-link">
                                        <div className="service-icon">{service.icon}</div>
                                        <div className="service-content">
                                            <span className="service-name">{service.name}</span>
                                            <span className="service-desc">{service.desc}</span>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </li>
                        <li className="nav-item"><a href="#">Projects</a></li>
                        <li className="nav-item"><a href="#">Contact</a></li>
                    </ul>
                </nav>

                <div className="header-right">
                    <div className={`app-links ${isSearchOpen ? 'hidden' : ''}`}>
                        <span>Get App</span>
                        <div className="app-icons-wrapper">
                            <span className="tooltip">Available Soon</span>
                            <img src="/playstore.png" alt="Play Store" className="logo-img1" />
                        </div>
                    </div>

                    {isSearchOpen ? (
                        <div className="search-input-container open">
                            <input type="text" placeholder="Search..." className="search-input" autoFocus />
                            <div className="close-search" onClick={() => setIsSearchOpen(false)}>
                                <CloseIcon />
                            </div>
                        </div>
                    ) : (
                        <div className="header-search-icon" onClick={() => setIsSearchOpen(true)}>
                            <SearchIcon />
                        </div>
                    )}

                    <button className="book-now-btn">Consult Now</button>
                </div>
             </header>

             {/* Hero Content */}
             <main className="hero-content">
                <h1>Precision Engineering. <br /> Timeless Architecture.</h1>
                <p>Expert civil consultancy for residential & commercial projects. From concept to concrete, we deliver excellence.</p>
             </main>

             {/* Scroll Down Indicator */}
             <div className="scroll-down-container">
                <img src="/image copy.png" alt="Scroll" className="scroll-image" />
                <div className="scroll-arrows">
                    <ChevronDownIcon />
                    <ChevronDownIcon />
                </div>
             </div>
          </motion.div>

          {/* --- VIDEO OVERLAY TEXT (INNOVATION) --- 
              Appears AFTER the UI has faded out
          */}
          <motion.div 
            className="title-overlay"
            style={{ opacity: textOpacity, scale: textScale }} 
          >
            <h2 className="video-title">INNOVATION</h2>
            <span className="video-subtitle">Structural &middot; Excellence</span>
          </motion.div>

        </div>
      </section>
    </>
    
  );
    
}