'use client';

import React from 'react';
import ParticleSphere from '../components/ParticleSphere';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Volume2, Maximize, Music } from 'lucide-react';

export default function MusicWorldSpherePage() {
  const { scrollYProgress } = useScroll();
  
  // Dynamic Theme Colors
  const backgroundColor = useTransform(scrollYProgress, [0, 0.6], ['#020202', '#ffffff']);
  const textColor = useTransform(scrollYProgress, [0, 0.6], ['#D2B48C', '#000000']);
  const accentColor = useTransform(scrollYProgress, [0, 0.6], ['#ffffff', '#000000']);

  // Typography Motion
  const titleScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.4]);
  const titleY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.45, 0.6], [1, 1, 0]);

  return (
    <motion.main style={{ backgroundColor }} className="music-world-root">
      {/* 1. TOP NAVIGATION */}
      <nav className="glass-nav">
        <motion.div style={{ color: textColor }} className="nav-logo">
          KYMA // <span className="dim">2026 EDITION</span>
        </motion.div>
        <motion.div style={{ color: textColor }} className="nav-links">
          <span>LIBRARY</span>
          <span>MASTERING</span>
          <div className="status-pill">● LIVE ENGINE</div>
        </motion.div>
      </nav>

      {/* 2. PERSISTENT PARTICLE LAYER */}
      <div className="canvas-wrapper">
        <ParticleSphere scrollProgress={scrollYProgress} />
      </div>

      {/* 3. CENTERPIECE TITLES */}
     

      {/* 4. SCROLLABLE CONTENT SECTIONS (Each 100vh) */}
      <div className="viewport-sections">
        <section className="v-section"></section> {/* First section is empty for the hero */}
        
        <section className="v-section">
           <motion.div 
        style={{ color: textColor, scale: titleScale, y: titleY, opacity: titleOpacity }} 
        className="hero-centerpiece"
      >
        <h1 className="main-title">THE WORLD OF MUSIC</h1>
        <div className="sub-header">
          <div className="line"></div>
          <p>FEEL THE BEAT // EXPERIENCE THE BEYOND</p>
          <div className="line"></div>
        </div>
      </motion.div>
        </section>
      </div>

      {/* 5. GLASSMOPHISM PLAYER BAR */}
     

      <style jsx global>{`
        body { margin: 0; padding: 0; overflow-x: hidden; font-family: 'Inter', -apple-system, sans-serif; background: #020202; }
      `}</style>

      <style jsx>{`
        .music-world-root { width: 100vw; position: relative; }
        
        /* Navigation */
        .glass-nav { position: fixed; top: 0; left: 0; width: 100%; padding: 30px 60px; display: flex; justify-content: space-between; align-items: center; z-index: 100; box-sizing: border-box; }
        .nav-logo { font-weight: 900; letter-spacing: 5px; font-size: 0.8rem; }
        .dim { opacity: 0.4; font-weight: 400; }
        .nav-links { display: flex; align-items: center; gap: 40px; font-size: 0.65rem; font-weight: 700; letter-spacing: 2px; }
        .status-pill { border: 1px solid currentColor; padding: 6px 12px; border-radius: 50px; font-size: 0.6rem; }

        /* Background 3D Layer */
        .canvas-wrapper { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 5; pointer-events: none; }

        /* Hero Piece */
        .hero-centerpiece { position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; z-index: 10; pointer-events: none; }
        .main-title { left-margin: 20px; font-size: 7vw; line-height: 0.8; margin: 0; font-weight: 900; letter-spacing: 2px; }
        .sub-header { display: flex; align-items: center; gap: 20px; margin-top: 30px; }
        .sub-header p { font-size: 0.9rem; letter-spacing: 12px; font-weight: 300; margin: 0; }
        .line { width: 40px; height: 1px; background: currentColor; opacity: 0.3; }

        /* Viewport Flow */
        .viewport-sections { position: relative; z-index: 20; }
        .v-section { height: 100vh; width: 100%; display: flex; align-items: center; padding: 0 10%; box-sizing: border-box; }
        .reveal-box { max-width: 450px; border-left: 2px solid currentColor; padding-left: 40px; }
        .reveal-box.right { margin-left: auto; border-left: none; border-right: 2px solid currentColor; padding-left: 0; padding-right: 40px; text-align: right; }
        .count { font-size: 4rem; font-weight: 900; opacity: 0.1; display: block; margin-bottom: -10px; }
        .reveal-box h2 { font-size: 1.5rem; letter-spacing: 5px; margin-bottom: 20px; }
        .reveal-box p { font-size: 0.9rem; line-height: 1.8; opacity: 0.6; }

        /* Player Bar */
        .player-bar { position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%); width: 90%; height: 70px; border-radius: 15px; display: flex; align-items: center; justify-content: space-between; padding: 0 30px; z-index: 1000; box-shadow: 0 20px 40px rgba(0,0,0,0.3); transition: 0.5s; }
        .p-info { display: flex; align-items: center; gap: 15px; width: 30%; }
        .p-info h6 { margin: 0; font-size: 0.75rem; letter-spacing: 1px; }
        .p-info p { margin: 2px 0 0; font-size: 0.6rem; opacity: 0.6; }
        .p-controls { width: 30%; display: flex; justify-content: center; }
        .p-tools { width: 30%; display: flex; align-items: center; justify-content: flex-end; gap: 15px; }
        .v-rail { width: 80px; height: 2px; background: currentColor; opacity: 0.2; }
        .v-fill { width: 70%; height: 100%; background: currentColor; }
      `}</style>
    </motion.main>
  );
}



