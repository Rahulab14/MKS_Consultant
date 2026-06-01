"use client";

import React, { useState } from 'react';

const Home = () => {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState('Planning');
  const [currentAwardIndex, setCurrentAwardIndex] = useState(0);

  // --- DATA ---
  const awardsData = [
    { id: 1, title: "Best Structural", org: "INDIAN CIVIL", year: "2024", image: "https://cdn-icons-png.flaticon.com/512/5906/5906161.png" },
    { id: 2, title: "Guest of Honour", org: "KAG TILES", year: "2024", image: "https://cdn-icons-png.flaticon.com/512/861/861512.png" },
    { id: 3, title: "Excellence Arch", org: "S.I. BUILDERS", year: "2023", image: "https://cdn-icons-png.flaticon.com/512/5355/5355685.png" },
    { id: 4, title: "Top Consultant", org: "MDU FORUM", year: "2022", image: "https://cdn-icons-png.flaticon.com/512/6556/6556083.png" },
    { id: 5, title: "Safety Award", org: "NAT. SAFETY", year: "2021", image: "https://cdn-icons-png.flaticon.com/512/2916/2916298.png" },
    { id: 6, title: "Urban Housing", org: "URBAN DEV", year: "2020", image: "https://cdn-icons-png.flaticon.com/512/1170/1170611.png" }
  ];

  const projectsData = [
    { id: 1, title: "The Sky Villa", category: "Residential", img: "https://images.unsplash.com/photo-1600596542815-e32cb131320e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "Tech Park Madurai", category: "Commercial", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Modern Minimalist", category: "Interior", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ];

  const processSteps = [
    { id: "01", title: "Consult & Site Visit", desc: "We analyze your land, soil conditions, and Vastu requirements to understand your vision." },
    { id: "02", title: "Design & Visualize", desc: "Our architects create detailed 2D floor plans and photorealistic 3D elevations for your approval." },
    { id: "03", title: "Approval & Build", desc: "We handle government approvals (DTCP) and begin construction with premium materials." },
    { id: "04", title: "Final Handover", desc: "After rigorous quality checks and interior finishing, we hand over the keys to your dream space." }
  ];

  // Carousel Logic
  const cardsToShow = 2;
  const totalCards = awardsData.length;
  const nextSlide = () => {
    setCurrentAwardIndex((prevIndex) => {
       const nextIndex = prevIndex + cardsToShow;
       return nextIndex >= totalCards ? 0 : nextIndex;
    });
  };
  const prevSlide = () => {
    setCurrentAwardIndex((prevIndex) => {
      const newIndex = prevIndex - cardsToShow;
      return newIndex < 0 ? totalCards - cardsToShow : newIndex;
    });
  };

  // --- ICONS ---
  const ArrowRight = ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  );
  const ArrowLeft = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
  );
  const SmallArrowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  );
  const HeadingArrowIcon = () => (
    <svg width="120" height="24" viewBox="0 0 120 24" fill="none"><path d="M0 12H110" stroke="currentColor" strokeWidth="2"/><path d="M100 2L110 12L100 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><rect x="70" y="1" width="30" height="22" rx="11" fill="white"/><rect x="70" y="1" width="30" height="22" rx="11" stroke="currentColor" strokeWidth="2"/></svg>
  );
  const AsteriskIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2V22"/><path d="M19.0711 4.92896L4.92896 19.0711"/><path d="M22 12L2 12"/><path d="M19.0711 19.0711L4.92896 4.92896"/></svg>
  );
  const DecorativeSlashes = () => (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none"><line x1="15" y1="40" x2="35" y2="10" stroke="#F2BC57" strokeWidth="3" strokeLinecap="round"/><line x1="28" y1="40" x2="48" y2="10" stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round"/></svg>
  );
  const QuoteIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="#F2BC57" opacity="0.3"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
  );

  return (
    <>
      {/* --- GLOBAL STYLES --- */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');

          :root {
            --bg-color: #ffffff;
            --text-main: #1a1a1a;
            --text-muted: #666666;
            --border-color: #e0e0e0;
            --card-bg: #f8f8f8;
            --accent-black: #1a1a1a;
            --accent-gold: #F2BC57; 
            --accent-blue: #2e5ce5;
            --transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
            --page-margin: 6rem;
          }

          body, html {
            margin: 0; padding: 0;
            font-family: 'Manrope', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-main);
            overflow-x: hidden; scroll-behavior: smooth;
          }

          /* --- HERO SECTION --- */
          .hero-section {
            height: 90vh; width: 100%; position: relative;
            display: flex; align-items: flex-end; justify-content: flex-start;
            padding-bottom: 4rem; color: white; overflow: hidden;
          }
          .hero-bg {
            position: absolute; inset: 0; width: 100%; height: 100%;
            object-fit: cover; z-index: 0; animation: zoomIn 20s infinite alternate;
          }
          .hero-overlay {
            position: absolute; inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 100%);
            z-index: 1;
          }
          .hero-content {
            position: relative; z-index: 2; padding: 0 var(--page-margin); 
            max-width: 900px; animation: fadeInUp 1s ease-out;
          }
          .hero-title {
            font-size: 5rem; font-weight: 700; line-height: 1;
            margin-bottom: 1.5rem; letter-spacing: -0.02em;
          }
          .hero-subtitle {
            font-size: 1.2rem; opacity: 0.9; max-width: 600px;
            margin-bottom: 2rem; line-height: 1.6;
          }
          .hero-btn {
            background: white; color: black; border: none;
            padding: 1rem 2rem; font-size: 1rem; font-weight: 600;
            border-radius: 999px; cursor: pointer; transition: var(--transition);
          }
          .hero-btn:hover { background: #f0f0f0; transform: translateY(-2px); }

          /* --- STATS STRIP --- */
          .stats-strip {
            background: var(--accent-black); color: white;
            padding: 4rem var(--page-margin); 
            display: flex; justify-content: space-around;
            flex-wrap: wrap; gap: 2rem; text-align: center;
          }
          .stat-item h3 { font-size: 3rem; font-weight: 300; margin: 0; }
          .stat-item p { margin-top: 0.5rem; opacity: 0.7; font-size: 0.9rem; text-transform: uppercase; }

          /* --- WHO WE ARE (Bento Grid) --- */
          .intro-section { padding: 6rem var(--page-margin); background-color: var(--bg-color); }
          .header-button {
            background-color: transparent; border: 1px solid var(--border-color);
            border-radius: 999px; padding: 0.5rem 1.2rem; font-size: 0.9rem;
            cursor: pointer; transition: var(--transition); display: block;
            margin: 0 auto 2rem auto;
          }
          .header-button:hover { background-color: #f5f5f5; }
          .main-title {
            font-size: 3.5rem; font-weight: 500; text-align: center;
            max-width: 900px; margin: 0 auto 4rem auto; line-height: 1.2;
          }
          .bento-grid {
            display: grid; grid-template-columns: 1fr 1.5fr 1.2fr;
            gap: 2rem; align-items: start;
          }
          .intro-left { padding-top: 1rem; }
          .pill-tag {
            border: 1px solid var(--border-color); border-radius: 999px;
            padding: 0.4rem 1rem; display: inline-block; font-size: 0.85rem;
            font-weight: 500; margin-bottom: 1.5rem; text-transform: uppercase;
          }
          .intro-left h2 { font-size: 1.8rem; font-weight: 500; margin-bottom: 1.5rem; line-height: 1.3; }
          .learn-more-btn {
            background-color: var(--text-main); color: var(--bg-color);
            border: none; border-radius: 999px; padding: 0.8rem 1.5rem;
            font-size: 1rem; cursor: pointer; display: inline-flex; align-items: center; gap: 0.8rem;
          }
          .icon-circle {
            background: white; color: black; border-radius: 50%;
            width: 24px; height: 24px; display: grid; place-items: center;
          }
          .theme-card {
            position: relative; border-radius: 24px; overflow: hidden;
            color: white; display: flex; flex-direction: column; justify-content: space-between;
          }
          .card-center { height: 550px; }
          .card-right { height: 350px; }
          .theme-card img {
            position: absolute; inset: 0; width: 100%; height: 100%;
            object-fit: cover; transition: transform 0.6s ease;
          }
          .theme-card:hover img { transform: scale(1.05); }
          .theme-card::after {
            content: ''; position: absolute; inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.6), transparent 60%);
          }
          .card-inner {
            position: relative; z-index: 10; padding: 1.5rem; height: 100%;
            display: flex; flex-direction: column; justify-content: space-between;
          }
          .glass-tag {
            background: rgba(255, 255, 255, 0.2); backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 999px;
            padding: 0.4rem 1rem; font-size: 0.8rem; align-self: flex-start;
          }
          .card-text-large { font-size: 1.4rem; line-height: 1.4; margin-bottom: 1rem; }
          .card-footer-row { display: flex; justify-content: space-between; align-items: center; }
          .location-badge {
            display: flex; align-items: center; gap: 6px; font-size: 0.9rem;
            background: rgba(0,0,0,0.3); padding: 4px 10px; border-radius: 20px; backdrop-filter: blur(4px);
          }
          .location-badge::before { content: '●'; color: #4ade80; font-size: 0.6rem; }
          .btn-circle {
            background-color: white; color: var(--text-main);
            border-radius: 50%; width: 48px; height: 48px; display: grid;
            place-items: center; cursor: pointer; transition: var(--transition);
          }
          .btn-circle:hover { transform: scale(1.1); }
          .intro-right { display: flex; flex-direction: column; gap: 1.5rem; }
          .right-col-desc { color: var(--text-muted); line-height: 1.6; font-size: 0.95rem; }
          .nav-arrows { display: flex; gap: 0.5rem; justify-content: flex-end; }
          .nav-btn {
            width: 48px; height: 48px; border-radius: 50%;
            border: 1px solid var(--border-color); display: grid; place-items: center;
            background: transparent; cursor: pointer; transition: var(--transition);
          }
          .nav-btn.dark { background: var(--text-main); color: white; border: none; }
          .nav-btn:hover { opacity: 0.7; }

          /* --- SERVICES SECTION --- */
          .services-container {
            padding: 4rem var(--page-margin) 6rem var(--page-margin); 
            display: flex; align-items: center; justify-content: center; background-color: var(--bg-color);
          }
          .split-grid {
            display: grid; grid-template-columns: 1.2fr 1fr;
            gap: 5rem; width: 100%; max-width: 1400px;
          }
          .panel-left { display: flex; flex-direction: column; gap: 2rem; }
          .tabs-wrapper { display: flex; gap: 0.5rem; flex-wrap: wrap; }
          .tab-btn {
            background-color: transparent; border: 1px solid var(--border-color);
            color: var(--text-main); border-radius: 999px; padding: 0.6rem 1.2rem;
            font-size: 0.9rem; font-weight: 500; cursor: pointer;
            transition: all 0.2s ease-in-out; font-family: 'Manrope', sans-serif;
          }
          .tab-btn:hover { background-color: #f0f0f0; }
          .tab-btn.active { background-color: var(--accent-black); color: white; border-color: var(--accent-black); }
          .service-card-lg {
            background-color: var(--card-bg); border-radius: 24px; padding: 1.25rem;
            display: flex; gap: 1.5rem;
          }
          .service-img { width: 50%; border-radius: 16px; object-fit: cover; height: 350px; }
          .service-content {
            display: flex; flex-direction: column; justify-content: space-between; padding: 0.5rem 0; flex: 1;
          }
          .service-content h3 { font-size: 1.5rem; font-weight: 500; line-height: 1.3; margin: 0 0 1rem 0; }
          .service-content p { font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin: 0 0 1.5rem 0; }
          .btn-details {
            background-color: var(--accent-black); color: white; border: none;
            border-radius: 999px; padding: 0.8rem 1.5rem; font-size: 1rem;
            font-weight: 500; cursor: pointer; display: inline-flex;
            align-items: center; gap: 0.5rem; transition: opacity 0.2s ease;
            align-self: flex-start;
          }
          .btn-details:hover { opacity: 0.8; }
          .pagination-nav {
            display: flex; align-items: center; justify-content: flex-end; gap: 1rem; margin-top: 2rem;
          }
          .page-num { font-size: 0.9rem; color: #888; font-weight: 600; }
          .nav-btn-sm {
            background-color: transparent; border: 1px solid var(--border-color);
            color: var(--text-main); width: 40px; height: 40px; border-radius: 50%;
            display: grid; place-items: center; cursor: pointer; transition: all 0.2s ease;
          }
          .nav-btn-sm.dark { background-color: var(--accent-black); color: white; border-color: var(--accent-black); }
          .nav-btn-sm:hover:not(.dark) { background-color: #f0f0f0; }
          .panel-right { display: flex; flex-direction: column; justify-content: center; gap: 2rem; }
          .big-heading { font-size: 3.2rem; font-weight: 500; line-height: 1.2; margin: 0; letter-spacing: -1px; }
          .heading-inline { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
          .small-img-card { border-radius: 24px; overflow: hidden; aspect-ratio: 4 / 3; height: 300px; width: 100%; }
          .small-img-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
          .small-img-card img:hover { transform: scale(1.05); }
          .info-box { display: flex; align-items: flex-start; gap: 1rem; margin-top: 20px; }
          .info-box p { font-size: 0.95rem; color: #555; line-height: 1.7; margin: 0; max-width: 400px; }

          /* --- NEW SECTION: PROCESS / WORKFLOW --- */
          .process-section { padding: 6rem var(--page-margin); background-color: #f9f9f9; }
          .process-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; }
          .process-card {
            background: white; padding: 2.5rem 2rem; border-radius: 20px;
            position: relative; transition: var(--transition);
            border: 1px solid rgba(0,0,0,0.05); display: flex; flex-direction: column;
          }
          .process-card:hover { transform: translateY(-10px); border-color: var(--accent-gold); box-shadow: 0 15px 30px rgba(0,0,0,0.05); }
          .step-num {
            font-size: 4rem; font-weight: 800; color: rgba(0,0,0,0.03);
            position: absolute; top: 10px; right: 20px; font-family: 'Playfair Display', serif;
          }
          .process-title { font-size: 1.3rem; font-weight: 700; margin: 1rem 0 0.8rem 0; color: var(--accent-black); }
          .process-desc { font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; }
          .process-icon-wrap {
             width: 50px; height: 50px; background: var(--accent-black); border-radius: 12px;
             display: grid; place-items: center; color: var(--accent-gold); margin-bottom: 1rem;
          }

          /* --- NEW SECTION: FEATURED PROJECTS --- */
          .projects-section { padding: 6rem var(--page-margin); background-color: #ffffff; }
          .section-header { text-align: center; margin-bottom: 3rem; }
          .projects-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;
          }
          .project-card {
            height: 450px; position: relative; border-radius: 24px; overflow: hidden; cursor: pointer;
          }
          .project-card img {
            width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease;
          }
          .project-card:hover img { transform: scale(1.1); }
          .project-overlay {
            position: absolute; bottom: 0; left: 0; width: 100%; padding: 2rem;
            background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
            color: white; opacity: 0.9; transition: all 0.3s ease; box-sizing: border-box;
          }
          .project-cat { text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px; color: var(--accent-gold); }
          .project-title { font-size: 1.5rem; margin-top: 0.5rem; font-weight: 600; font-family: 'Playfair Display', serif; }

          /* --- AWARDS SECTION --- */
          .new-awards-section {
            padding: 6rem var(--page-margin);
            background-color: var(--card-bg);
            display: flex; justify-content: center;
            overflow: hidden;
          }
          .awards-container {
            display: grid; grid-template-columns: 1.3fr 1fr; gap: 4rem;
            max-width: 1400px; width: 100%; align-items: center; 
          }
          .awards-left { position: relative; padding-top: 0; }
          .awards-header-block { position: relative; z-index: 2; animation: fadeInUp 0.8s ease-out forwards; }
          .big-number-block { display: flex; align-items: baseline; line-height: 0.8; margin-bottom: 1rem; }
          .big-five {
             font-family: 'Playfair Display', serif; font-size: 10rem; font-weight: 600;
             color: var(--accent-gold); transform: translateY(10px);
          }
          .years-stack { display: flex; flex-direction: column; margin-left: 1rem; }
          .years-sub {
             font-family: 'Playfair Display', serif; font-size: 2.5rem; font-weight: 400; color: var(--accent-black);
             line-height: 1; letter-spacing: -0.02em;
          }
          .sub-label {
            font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.2em;
            color: var(--text-muted); font-weight: 600; margin-top: 5px;
          }
          .awards-desc {
             margin-top: 2rem; color: #4a4a4a; line-height: 1.8; font-size: 1rem;
             font-weight: 400; max-width: 500px;
             background: white; padding: 2rem;
             border-left: 4px solid var(--accent-gold); border-radius: 0 12px 12px 0;
             box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          }
          .gold-frame {
            position: absolute; top: -30px; left: -30px; width: 90%; height: 120%;
            border: 2px solid rgba(242, 188, 87, 0.3); z-index: 0; pointer-events: none;
          }
          .awards-right { display: flex; flex-direction: column; gap: 2rem; position: relative; width: 100%; }
          .slider-window { width: 100%; overflow: hidden; padding: 20px 0; }
          .awards-track { display: flex; width: 100%; transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); }
          .award-item-slot { flex: 0 0 50%; max-width: 50%; display: flex; justify-content: center; align-items: center; padding: 0 0.5rem; box-sizing: border-box; }
          .award-box {
             background: white; border-radius: 24px; width: 180px; height: 180px;
             display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
             padding: 1rem; box-sizing: border-box; border: 1px solid transparent; position: relative;
             transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          .award-image-container { width: 100%; height: 40px; display: flex; align-items: center; justify-content: center; margin-bottom: 0.8rem; }
          .award-actual-img { height: 100%; width: auto; max-width: 40px; object-fit: contain; filter: grayscale(100%); opacity: 0.6; transition: all 0.4s ease; }
          .year-gold { font-family: 'Manrope', sans-serif; color: var(--accent-gold); font-weight: 700; font-size: 0.95rem; margin-bottom: 0.2rem; }
          .award-label { font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.2rem; line-height: 1.2; max-width: 100%; }
          .award-org { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 600; }
          .award-box:hover { border-color: var(--accent-gold); box-shadow: 0 15px 30px rgba(0,0,0,0.08); transform: translateY(-5px) scale(1.05); z-index: 10; }
          .award-box:hover .award-actual-img { filter: grayscale(0%); opacity: 1; transform: scale(1.2); }
          .awards-nav-strip { display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #eee; }
          .dots-simple { display: flex; gap: 6px; }
          .dot { width: 6px; height: 6px; background: #ddd; border-radius: 50%; transition: all 0.3s; }
          .dot.active { background: var(--accent-black); width: 20px; border-radius: 99px; }

          /* --- NEW SECTION: TESTIMONIALS --- */
          .testimonials-section { padding: 6rem var(--page-margin); background-color: #fff; }
          .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
          .testimonial-card {
            padding: 2.5rem; border-radius: 20px; border: 1px solid #eee;
            position: relative; transition: all 0.3s ease;
          }
          .testimonial-card:hover { box-shadow: 0 10px 30px rgba(0,0,0,0.05); border-color: var(--accent-gold); }
          .quote-text { font-size: 1.1rem; line-height: 1.6; color: #444; margin: 1.5rem 0; font-style: italic; }
          .client-info { display: flex; flex-direction: column; }
          .client-name { font-weight: 700; color: var(--accent-black); }
          .client-role { font-size: 0.85rem; color: var(--text-muted); }

          /* --- LET'S TALK --- */
          .lets-talk-section {
            background-color: var(--accent-black); color: white;
            padding: 6rem var(--page-margin); 
            display: flex; flex-direction: column;
            align-items: center; justify-content: center; text-align: center;
            position: relative; overflow: hidden;
          }
          .lets-talk-bg-text {
            position: absolute; top: 50%; left: 50%;
            transform: translate(-50%, -50%); font-size: 15vw;
            font-weight: 800; color: rgba(255,255,255,0.03);
            white-space: nowrap; pointer-events: none; z-index: 0;
          }
          .lets-talk-content { position: relative; z-index: 1; max-width: 800px; width: 100%; }
          .lets-talk-pre-header {
            font-size: 1.1rem; opacity: 0.7; margin-bottom: 1.5rem;
            letter-spacing: 0.05em; text-transform: uppercase;
          }
          .lets-talk-heading {
            font-size: 4.5rem; font-weight: 500; margin: 0; line-height: 1.1;
            display: flex; align-items: center; justify-content: center;
            gap: 1.5rem; flex-wrap: wrap;
          }
          .lets-talk-btn {
            width: 80px; height: 80px; background-color: white; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; transition: transform 0.3s ease; border: none;
          }
          .lets-talk-btn:hover { transform: scale(1.1) rotate(-45deg); }
          .lets-talk-email {
            margin-top: 3rem; font-size: 1.2rem; opacity: 0.8;
            border-bottom: 1px solid rgba(255,255,255,0.3);
            display: inline-block; padding-bottom: 5px;
          }

          /* --- FOOTER --- */
          .footer {
            background: white; padding: 4rem var(--page-margin); 
            border-top: 1px solid var(--border-color);
          }
          .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; }
          .footer-brand h2 { font-size: 2rem; margin-bottom: 1rem; }
          .footer-brand p { color: var(--text-muted); max-width: 300px; }
          .footer-col h4 { font-size: 1rem; margin-bottom: 1.5rem; }
          .footer-col ul { list-style: none; padding: 0; }
          .footer-col li { margin-bottom: 0.8rem; }
          .footer-col a { color: var(--text-muted); text-decoration: none; transition: 0.2s; }
          .footer-col a:hover { color: black; }

          /* ANIMATIONS */
          @keyframes zoomIn { 0% { transform: scale(1); } 100% { transform: scale(1.1); } }
          @keyframes fadeInUp { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }

          /* RESPONSIVE */
          @media (max-width: 1200px) {
            .hero-title { font-size: 3.5rem; }
            .bento-grid { grid-template-columns: 1fr; }
            .intro-left { text-align: center; margin-bottom: 2rem; }
            .intro-right { flex-direction: row; align-items: center; }
            .split-grid { grid-template-columns: 1fr; }
            .panel-right { margin-top: 2rem; }
            .big-heading { font-size: 2.8rem; }
            
            /* RESET Margins for Tablet */
            .stats-strip, .footer, .hero-content, .lets-talk-section, .intro-section, .services-container, .new-awards-section, .projects-section, .testimonials-section, .process-section { 
               padding-left: 3rem; padding-right: 3rem; 
            }
            .footer-grid { grid-template-columns: 1fr; gap: 2rem; }
            
            /* Responsive Awards */
            .awards-container { grid-template-columns: 1fr; gap: 4rem; text-align: center; }
            .awards-left { padding-top: 0; display: flex; flex-direction: column; align-items: center; }
            .awards-desc { border-left: none; border-top: 4px solid var(--accent-gold); border-radius: 0 0 12px 12px; margin: 2rem auto; }
            .gold-frame { left: 50%; transform: translateX(-50%); width: 60%; }
            .big-number-block { justify-content: center; }
            .award-item-slot { flex: 0 0 100%; max-width: 100%; } 
            .awards-track { transform: translateX(-${currentAwardIndex * 100}%) !important; }
            .award-box { width: 180px; height: 180px; } 
          }
          @media (max-width: 768px) {
             /* RESET Margins for Mobile */
             .stats-strip, .footer, .hero-content, .lets-talk-section, .intro-section, .services-container, .new-awards-section, .projects-section, .testimonials-section, .process-section { 
               padding-left: 1.5rem; padding-right: 1.5rem; 
            }
            .main-title { font-size: 2.5rem; }
            .bento-grid { grid-template-columns: 1fr; }
            .intro-right { flex-direction: column; align-items: stretch; }
            .service-card-lg { flex-direction: column; }
            .service-img { width: 100%; height: 250px; }
            .big-heading { font-size: 2.2rem; }
            .lets-talk-heading { font-size: 3rem; }
            .lets-talk-btn { width: 60px; height: 60px; }
            .card-center { height: 400px; }
            .big-five { font-size: 8rem; }
            .years-sub { font-size: 2.5rem; }
          },
          

        `}
      </style>

      {/* --- JSX CONTENT --- */}
      
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <img src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Architectural Marvel" className="hero-bg" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">MKS Consultant</h1>
          <p className="hero-subtitle">Crafting resilient structures and timeless designs. From soil to skyline, we bring engineering precision to your vision in Madurai and beyond.</p>
          <button className="hero-btn">Start Your Project</button>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section className="stats-strip">
        <div className="stat-item"><h3>12+</h3><p>Years Experience</p></div>
        <div className="stat-item"><h3>560+</h3><p>Projects Completed</p></div>
        <div className="stat-item"><h3>100%</h3><p>Client Satisfaction</p></div>
        <div className="stat-item"><h3>25+</h3><p>Cities Covered</p></div>
      </section>

      {/* 3. WHO WE ARE */}
      <section className="intro-section">
        <button className="header-button">Who We Are</button>
        <h1 className="main-title">Innovative Engineering, Architectural Vision, Turning Ideas Into Landmarks</h1>
        <div className="bento-grid">
          <div className="intro-left">
            <span className="pill-tag">Our Legacy</span>
            <h2>MKS Consultant is a trusted architectural and civil engineering firm based in Madurai, specializing in residential and commercial excellence.</h2>
            <button className="learn-more-btn">Learn More <span className="icon-circle"><SmallArrowIcon /></span></button>
          </div>
          <div className="theme-card card-center">
            <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80" alt="Structural Design"/>
            <div className="card-inner">
              <span className="glass-tag">Structural Design</span>
              <div>
                <p className="card-text-large">Delivering over 560+ successful milestones with structural precision and Vastu harmony.</p>
                <div className="card-footer-row"><span className="location-badge">MDU, Tamil Nadu</span><div className="btn-circle"><SmallArrowIcon /></div></div>
              </div>
            </div>
          </div>
          <div className="intro-right">
            <div className="theme-card card-right">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Interior & Vastu"/>
              <div className="card-inner">
                <span className="glass-tag">Interior & Vastu</span>
                <div className="card-footer-row"><span className="location-badge">Site 42, KK Nagar</span><div className="btn-circle"><SmallArrowIcon /></div></div>
              </div>
            </div>
            <p className="right-col-desc">Bridging traditional wisdom with modern innovation to shape a smarter, more resilient future for our clients.</p>
            <div className="nav-arrows"><button className="nav-btn"><ArrowLeft size={18} /></button><button className="nav-btn dark"><SmallArrowIcon /></button></div>
          </div>
        </div>
      </section>

      {/* 4. MAIN SERVICES SECTION */}
      <section className="services-container">
        <div className="split-grid">
          <div className="panel-left">
            <div className="tabs-wrapper">
              {['Planning', 'Structure', 'Interiors', 'Approvals'].map((tab) => (
                <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>
            <div className="service-card-lg">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" alt="Architectural Blueprint" className="service-img"/>
              <div className="service-content">
                <div>
                  <h3>Precision Engineering with Creative Vision</h3>
                  <p>From conceptual sketches to detailed structural drawings, we ensure every project meets the highest standards of safety, aesthetics, and functionality.</p>
                </div>
                <div>
                    <button className="btn-details">View Service <span className="icon-circle" style={{marginLeft: 8}}><SmallArrowIcon /></span></button>
                    <div className="pagination-nav"><span className="page-num">1 / 4</span><button className="nav-btn-sm"><ArrowLeft size={18} /></button><button className="nav-btn-sm dark"><ArrowRight size={18} /></button></div>
                </div>
              </div>
            </div>
          </div>
          <div className="panel-right">
            <h1 className="big-heading">Discover Excellence in Engineering. Trusted Consultants You Can <span className="heading-inline">Rely On <HeadingArrowIcon /></span></h1>
            <div className="small-img-card"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" alt="Modern commercial building" /></div>
            <div className="info-box"><div style={{color: '#1a1a1a'}}><AsteriskIcon /></div><p>Our comprehensive consultancy services cover everything from Vastu-compliant planning and structural analysis to government approvals and site supervision.</p></div>
          </div>
        </div>
      </section>

      {/* 5. NEW: PROCESS / WORKFLOW SECTION */}
      <section className="process-section">
        <div className="section-header">
          <span className="pill-tag">How We Work</span>
          <h2 className="main-title" style={{fontSize: '2.5rem', marginTop: '1rem'}}>Building Your Vision, Step by Step</h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step) => (
            <div key={step.id} className="process-card">
              <div className="step-num">{step.id}</div>
              <div className="process-icon-wrap">
                 {/* Simple Shape Icon */}
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. NEW: FEATURED PROJECTS (PORTFOLIO) */}
      <section className="projects-section">
        <div className="section-header">
          <span className="pill-tag">Portfolio</span>
          <h2 className="main-title" style={{fontSize: '2.5rem', marginTop: '1rem'}}>Recent Masterpieces</h2>
        </div>
        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <img src={project.img} alt={project.title} />
              <div className="project-overlay">
                <div className="project-cat">{project.category}</div>
                <div className="project-title">{project.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. AWARDS SECTION (Carousel) */}
      <section className="new-awards-section">
        <div className="awards-container">
          <div className="awards-left">
             <div className="gold-frame"></div>
             <div className="awards-header-block">
                 <div className="big-number-block">
                    <span className="big-five">4</span>
                    <div className="years-stack"><span className="years-sub">Years of</span><span className="years-sub" style={{fontWeight: 600}}>Excellence</span><span className="sub-label">And Counting</span></div>
                 </div>
                 <div style={{position: 'absolute', right: 0, top: 0}}><DecorativeSlashes /></div>
                 <div className="awards-desc"><p style={{margin: 0}}>Our unwavering commitment to engineering precision and architectural innovation has been acknowledged by industry leaders. These accolades stand as a testament to our dedication to quality, structural integrity, and client trust.</p></div>
             </div>
          </div>
          <div className="awards-right">
              <div className="slider-window">
                <div className="awards-track" style={{ transform: `translateX(-${currentAwardIndex * (100 / cardsToShow)}%)` }}>
                    {awardsData.map((award) => (
                        <div key={award.id} className="award-item-slot">
                           <div className="award-box">
                              <div className="award-image-container"><img src={award.image} alt={award.title} className="award-actual-img" /></div>
                              <div className="year-gold">{award.year}</div>
                              <div className="award-label">{award.title}</div>
                              <div className="award-org">{award.org}</div>
                           </div>
                        </div>
                    ))}
                </div>
              </div>
              <div className="awards-nav-strip">
                 <div className="dots-simple">{Array.from({ length: Math.ceil(awardsData.length / cardsToShow) }).map((_, idx) => (<span key={idx} className={`dot ${Math.floor(currentAwardIndex / cardsToShow) === idx ? 'active' : ''}`}></span>))}</div>
                 <div className="nav-arrows"><button className="nav-btn-sm" onClick={prevSlide}><ArrowLeft size={18} /></button><button className="nav-btn-sm dark" onClick={nextSlide}><ArrowRight size={18} /></button></div>
              </div>
          </div>
        </div>
      </section>

      {/* 8. NEW: TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <div className="section-header">
          <span className="pill-tag">Testimonials</span>
          <h2 className="main-title" style={{fontSize: '2.5rem', marginTop: '1rem'}}>What Our Clients Say</h2>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <QuoteIcon />
            <p className="quote-text">"MKS Consultant transformed our vision into reality. Their attention to structural detail and Vastu compliance was impressive."</p>
            <div className="client-info"><div className="client-name">Rajesh Kumar</div><div className="client-role">Villa Owner, Madurai</div></div>
          </div>
          <div className="testimonial-card">
            <QuoteIcon />
            <p className="quote-text">"Professional, timely, and transparent. They handled everything from approval drawings to the final handover seamlessly."</p>
            <div className="client-info"><div className="client-name">Priya Sundar</div><div className="client-role">Commercial Developer</div></div>
          </div>
          <div className="testimonial-card">
            <QuoteIcon />
            <p className="quote-text">"The interior design team perfectly captured the modern aesthetic we wanted while keeping the budget in check."</p>
            <div className="client-info"><div className="client-name">Anand & Meera</div><div className="client-role">Home Renovation</div></div>
          </div>
        </div>
      </section>
      

      {/* 9. LET'S TALK SECTION */}
      <section className="lets-talk-section">
        <div className="lets-talk-bg-text">CONTACT</div>
        <div className="lets-talk-content">
          <p className="lets-talk-pre-header">Have a project in mind?</p>
          <div className="lets-talk-heading">LET'S TALK <button className="lets-talk-btn"><ArrowRight size={32} color="black" /></button></div>
          <span className="lets-talk-email">info@mksconsultant.in</span>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand"><h2>MKS Consultant</h2><p>Building the future of Madurai with integrity, quality, and architectural excellence.</p></div>
          <div className="footer-col"><h4>Services</h4><ul><li><a href="#">Residential Construction</a></li><li><a href="#">Commercial Complex</a></li><li><a href="#">Interior Design</a></li><li><a href="#">Renovation</a></li></ul></div>
          <div className="footer-col"><h4>Company</h4><ul><li><a href="#">About Us</a></li><li><a href="#">Projects Gallery</a></li><li><a href="#">Careers</a></li><li><a href="#">Contact</a></li></ul></div>
          <div className="footer-col"><h4>Contact</h4><ul><li><a href="#">Madurai, Tamil Nadu</a></li><li><a href="#">+91 98765 43210</a></li><li><a href="#">info@mksconsultant.in</a></li></ul></div>
        </div>
        <div style={{marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #eee', fontSize: '0.9rem', color: '#666', textAlign: 'center'}}>© {new Date().getFullYear()} MKS Consultant. All rights reserved.</div>
      </footer>
    </>
  );
};

export default Home;