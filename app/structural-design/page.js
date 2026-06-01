'use client';

import React from 'react';
import Link from 'next/link';

// --- ICONS ---
const BlueprintIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12h20"></path>
    <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"></path>
    <path d="M4 12V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8"></path>
    <path d="M10 2v20"></path>
    <path d="M14 2v20"></path>
  </svg>
);

const CheckCircle = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function StructuralDesignPage() {
  
  // Categorized the 14 items into 4 Logical Groups for better UX
  const sections = [
    {
      id: "01",
      title: "Foundation & Layouts",
      desc: "The critical groundwork. Precise layouts for earthwork and load-bearing footings.",
      isPremium: true,
      items: [
        { title: "Column Center Line Drawing", img: "https://images.unsplash.com/photo-1621905252507-b35492ccba0b?auto=format&fit=crop&q=80&w=600" },
        { title: "Foundation Earth Work Layout", img: "https://images.unsplash.com/photo-1590486803833-1c5dc8ce84ac?auto=format&fit=crop&q=80&w=600" },
        { title: "Earth Beam, Plinth Beam & Belt Layout", img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600" },
        { title: "Footing Cross Sectional Details", img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600" }
      ]
    },
    {
      id: "02",
      title: "Reinforcement Scheduling",
      desc: "Detailed steel calculations and cross-sectional drawings for structural integrity.",
      isPremium: true,
      items: [
        { title: "Column & Footing Reinforcement", img: "https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&q=80&w=600" },
        { title: "Column Cross Sectional Details", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" },
        { title: "Beam Reinforcement Details", img: "https://images.unsplash.com/photo-1599694726477-961d3bb7e54f?auto=format&fit=crop&q=80&w=600" },
        { title: "Slab Reinforcement (N-S & E-W)", img: "https://images.unsplash.com/photo-1517581177697-a533188e1619?auto=format&fit=crop&q=80&w=600" }
      ]
    },
    {
      id: "03",
      title: "Superstructure & Roofing",
      desc: "Horizontal framing details spanning living spaces and overhead structures.",
      isPremium: true,
      items: [
        { title: "Roof Slab & Beam Layout", img: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&q=80&w=600" },
        { title: "Lintel Beam, Loft & Sunshade", img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&q=80&w=600" },
        { title: "Staircase Reinforcement", img: "https://images.unsplash.com/photo-1596238623666-67096e22e541?auto=format&fit=crop&q=80&w=600" },
        { title: "Stair Headroom Details", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" }
      ]
    },
    {
      id: "04",
      title: "Utilities & Estimation",
      desc: "Specialized utility structures and material quantity estimation reports.",
      isPremium: true,
      items: [
        { title: "Water Tank & Sump Details", img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=600" },
        { title: "Bar Bending Schedule (BBS)", img: "https://images.unsplash.com/photo-1581093458791-9f302e6d8659?auto=format&fit=crop&q=80&w=600" },
        { title: "Estimation for Curtailment", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600" },
        { title: "Material Quantity Reports", img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600" }
      ]
    }
  ];

  return (
    <div className="page-wrapper">
      {/* --- CSS STYLES --- */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

        :root {
          --bg-white: #ffffff;
          --text-primary: #1a1a1a;
          --text-secondary: #555555;
          --border-color: #e0e0e0;
          --btn-black: #1a1a1a;
          --accent-light: #f5f5f5;
          --card-hover: #fafafa;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Manrope', sans-serif;
          background-color: var(--bg-white);
          color: var(--text-primary);
          -webkit-font-smoothing: antialiased;
        }
      `}</style>

      <style jsx>{`
        .page-wrapper {
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 20px 120px 20px;
          /* Engineering Grid Background */
          background-image: 
            linear-gradient(#f0f0f0 1px, transparent 1px),
            linear-gradient(90deg, #f0f0f0 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .container {
          width: 100%;
          max-width: 1400px;
        }

        /* --- HERO SECTION --- */
        .hero-section {
          padding: 120px 0 100px 0;
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 20px;
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.03);
        }

        .main-title {
          font-size: 4.5rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-primary);
          margin-bottom: 24px;
          letter-spacing: -2px;
        }

        .main-title span {
          color: var(--text-secondary);
          font-weight: 300;
        }

        .subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }

        /* --- SECTION WRAPPER --- */
        .section-wrapper {
          margin-bottom: 120px;
        }

        /* Section Header Bar */
        .section-bar {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 24px;
        }

        .section-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .section-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .section-number {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-secondary);
          opacity: 0.5;
        }

        .premium-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          background: #fff0f0;
          color: #d32f2f;
          border: 1px solid #ffcccc;
          padding: 4px 10px;
          border-radius: 999px;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
          letter-spacing: -0.5px;
        }

        .section-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin-top: 8px;
        }

        .browse-link {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          text-decoration: none;
          padding: 10px 20px;
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 999px;
          transition: all 0.2s ease;
        }

        .browse-link:hover {
          background: var(--btn-black);
          color: white;
          border-color: var(--btn-black);
        }

        /* --- CARDS GRID --- */
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .drawing-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
          cursor: pointer;
          group: hover;
        }

        .image-box {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3; /* Landscape orientation typical for drawings */
          border-radius: 20px;
          overflow: hidden;
          background-color: var(--accent-light);
          border: 1px solid transparent;
          transition: all 0.3s ease;
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          filter: grayscale(100%); /* Technical B&W feel */
        }

        .drawing-card:hover .card-img {
          transform: scale(1.08);
          filter: grayscale(0%);
        }

        /* Blueprint Overlay Effect */
        .image-overlay {
          position: absolute;
          inset: 0;
          background: rgba(26, 26, 26, 0.05); /* Subtle dark tint */
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .drawing-card:hover .image-overlay {
            opacity: 1;
        }

        /* Floating Icon */
        .float-icon {
          position: absolute;
          bottom: 12px;
          right: 12px;
          width: 36px;
          height: 36px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .drawing-card:hover .float-icon {
          opacity: 1;
          transform: translateY(0);
        }

        .card-info {
          padding: 0 4px;
        }

        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
          margin-bottom: 4px;
        }

        .card-status {
          font-size: 0.8rem;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* --- CTA SECTION --- */
        .cta-section {
          background-color: var(--btn-black);
          border-radius: 30px;
          padding: 80px;
          text-align: center;
          color: white;
          margin-top: 60px;
        }

        .cta-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .cta-btn {
          display: inline-block;
          background: white;
          color: black;
          padding: 16px 36px;
          border-radius: 999px;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.2s;
        }
        
        .cta-btn:hover { transform: scale(1.05); }

        /* Responsive */
        @media (max-width: 1200px) {
          .main-title { font-size: 3.5rem; }
        }

        @media (max-width: 1024px) {
          .cards-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .main-title { font-size: 2.5rem; }
          .section-bar { flex-direction: column; align-items: flex-start; gap: 20px; }
          .cards-grid { grid-template-columns: 1fr; }
          .image-box { aspect-ratio: 16/9; }
        }
      `}</style>

      <div className="container">
        
        {/* --- HERO HEADER --- */}
        <header className="hero-section">
          <div className="hero-badge">
            <BlueprintIcon />
            <span>Technical Engineering</span>
          </div>
          <h1 className="main-title">
            Structural Design <br/>
            <span>& Detailing.</span>
          </h1>
          <p className="subtitle">
            Technical design to make your structure strong, safe, and build-ready. 
            From foundation to finish, every detail is calculated for stability.
          </p>
        </header>

        {/* --- DYNAMIC SECTIONS --- */}
        {sections.map((section) => (
          <div key={section.id} className="section-wrapper">
            
            {/* Section Header */}
            <div className="section-bar">
              <div className="section-info">
                <div className="section-meta">
                  <span className="section-number">{section.id}</span>
                  <div className="premium-pill">
                    {section.isPremium && <LockIcon />}
                    <span>Premium</span>
                  </div>
                </div>
                <h2 className="section-title">{section.title}</h2>
                <p className="section-desc">{section.desc}</p>
              </div>
              
              <Link href="#" className="browse-link">
                View Specs
                <ArrowRight />
              </Link>
            </div>

            {/* Cards Grid */}
            <div className="cards-grid">
              {section.items.map((item, idx) => (
                <div key={idx} className="drawing-card">
                  
                  <div className="image-box">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="card-img" 
                    />
                    <div className="image-overlay"></div>
                    <div className="float-icon">
                      <ArrowRight />
                    </div>
                  </div>

                  <div className="card-info">
                    <h3 className="card-title">{item.title}</h3>
                    <div className="card-status">
                      <CheckCircle />
                      <span>Ready for Construction</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        ))}

        {/* --- FOOTER CTA --- */}
        <div className="cta-section">
          <h2 className="cta-title">Ready to Start Building?</h2>
          <p style={{marginBottom: '40px', opacity: 0.8}}>Ensure your project's longevity with our certified structural engineering services.</p>
          <Link href="/contact" className="cta-btn">
            Get a Structural Quote
          </Link>
        </div>

      </div>
    </div>
  );
}