// "use client";

// import React, { useState } from 'react';

// // --- ICONS ---
// const SearchIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
// );
// const CloseIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
// );
// const AppStoreIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M19.333 15.428c-1.238.01-2.42.53-3.233 1.341-.812.813-1.332 1.995-1.341 3.233H9.24c.01-1.238-.53-2.42-1.341-3.233-.813-.812-1.995-1.332-3.233-1.341V9.24c1.238-.01 2.42-.53 3.233-1.341C8.713 7.087 9.232 5.905 9.24 4.667h5.52c-.01 1.238.53 2.42 1.341 3.233.812.812 1.995 1.332 3.233 1.341v6.188zM12 14.41a2.41 2.41 0 100-4.82 2.41 2.41 0 000 4.82zM21.998 12A10 10 0 1112 2a10 10 0 019.998 10z"></path></svg>
// );
// const GooglePlayIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M19.023 12.285l-6.85-6.85c-.39-.39-1.023-.39-1.414 0L3.89 12.285c-.39.39-.39 1.023 0 1.414l6.868 6.868c.39.39 1.023.39 1.414 0l6.85-6.85c.39-.39.39-1.023 0-1.414zM12 15.586l-4.59-4.59 4.59-4.59 4.59 4.59-4.59 4.59z"></path></svg>
// );
// const ChevronDownIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
// );
// // Generic logo icon for services
// const ServiceLogoIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
// );
// // Specific Service Icons
// const VasthuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>;
// const ArchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4 8 4v14"/><path d="M8 9l8 4"/><path d="M16 9l-8 4"/></svg>;
// const FinanceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
// const CommunityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
// const ConstructIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"/><path d="M6 22v-8"/><path d="M10 22V8"/><path d="M14 22v-8"/><path d="M18 22V4l-4-3-4 3v18"/></svg>;
// const EduIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

// function HomePage() {
//     const [isSearchOpen, setIsSearchOpen] = useState(false);

//      const services = [
//         { name: "Vasthu Plan", desc: "Harmonizing spaces with ancient science.", route: "/services/vasthu", icon: <VasthuIcon /> },
//         { name: "Architectural Design", desc: "Blueprints for modern living.", route: "/services/architecture", icon: <ArchIcon /> },
//         { name: "Financial Services", desc: "Smart investment & planning solutions.", route: "/services/financial", icon: <FinanceIcon /> },
//         { name: "Communities", desc: "Building sustainable societies.", route: "/services/communities", icon: <CommunityIcon /> },
//         { name: "Construction", desc: "Quality execution from base to roof.", route: "/services/construction", icon: <ConstructIcon /> },
//         { name: "Education & Training", desc: "Empowering the next generation.", route: "/services/education", icon: <EduIcon /> },
//     ];

//     const styles = `
//         @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

//         body, html {
//             font-family: 'Poppins', sans-serif;
//             margin: 0;
//             padding: 0;
//             background-color: #000;
//         }

//         .sunrise-container {
//             position: absolute;
//             width: 100%;
//             min-height: 100vh;
//             color: white;
//             font-family: 'Poppins', sans-serif;
//             overflow-x: hidden;
//         }

//         .background-image {
//             position: absolute;
//             top: 0;
//             left: 0;
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//         }

//         .background-overlay {
//             position: absolute;
//             top: 0;
//             left: 0;
//             width: 100%;
//             height: 100%;
  
