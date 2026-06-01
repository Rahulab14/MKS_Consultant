'use client';

import React from 'react';
import Link from 'next/link';

// --- ICONS ---
const SunIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);

const CompassIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="spin-slow">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);

const BuildingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="22" x2="9" y2="22.01"></line><line x1="15" y1="22" x2="15" y2="22.01"></line><line x1="9" y1="18" x2="9" y2="18.01"></line><line x1="15" y1="18" x2="15" y2="18.01"></line><line x1="9" y1="14" x2="9" y2="14.01"></line><line x1="15" y1="14" x2="15" y2="14.01"></line></svg>
);

const FactoryIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"></path><path d="M8 22v-6l4-4v10"></path><path d="M12 12V2h10v20"></path><path d="M12 2L8 6"></path></svg>
);

const LeafIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);

export default function VastuPage() {
  
  // --- DOWNLOAD FUNCTION ---
  const handleDownload = async (imageUrl, imageName) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      // Clean the image name to be safe for filenames
      const cleanName = imageName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      link.download = `${cleanName}_vastu_plan.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading image:', error);
      // Fallback: just open in new tab if fetch fails
      window.open(imageUrl, '_blank');
    }
  };

  // BENTO GRID DATA
  const buildings = [
    {
      id: 1,
      title: "Residential Building",
      desc: "Vaastu-aligned villa layout with maximum sunlight and ventilation.",
      img: "https://images.unsplash.com/photo-1600596542815-e32c8ec22dc2?auto=format&fit=crop&q=80&w=800",
      colSpan: "col-span-2",
      icon: <HomeIcon />
    },
    {
      id: 2,
      title: "Commercial Complex",
      desc: "Optimized space for offices maintaining positive flow.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
      colSpan: "col-span-1",
      icon: <BuildingIcon />
    },
    {
      id: 3,
      title: "Apartment Building",
      desc: "Layouts designed for peace, safety, and energy efficiency.",
      img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600",
      colSpan: "col-span-1",
      icon: <BuildingIcon />
    },
    {
      id: 4,
      title: "Industrial Warehouse",
      desc: "Functional spaces with Vaastu considerations for productivity.",
      img: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800",
      colSpan: "col-span-2",
      icon: <FactoryIcon />
    },
    {
      id: 5,
      title: "Factory Building",
      desc: "Creates objects efficiently without exposing creation logic.",
      img: "https://images.unsplash.com/photo-1565514020176-dbf227747046?auto=format&fit=crop&q=80&w=1200",
      colSpan: "col-span-3", // Full Width
      icon: <FactoryIcon />
    }
  ];

  const benefits = [
    { title: "Positive Energy", desc: "Ensures harmony and positive vibrations throughout your space." },
    { title: "Health & Wellbeing", desc: "Supports physical and mental wellness of the occupants." },
    { title: "Financial Prosperity", desc: "Enhances wealth, stability, and growth opportunities." },
    { title: "Better Relationships", desc: "Promotes peace, understanding, and good interpersonal connections." },
    { title: "Success & Growth", desc: "Boosts career progress, business success, and personal growth." },
    { title: "Spiritual Harmony", desc: "Balances energies to create a calm and spiritually uplifting environment." },
    { title: "Mental Clarity", desc: "Reduces stress and enhances focus and concentration." },
    { title: "Safe Environment", desc: "Ensures protection from negative influences and accidents." },
    { title: "Enhanced Creativity", desc: "Stimulates innovative thinking and problem-solving abilities." },
    { title: "Balanced Lifestyle", desc: "Promotes a disciplined, balanced, and fulfilling life." }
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
          --card-bg: #f9f9f9;
          --hover-bg: #1a1a1a;
          --hover-text: #ffffff;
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
        }

        .container {
          width: 100%;
          max-width: 1400px;
        }

        /* --- ZEN HERO SECTION --- */
        .hero-section {
          padding: 120px 0 100px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
        }

        .compass-wrapper {
          margin-bottom: 40px;
          opacity: 0.1;
          animation: spin 20s linear infinite;
        }

        .hero-pill {
          border: 1px solid var(--border-color);
          border-radius: 999px;
          padding: 8px 20px;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--text-secondary);
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .main-title {
          font-size: 4rem;
          font-weight: 300;
          line-height: 1.1;
          margin-bottom: 24px;
          color: var(--text-primary);
        }
        
        .main-title span {
            font-weight: 800;
            display: block;
        }

        .subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.6;
        }

        /* --- BENTO GRID SECTION --- */
        .bento-section {
          margin-bottom: 140px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          padding: 0 10px;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
        }

        .bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 350px;
          gap: 20px;
        }

        .bento-card {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          background: var(--card-bg);
          border: 1px solid transparent;
          transition: all 0.4s ease;
          group: hover;
          cursor: pointer;
        }

        .bento-card:hover {
          transform: scale(0.99);
          border-color: var(--text-primary);
        }

        /* Span Helpers */
        .col-span-1 { grid-column: span 1; }
        .col-span-2 { grid-column: span 2; }
        .col-span-3 { grid-column: span 3; }

        .card-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
          filter: grayscale(100%);
        }

        .bento-card:hover .card-bg-img {
          transform: scale(1.05);
          filter: grayscale(0%);
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%);
          z-index: 1;
        }

        /* Download Button Styles */
        .download-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          opacity: 0;
          transform: translateY(-10px);
          transition: all 0.3s ease;
          z-index: 10;
        }

        .download-btn:hover {
          background: white;
          color: black;
        }

        .bento-card:hover .download-btn {
          opacity: 1;
          transform: translateY(0);
        }

        .card-content {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 30px;
          z-index: 2;
          color: white;
        }

        .card-icon-box {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(5px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .card-desc {
          font-size: 0.95rem;
          opacity: 0.8;
          line-height: 1.5;
          max-width: 90%;
        }

        /* --- BENEFITS SECTION --- */
        .benefits-section {
          width: 100%;
          background-color: #fafafa;
          border-radius: 30px;
          padding: 80px 40px;
        }

        .benefits-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .benefit-card {
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 0.3s ease;
          cursor: default;
        }

        .benefit-card:hover {
          background: var(--hover-bg);
          border-color: var(--hover-bg);
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.15);
        }

        .benefit-icon {
          width: 40px;
          height: 40px;
          border: 1px solid var(--border-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          transition: all 0.3s ease;
        }

        .benefit-card:hover .benefit-icon {
          border-color: rgba(255,255,255,0.3);
          color: white;
        }

        .benefit-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          transition: color 0.3s ease;
        }

        .benefit-card:hover .benefit-title {
          color: white;
        }

        .benefit-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
          transition: color 0.3s ease;
        }

        .benefit-card:hover .benefit-desc {
          color: rgba(255,255,255,0.7);
        }

        /* --- CTA --- */
        .cta-wrapper {
          display: flex;
          justify-content: center;
          margin-top: 80px;
        }

        .cta-btn {
          background: var(--btn-black);
          color: white;
          padding: 18px 40px;
          border-radius: 999px;
          font-weight: 700;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          transition: transform 0.2s ease;
        }
        
        .cta-btn:hover { transform: scale(1.05); }

        @keyframes spin { 100% { transform: rotate(360deg); } }

        /* Responsive */
        @media (max-width: 1024px) {
          .bento-grid { grid-template-columns: repeat(2, 1fr); }
          .col-span-2 { grid-column: span 2; }
          .col-span-3 { grid-column: span 2; }
          .main-title { font-size: 3rem; }
        }

        @media (max-width: 640px) {
          .main-title { font-size: 2.5rem; }
          .bento-grid { grid-template-columns: 1fr; grid-auto-rows: 300px; }
          .col-span-1, .col-span-2, .col-span-3 { grid-column: span 1; }
          .benefits-section { padding: 40px 20px; }
        }
      `}</style>

      <div className="container">
        
        {/* --- HERO SECTION --- */}
        <header className="hero-section">
          <div className="compass-wrapper">
            <CompassIcon />
          </div>
          <div className="hero-pill">
            <SunIcon />
            <span>Balance & Harmony</span>
          </div>
          <h1 className="main-title">
            Vastu-Compliant <br/>
            <span>Building Plans.</span>
          </h1>
          <p className="subtitle">
            Every drawing we create comes with a Vaastu-aligned plan for harmony, safety, and efficiency. 
            We blend ancient wisdom with modern architecture.
          </p>
        </header>

        {/* --- BENTO GRID: BUILDING TYPES --- */}
        <div className="bento-section">
          <div className="section-header">
            <h2 className="section-title">Designed for every purpose.</h2>
          </div>
          
          <div className="bento-grid">
            {buildings.map((item) => (
              <div key={item.id} className={`bento-card ${item.colSpan}`}>
                <img src={item.img} alt={item.title} className="card-bg-img" />
                <div className="card-overlay"></div>
                
                {/* --- DOWNLOAD BUTTON ADDED HERE --- */}
                <button 
                  className="download-btn"
                  title="Download Vastu Plan"
                  onClick={(e) => {
                    e.stopPropagation(); // Stop click from triggering card navigation if any
                    handleDownload(item.img, item.title);
                  }}
                >
                  <DownloadIcon />
                </button>
                {/* ---------------------------------- */}

                <div className="card-content">
                  <div className="card-icon-box">{item.icon}</div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- BENEFITS: INTERACTIVE CARDS --- */}
        <section className="benefits-section">
          <div className="benefits-header">
            <h2 className="section-title">The Benefits of Balance</h2>
            <p style={{color: '#666', marginTop: '10px'}}>Why integrating Vastu matters for your lifestyle.</p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">
                  <LeafIcon />
                </div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-desc">{benefit.desc}</p>
              </div>
            ))}
          </div>

          <div className="cta-wrapper">
            <Link href="/contact" className="cta-btn">
              Get Your Vastu Plan
              <ArrowRight />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}