"use client";

import React, { useState, useEffect } from 'react';


const Home = () => {
  // --- CUSTOM ICONS (No external dependencies) ---
  const ArrowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );

  const ArrowIconLeft = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );

  const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );

  // --- COMPONENT LOGIC ---
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* --- GLOBAL STYLES --- */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;700&display=swap');

          :root {
            --bg-color: #ffffff;
            --text-main: #1a1a1a;
            --text-muted: #666666;
            --border-color: #e0e0e0;
            --card-bg: #f8f8f8;
            --accent-black: #000000;
            --accent-white: #ffffff;
            --transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          }

          body, html {
            margin: 0;
            padding: 0;
            font-family: 'Manrope', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-main);
            overflow-x: hidden;
            scroll-behavior: smooth;
          }

          /* Utility Classes */
          .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 2rem;
          }

          .section-padding {
            padding: 6rem 0;
          }

          .pill-tag {
            border: 1px solid var(--border-color);
            border-radius: 999px;
            padding: 0.4rem 1rem;
            display: inline-block;
            font-size: 0.85rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          .btn-circle {
            background-color: var(--accent-white);
            color: var(--text-main);
            border-radius: 50%;
            width: 48px;
            height: 48px;
            display: grid;
            place-items: center;
            cursor: pointer;
            transition: var(--transition);
          }
          .btn-circle:hover { transform: scale(1.1); }

          /* --- 1. HERO SECTION --- */
          .hero-section {
            height: 100vh;
            width: 100%;
            position: relative;
            display: flex;
            align-items: flex-end;
            justify-content: flex-start;
            padding-bottom: 4rem;
            color: white;
            overflow: hidden;
          }

          .hero-bg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: 0;
            animation: zoomIn 20s infinite alternate;
          }

          .hero-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 100%);
            z-index: 1;
          }

          .hero-content {
            position: relative;
            z-index: 2;
            padding: 0 4rem;
            max-width: 900px;
          }

          .hero-title {
            font-size: 5rem;
            font-weight: 700;
            line-height: 1;
            margin-bottom: 1.5rem;
            letter-spacing: -0.02em;
          }

          .hero-subtitle {
            font-size: 1.2rem;
            opacity: 0.9;
            max-width: 600px;
            margin-bottom: 2rem;
            line-height: 1.6;
          }

          .hero-btn {
            background: white;
            color: black;
            border: none;
            padding: 1rem 2rem;
            font-size: 1rem;
            font-weight: 600;
            border-radius: 999px;
            cursor: pointer;
            transition: var(--transition);
          }
          .hero-btn:hover { background: #f0f0f0; transform: translateY(-2px); }

          /* --- 2. ORIGINAL INTRO LAYOUT (Theme) --- */
          .intro-section {
            padding: 6rem 4rem;
            min-height: auto; /* Changed from 100vh to flow naturally */
          }

          .header-button {
            background-color: transparent;
            border: 1px solid var(--border-color);
            border-radius: 999px;
            padding: 0.5rem 1.2rem;
            font-size: 0.9rem;
            cursor: pointer;
            transition: var(--transition);
            display: block;
            margin: 0 auto 2rem auto;
          }
          .header-button:hover { background-color: #f5f5f5; }

          .main-title {
            font-size: 3.5rem;
            font-weight: 500;
            text-align: center;
            max-width: 900px;
            margin: 0 auto 4rem auto;
            line-height: 1.2;
          }

          .bento-grid {
            display: grid;
            grid-template-columns: 1fr 1.5fr 1.2fr;
            gap: 2rem;
            align-items: start;
          }

          /* Left Column specific */
          .intro-left h2 {
            font-size: 1.8rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
            line-height: 1.3;
          }
          .learn-more-btn {
            background-color: var(--text-main);
            color: var(--bg-color);
            border: none;
            border-radius: 999px;
            padding: 0.8rem 1.5rem;
            font-size: 1rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.8rem;
          }
          .learn-more-btn .icon-circle {
            background: white;
            color: black;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Card Components */
          .theme-card {
            position: relative;
            border-radius: 24px;
            overflow: hidden;
            color: white;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
          
          .card-center { height: 550px; }
          .card-right { height: 350px; }

          .theme-card img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s ease;
          }
          .theme-card:hover img { transform: scale(1.05); }

          .theme-card::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.6), transparent 60%);
          }

          .card-inner {
            position: relative;
            z-index: 10;
            padding: 1.5rem;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .glass-tag {
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 999px;
            padding: 0.4rem 1rem;
            font-size: 0.8rem;
            align-self: flex-start;
          }

          .card-text-large { font-size: 1.4rem; line-height: 1.4; margin-bottom: 1rem; }
          
          .card-footer-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .location-badge {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 0.9rem;
            background: rgba(0,0,0,0.3);
            padding: 4px 10px;
            border-radius: 20px;
            backdrop-filter: blur(4px);
          }
          .location-badge::before { content: '●'; color: #4ade80; font-size: 0.6rem; }

          .right-col-desc {
            margin-top: 1.5rem;
            color: var(--text-muted);
            line-height: 1.6;
            font-size: 0.95rem;
          }

          .nav-arrows {
            display: flex;
            gap: 0.5rem;
            margin-top: 1.5rem;
            justify-content: flex-end;
          }
          .nav-btn {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            border: 1px solid var(--border-color);
            display: grid;
            place-items: center;
            background: transparent;
            cursor: pointer;
            transition: var(--transition);
          }
          .nav-btn.dark { background: var(--text-main); color: white; border: none; }
          .nav-btn:hover { opacity: 0.7; }


          /* --- 3. SERVICES SECTION (Civil Engineering) --- */
          .services-section {
            background-color: #f9f9f9;
            padding: 6rem 4rem;
          }

          .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
          }

          .service-card {
            background: white;
            padding: 2.5rem;
            border-radius: 24px;
            border: 1px solid rgba(0,0,0,0.05);
            transition: var(--transition);
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.05);
            border-color: black;
          }

          .service-icon {
            width: 60px;
            height: 60px;
            background: #f0f0f0;
            border-radius: 16px;
            display: grid;
            place-items: center;
            font-size: 1.5rem;
          }

          .service-title { font-size: 1.5rem; font-weight: 600; }
          .service-desc { color: var(--text-muted); line-height: 1.6; }
          
          .service-list {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          .service-list li {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 0.5rem;
            font-size: 0.9rem;
            color: #444;
          }

          /* --- 4. STATS STRIP --- */
          .stats-strip {
            background: var(--text-main);
            color: white;
            padding: 4rem 4rem;
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            gap: 2rem;
            text-align: center;
          }
          .stat-item h3 { font-size: 3rem; font-weight: 300; margin: 0; }
          .stat-item p { margin-top: 0.5rem; opacity: 0.7; font-size: 0.9rem; text-transform: uppercase; }

          /* --- FOOTER --- */
          .footer {
            background: white;
            padding: 4rem 4rem;
            border-top: 1px solid var(--border-color);
          }
          .footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 3rem;
          }
          .footer-brand h2 { font-size: 2rem; margin-bottom: 1rem; }
          .footer-brand p { color: var(--text-muted); max-width: 300px; }
          
          .footer-col h4 { font-size: 1rem; margin-bottom: 1.5rem; }
          .footer-col ul { list-style: none; padding: 0; }
          .footer-col li { margin-bottom: 0.8rem; }
          .footer-col a { color: var(--text-muted); text-decoration: none; transition: 0.2s; }
          .footer-col a:hover { color: black; }

          /* ANIMATIONS */
          @keyframes zoomIn {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
          }

          /* RESPONSIVE */
          @media (max-width: 1024px) {
            .hero-title { font-size: 3.5rem; }
            .bento-grid { grid-template-columns: 1fr; }
            .intro-left { text-align: center; margin-bottom: 2rem; }
            .intro-left .learn-more-btn { margin: 0 auto; }
            .card-center { height: 400px; }
            .services-grid { grid-template-columns: 1fr; }
            .footer-grid { grid-template-columns: 1fr; gap: 2rem; }
            .hero-content, .intro-section, .services-section, .stats-strip, .footer { padding-left: 1.5rem; padding-right: 1.5rem; }
          }
        `}
      </style>

      {/* --- JSX CONTENT --- */}
      
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <img 
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Architectural Marvel" 
          className="hero-bg" 
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">MKS Consultant</h1>
          <p className="hero-subtitle">
            Crafting resilient structures and timeless designs. From soil to skyline, we bring engineering precision to your vision in Madurai and beyond.
          </p>
          <button className="hero-btn">Start Your Project</button>
        </div>
      </section>

      {/* 2. INTRO SECTION (Your Themed Layout) */}
      <section className="intro-section">
        <button className="header-button">Who We Are</button>
        
        <h1 className="main-title">
          Innovative Engineering, Architectural Vision, Turning Ideas Into Landmarks
        </h1>

        <div className="bento-grid">
          {/* Col 1: Text */}
          <div className="intro-left">
            <span className="pill-tag">Our Legacy</span>
            <h2>
              MKS Consultant is a trusted architectural and civil engineering firm based in Madurai, specializing in residential and commercial excellence.
            </h2>
            <button className="learn-more-btn">
              Learn More
              <span className="icon-circle">
                <ArrowIcon />
              </span>
            </button>
          </div>

          {/* Col 2: Center Big Card */}
          <div className="theme-card card-center">
            <img
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80"
              alt="Modern Structure"
            />
            <div className="card-inner">
              <span className="glass-tag">Structural Design</span>
              <div>
                <p className="card-text-large">
                  Delivering over 560+ successful milestones with structural precision and Vastu harmony.
                </p>
                <div className="card-footer-row">
                  <span className="location-badge">MDU, Tamil Nadu</span>
                  <div className="btn-circle">
                    <ArrowIcon />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Right Side */}
          <div className="intro-right">
            <div className="theme-card card-right">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Interior view"
              />
              <div className="card-inner">
                <span className="glass-tag">Interior & Vastu</span>
                <div className="card-footer-row">
                  <span className="location-badge">Site 42, KK Nagar</span>
                  <div className="btn-circle">
                    <ArrowIcon />
                  </div>
                </div>
              </div>
            </div>
            <p className="right-col-desc">
              Bridging traditional wisdom with modern innovation to shape a smarter, more resilient future for our clients. We handle everything from approval drawings to key handover.
            </p>
            <div className="nav-arrows">
              <button className="nav-btn"><ArrowIconLeft /></button>
              <button className="nav-btn dark"><ArrowIcon /></button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS STRIP */}
      <section className="stats-strip">
        <div className="stat-item">
          <h3>12+</h3>
          <p>Years Experience</p>
        </div>
        <div className="stat-item">
          <h3>560+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat-item">
          <h3>100%</h3>
          <p>Client Satisfaction</p>
        </div>
        <div className="stat-item">
          <h3>25+</h3>
          <p>Cities Covered</p>
        </div>
      </section>

      {/* 4. SERVICES SECTION (Civil Engineering Focus) */}
      <section className="services-section">
        <span className="pill-tag">What We Do</span>
        <h2 style={{fontSize: '2.5rem', marginTop: '0.5rem', maxWidth: '600px'}}>Comprehensive Civil Engineering Solutions</h2>
        
        <div className="services-grid">
          {/* Service 1 */}
          <div className="service-card">
            <div className="service-icon">🏗️</div>
            <h3 className="service-title">Construction & Management</h3>
            <p className="service-desc">
              End-to-end construction services. We manage the labor, materials, and timeline so you can watch your dream home rise without the stress.
            </p>
            <ul className="service-list">
              <li><CheckIcon/> Turnkey Projects</li>
              <li><CheckIcon/> Material Procurement</li>
              <li><CheckIcon/> Site Supervision</li>
            </ul>
          </div>

          {/* Service 2 */}
          <div className="service-card">
            <div className="service-icon">📐</div>
            <h3 className="service-title">Structural & 3D Design</h3>
            <p className="service-desc">
              Precision engineering meets aesthetic beauty. We provide detailed structural drawings and photorealistic 3D elevations before a single brick is laid.
            </p>
            <ul className="service-list">
              <li><CheckIcon/> 2D Floor Plans</li>
              <li><CheckIcon/> 3D Front Elevations</li>
              <li><CheckIcon/> Structural Stability Reports</li>
            </ul>
          </div>

          {/* Service 3 */}
          <div className="service-card">
            <div className="service-icon">🗺️</div>
            <h3 className="service-title">Surveying & Approvals</h3>
            <p className="service-desc">
              Navigating the legalities and land details. Our team handles professional land surveying and DTCP/Corporation approval processes.
            </p>
            <ul className="service-list">
              <li><CheckIcon/> Digital Land Survey</li>
              <li><CheckIcon/> Blueprints for Approval</li>
              <li><CheckIcon/> Estimation & Costing</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>MKS Consultant</h2>
            <p>Building the future of Madurai with integrity, quality, and architectural excellence.</p>
          </div>
          
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Residential Construction</a></li>
              <li><a href="#">Commercial Complex</a></li>
              <li><a href="#">Interior Design</a></li>
              <li><a href="#">Renovation</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Projects Gallery</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="#">Madurai, Tamil Nadu</a></li>
              <li><a href="#">+91 98765 43210</a></li>
              <li><a href="#">info@mksconsultant.in</a></li>
            </ul>
          </div>
        </div>
        <div style={{marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #eee', fontSize: '0.9rem', color: '#666', textAlign: 'center'}}>
          © {new Date().getFullYear()} MKS Consultant. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Home;