//         }

//         /* --- HEADER STYLES --- */
//         .header {
//             position: absolute;
//             top: 30px;
//             left: 50%;
//             transform: translateX(-50%);
//             width: 95%;
//             max-width: 1400px;
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             box-sizing: border-box;
//             z-index: 50; /* Increased z-index so dropdown appears over content */
//         }

//         .logo-container {
//             display: flex;
//             align-items: center;
//             gap: 10px;
//         }

//         .logo-img {
//             height: 32px;
//             width: auto;
//         }
        
//         .logo-img1 {
//             height: 22px;
//             width: auto;
//         }

//         .logo-text {
//             font-size: 22px;
//             font-weight: 700;
//             letter-spacing: 1px;
//             text-transform: uppercase;
//         }

//         .nav {
//             display: flex;
//             align-items: center;
//             background-color: rgba(255, 255, 255, 0.1);
//             backdrop-filter: blur(10px);
//             padding: 8px 32px;
//             border-radius: 50px;
//             border: 1px solid rgba(255, 255, 255, 0.15);
//         }
        
//         .nav-links {
//             display: flex;
//             gap: 40px;
//             list-style: none;
//             margin: 0;
//             padding: 0;
//         }

//         .nav-item {
//             position: relative; /* Anchor for dropdown */
//         }

//         .nav-item a {
//             color: rgba(255, 255, 255, 0.8);
//             text-decoration: none;
//             font-size: 13px;
//             font-weight: 500;
//             letter-spacing: 0.5px;
//             transition: color 0.3s ease;
//             text-transform: uppercase;
//             padding: 10px 0; /* Add padding to help with hover gap */
//             display: block;
//         }
        
//         .nav-item a:hover {
//             color: white;
//         }
// .mega-menu {
//             position: absolute;
//             top: 100%; 
//             left: 50%;
//             transform: translateX(-50%) translateY(30px) scale(0.95);
//             width: 900px;
            
//             /* Enhanced Glass Effect */
//             background: rgba(10, 10, 10, 0.6); 
//             backdrop-filter: blur(30px) saturate(180%);
//             -webkit-backdrop-filter: blur(30px) saturate(180%);
//             border: 1px solid rgba(255, 255, 255, 0.1);
//             box-shadow: 0 20px 50px rgba(0,0,0,0.5);
            
//             border-radius: 24px;
//             padding: 30px;
            
//             display: grid;
//             grid-template-columns: repeat(3, 1fr); /* 3 Columns */
//             gap: 20px;
            
//             opacity: 0;
//             visibility: hidden;
//             transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
//             z-index: 999;
//             margin-top: 15px;
//         }

//         /* Bridge to prevent menu closing when moving cursor */
//         .mega-menu::before {
//             content: '';
//             position: absolute;
//             top: -20px;
//             left: 0;
//             width: 100%;
//             height: 20px;
//             background: transparent;
//         }

//         .nav-item:hover .mega-menu {
//             opacity: 1;
//             visibility: visible;
//             transform: translateX(-50%) translateY(0) scale(1);
//         }

//         /* Service Cards inside Mega Menu */
//         .service-link {
//             display: flex;
//             align-items: flex-start;
//             gap: 16px;
//             padding: 20px;
//             border-radius: 16px;
//             text-decoration: none;
//             color: white;
//             transition: all 0.3s ease;
//             background: transparent;
//             border: 1px solid transparent;
//         }

//         .service-link:hover {
//             background: rgba(255, 255, 255, 0.08);
//             border-color: rgba(255, 255, 255, 0.1);
//             transform: translateY(-3px);
//             box-shadow: 0 10px 20px rgba(0,0,0,0.2);
//         }

//         .service-icon {
//             width: 44px;
//             height: 44px;
//             background: rgba(255, 255, 255, 0.05);
//             border: 1px solid rgba(255, 255, 255, 0.1);
//             border-radius: 12px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: rgba(255, 255, 255, 0.8);
//             transition: all 0.3s ease;
//             flex-shrink: 0;
//         }

//         .service-link:hover .service-icon {
//             background: white;
//             color: black;
//             border-color: white;
//         }

//         .service-content {
//             display: flex;
//             flex-direction: column;
//             gap: 4px;
//         }

//         .service-name {
//             font-size: 14px;
//             font-weight: 600;
//             letter-spacing: 0.5px;
//             color: white;
//         }

//         .service-desc {
//             font-size: 11px;
//             color: rgba(255, 255, 255, 0.5);
//             line-height: 1.4;
//             font-weight: 400;
//             transition: color 0.3s;
//         }

//         .service-link:hover .service-desc {
//             color: rgba(255, 255, 255, 0.8);
//         }


//         /* --- HEADER RIGHT --- */
//         .header-right {
//             display: flex;
//             align-items: center;
//             gap: 20px;
//             position: relative;
//         }
        
//         .app-links {
//             display: flex;
//             align-items: center;
//             gap: 12px;
//             color: rgba(255, 255, 255, 0.8);
//             border-right: 1px solid rgba(255,255,255,0.2);
//             padding-right: 20px;
//             position: relative;
//             opacity: 1;
//             transition: opacity 0.3s ease, width 0.3s ease;
//         }
        
//         .app-links.hidden {
//             opacity: 0;
//             width: 0;
//             padding: 0;
//             overflow: hidden;
//             border: none;
//         }
        
//         .app-links span {
//             font-size: 13px;
//             font-weight: 500;
//             white-space: nowrap;
//         }

//         /* Tooltip Styles */
//         .app-icons-wrapper {
//             display: flex;
//             gap: 10px;
//             cursor: pointer;
//             position: relative;
//         }

//         .tooltip {
//             visibility: hidden;
//             background-color: #ffffff;
//             color: #292929;
//             text-align: center;
//             padding: 5px 10px;
//             border-radius: 6px;
//             position: absolute;
//             z-index: 1;
//             bottom: 125%;
//             left: 50%;
//             transform: translateX(-50%);
//             opacity: 0;
//             transition: opacity 0.3s;
//             font-size: 11px;
//             white-space: nowrap;
//         }

//         .tooltip::after {
//             content: "";
//             position: absolute;
//             top: 100%;
//             left: 50%;
//             margin-left: -5px;
//             border-width: 5px;
//             border-style: solid;
//             border-color: #ffffff transparent transparent transparent;
//         }

//         .app-icons-wrapper:hover .tooltip {
//             visibility: visible;
//             opacity: 1;
//         }
        
//         .header-search-icon {
//             padding: 10px;
//             background: rgba(255, 255, 255, 0.1);
//             border: 1px solid rgba(255, 255, 255, 0.2);
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             cursor: pointer;
//             transition: background 0.3s;
//         }
//         .header-search-icon:hover {
//             background: rgba(255, 255, 255, 0.2);
//         }

//         .search-input-container {
//             display: flex;
//             align-items: center;
//             background: rgba(255, 255, 255, 0.15);
//             backdrop-filter: blur(10px);
//             border-radius: 50px;
//             padding: 5px 15px;
//             border: 1px solid rgba(255, 255, 255, 0.3);
//             width: 0;
//             opacity: 0;
//             overflow: hidden;
//             transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
//         }

//         .search-input-container.open {
//             width: 250px;
//             opacity: 1;
//             margin-right: 10px;
//         }

//         .search-input {
//             background: transparent;
//             border: none;
//             color: white;
//             font-size: 13px;
//             outline: none;
//             width: 100%;
//             padding: 5px;
//         }
//         .search-input::placeholder {
//             color: rgba(255, 255, 255, 0.6);
//         }

//         .close-search {
//             cursor: pointer;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             opacity: 0.7;
//             padding: 5px;
//         }
//         .close-search:hover { opacity: 1; }

//         .book-now-btn {
//             background-color: white;
//             color: black;
//             border: none;
//             padding: 12px 28px;
//             border-radius: 50px;
//             font-weight: 600;
//             cursor: pointer;
//             font-size: 13px;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             transition: transform 0.2s;
//             white-space: nowrap;
//         }
        
//         .book-now-btn:hover {
//             transform: scale(1.05);
//         }
        
//         /* --- HERO CONTENT --- */
//         .hero-content {
//             position: absolute;
//             top: 50%;
//             left: 50%;
//             transform: translate(-50%, -50%);
//             text-align: center;
//             max-width: 900px;
//             width: 100%;
//             padding: 20px;
//             z-index: 2;
//         }

//         .hero-content h1 {
//             font-size: clamp(42px, 6vw, 72px);
//             font-weight: 600;
//             margin: 0 0 24px 0;
//             line-height: 1.1;
//             letter-spacing: -1.5px;
//             color: #ffffff;
//         }

//         .hero-content p {
//             font-size: 18px;
//             font-weight: 300;
//             max-width: 580px;
//             margin: 0 auto;
//             line-height: 1.8;
//             color: rgba(255, 255, 255, 0.85);
//             letter-spacing: 0.5px;
//         }

//         /* --- SCROLL DOWN AREA --- */
//         .scroll-down-container {
//             position: absolute;
//             bottom: 30px;
//             left: 50%;
//             transform: translateX(-50%);
//             display: flex;
//             flex-direction: column;
//             align-items: center;
//             justify-content: center;
//             cursor: pointer;
//             z-index: 10;
//         }

//         .scroll-image {
//             width: 40px; 
//             height: auto;
//             margin-bottom: 10px;
//             animation: bounce 2s infinite;
//         }

//         .scroll-arrows {
//             display: flex;
//             flex-direction: column;
//             align-items: center;
//             margin-top: -5px;
//             opacity: 0.8;
//         }
        
//         .scroll-arrows svg {
//             margin-bottom: -10px; 
//         }

//         @keyframes bounce {
//             0%, 20%, 50%, 80%, 100% {
//                 transform: translateY(0);
//             }
//             40% {
//                 transform: translateY(-15px);
//             }
//             60% {
//                 transform: translateY(-7px);
//             }
//         }

//         /* --- RESPONSIVE --- */
//         @media (max-width: 1024px) {
//             .nav { display: none; }
//             .app-links { display: none; }
//         }
//     `;

//     return (
//         <>
//             <style>{styles}</style>
//             <div className="sunrise-container">
//                 <img 
//                     src="/image.png" 
//                     alt="Minimalist modern architecture" 
//                     className="background-image" 
//                 />
//                 <div className="background-overlay"></div>

//                 <header className="header">
//                     <div className="logo-container">
//                         <img src="/mkslogo.png" alt="MKS Logo" className="logo-img" />
//                         <span className="logo-text">MKS CONSULTANT</span>
//                     </div>
                    
//                     <nav className="nav">
//                         <ul className="nav-links">
//                             <li className="nav-item"><a href="#">Home</a></li>
//                             <li className="nav-item"><a href="#">About</a></li>
                            
//                             {/* SERVICES WITH MEGA MENU */}
//                              <li className="nav-item">
//                                 <a href="#">Services</a>
//                                 <div className="mega-menu">
//                                     {services.map((service, index) => (
//                                         <a key={index} href={service.route} className="service-link">
//                                             <div className="service-icon">
//                                                 {service.icon}
//                                             </div>
//                                             <div className="service-content">
//                                                 <span className="service-name">{service.name}</span>
//                                                 <span className="service-desc">{service.desc}</span>
//                                             </div>
//                                         </a>
//                                     ))}
//                                 </div>
//                             </li>

//                             <li className="nav-item"><a href="#">Projects</a></li>
//                             <li className="nav-item"><a href="#">Contact</a></li>
//                         </ul>
//                     </nav>

//                     <div className="header-right">
//                         {/* Get App Section - Hides when search is open */}
//                         <div className={`app-links ${isSearchOpen ? 'hidden' : ''}`}>
//                             <span>Get App</span>
//                             <div className="app-icons-wrapper">
//                                 <span className="tooltip">Available Soon</span>
//                                 <img src="/playstore.png" alt="Play Store" className="logo-img1" />
//                             </div>
//                         </div>

//                         {/* Search Section */}
//                         {isSearchOpen ? (
//                             <div className="search-input-container open">
//                                 <input 
//                                     type="text" 
//                                     placeholder="Search..." 
//                                     className="search-input" 
//                                     autoFocus
//                                 />
//                                 <div className="close-search" onClick={() => setIsSearchOpen(false)}>
//                                     <CloseIcon />
//                                 </div>
//                             </div>
//                         ) : (
//                             <div className="header-search-icon" onClick={() => setIsSearchOpen(true)}>
//                                 <SearchIcon />
//                             </div>
//                         )}

//                         <button className="book-now-btn">Consult Now</button>
//                     </div>
//                 </header>

//                 <main className="hero-content">
//                     <h1>Precision Engineering. <br /> Timeless Architecture.</h1>
//                     <p>Expert civil consultancy for residential & commercial projects. From concept to concrete, we deliver excellence.</p>
//                 </main>

//                 <div 
//                     className="scroll-down-container" 
//                     onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
//                 >
//                     <img src="/image copy.png" alt="Scroll" className="scroll-image" />
                    
//                     <div className="scroll-arrows">
//                         <ChevronDownIcon />
//                         <ChevronDownIcon />
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default HomePage;