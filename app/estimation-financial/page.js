'use client';

import React from 'react';
import Link from 'next/link';

// --- CUSTOM ICONS ---
const CalculatorIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2"></rect>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="16" y1="14" x2="16" y2="14.01"></line>
    <line x1="12" y1="14" x2="12" y2="14.01"></line>
    <line x1="8" y1="14" x2="8" y2="14.01"></line>
    <line x1="16" y1="18" x2="16" y2="18.01"></line>
    <line x1="12" y1="18" x2="12" y2="18.01"></line>
    <line x1="8" y1="18" x2="8" y2="18.01"></line>
  </svg>
);

const FileTextIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const BankIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="21" x2="21" y2="21"></line>
    <line x1="5" y1="21" x2="5" y2="10"></line>
    <line x1="19" y1="21" x2="19" y2="10"></line>
    <line x1="9" y1="21" x2="9" y2="10"></line>
    <line x1="15" y1="21" x2="15" y2="10"></line>
    <path d="M2 10h20"></path>
    <path d="M12 3L2 10h20L12 3z"></path>
  </svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const ChartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"></line>
    <line x1="12" y1="20" x2="12" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="14"></line>
  </svg>
);

export default function EstimationPage() {
  
  const services = [
    {
      id: "01",
      icon: <CalculatorIcon />,
      title: "Cost Estimation Services",
      desc: "Detailed material and labor cost breakdowns to ensure your project stays within budget from day one.",
      tags: ["Material Takeoff", "Labor Analysis", "Budget Planning"],
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "02",
      icon: <FileTextIcon />,
      title: "Construction & Bank Reports",
      desc: "Professional valuation reports required for bank approvals, legal compliance, and project tracking.",
      tags: ["Valuation", "Bank Format", "Progress Reports"],
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "03",
      icon: <BankIcon />,
      title: "Bank Loan Assistance",
      desc: "End-to-end support in preparing technical documents to secure home and construction loans faster.",
      tags: ["Loan Eligibility", "Doc Prep", "Lender Liaison"],
      img: "https://images.unsplash.com/photo-1565514020176-dbf227747046?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="page-wrapper">
      {/* --- CSS STYLES --- */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

        :root {
          --bg-light: #ffffff;
          --text-primary: #1a1a1a;
          --text-secondary: #555555;
          --card-bg: #f9f9f9;
          --border-color: #e5e5e5;
          --btn-black: #1a1a1a;
          --accent-gold: #D4AF37; /* Professional Finance Accent */
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Manrope', sans-serif;
          background-color: var(--bg-light);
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
          /* Subtle Finance Grid Background */
          background-image: 
            linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .container {
          width: 100%;
          max-width: 1400px;
        }

        /* --- HERO SECTION --- */
        .hero-section {
          padding: 140px 0 100px 0;
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border: 1px solid var(--border-color);
          border-radius: 999px;
          background: white;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 32px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.03);
        }

        .main-title {
          font-size: 4.5rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-primary);
          margin-bottom: 24px;
          letter-spacing: -1.5px;
        }

        .main-title span {
          color: var(--text-secondary); /* Greyed out word */
          font-weight: 300;
        }

        .subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 650px;
          margin: 0 auto 60px auto;
        }

        /* --- STATS BAR --- */
        .stats-bar {
          display: flex;
          justify-content: center;
          gap: 60px;
          margin-bottom: 100px;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          padding: 30px 0;
        }

        .stat-item {
          text-align: center;
        }

        .stat-val {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          display: block;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
        }

        /* --- SERVICES SECTION --- */
        .services-wrapper {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 120px;
        }

        /* FINANCIAL CARD DESIGN */
        .fin-card {
          background-color: white;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
          height: 100%;
          position: relative;
          cursor: pointer;
        }

        .fin-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.06);
          border-color: var(--text-primary);
        }

        /* Image Half */
        .card-img-wrapper {
          width: 100%;
          height: 240px;
          overflow: hidden;
          position: relative;
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
          filter: grayscale(100%); /* B&W initially for professional look */
        }

        .fin-card:hover .card-img {
          transform: scale(1.08);
          filter: grayscale(0%); /* Color on hover */
        }

        /* Content Half */
        .card-content {
          padding: 32px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          background: white;
          position: relative;
          z-index: 2;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .icon-box {
          width: 48px;
          height: 48px;
          background-color: var(--card-bg);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          border: 1px solid transparent;
          transition: all 0.3s ease;
        }

        .fin-card:hover .icon-box {
          background-color: var(--text-primary);
          color: white;
        }

        .card-id {
          font-size: 0.9rem;
          font-weight: 800;
          color: rgba(0,0,0,0.1);
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 12px;
          line-height: 1.3;
        }

        .card-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
          flex-grow: 1;
        }

        .tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 30px;
        }

        .mini-tag {
          font-size: 0.75rem;
          background: var(--card-bg);
          padding: 4px 10px;
          border-radius: 4px;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .action-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
        }

        .learn-text {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .arrow-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .fin-card:hover .arrow-circle {
          background-color: var(--text-primary);
          border-color: var(--text-primary);
          color: white;
          transform: rotate(-45deg); /* Diagonal arrow effect */
        }

        /* --- CTA SECTION --- */
        .cta-section {
          background-color: var(--btn-black);
          border-radius: 30px;
          padding: 80px 40px;
          text-align: center;
          color: white;
          position: relative;
          overflow: hidden;
        }

        /* Abstract Pattern for CTA */
        .cta-section::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background-image: radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px);
            background-size: 30px 30px;
            opacity: 0.3;
        }

        .cta-content {
            position: relative;
            z-index: 2;
        }

        .cta-title {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 20px;
        }

        .cta-btn {
            background-color: white;
            color: black;
            padding: 16px 32px;
            border-radius: 999px;
            font-weight: 700;
            border: none;
            cursor: pointer;
            font-size: 1rem;
            transition: transform 0.2s ease;
            margin-top: 20px;
        }

        .cta-btn:hover {
            transform: scale(1.05);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .services-wrapper {
            grid-template-columns: repeat(2, 1fr);
          }
          .main-title { font-size: 3.5rem; }
        }

        @media (max-width: 768px) {
          .services-wrapper {
            grid-template-columns: 1fr;
          }
          .stats-bar {
            flex-direction: column;
            gap: 30px;
          }
          .main-title { font-size: 2.8rem; }
          .hero-section { padding-top: 80px; }
        }
      `}</style>

      <div className="container">
        
        {/* --- HERO --- */}
        <header className="hero-section">
          <div className="hero-badge">
            <ChartIcon />
            <span>Financial & Estimation</span>
          </div>
          <h1 className="main-title">
            Precision in <br/>
            <span>Budgeting & Finance.</span>
          </h1>
          <p className="subtitle">
            Secure your project's future with accurate estimations and financial planning. 
            We bridge the gap between design vision and economic reality.
          </p>

          <div className="stats-bar">
            <div className="stat-item">
              <span className="stat-val">98%</span>
              <span className="stat-label">Loan Approval Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-val">±2%</span>
              <span className="stat-label">Estimation Accuracy</span>
            </div>
            <div className="stat-item">
              <span className="stat-val">500+</span>
              <span className="stat-label">Projects Funded</span>
            </div>
          </div>
        </header>

        {/* --- SERVICE CARDS (3 COLUMNS) --- */}
        <div className="services-wrapper">
          {services.map((service) => (
            <div key={service.id} className="fin-card">
              
              <div className="card-img-wrapper">
                <img src={service.img} alt={service.title} className="card-img" />
              </div>

              <div className="card-content">
                <div className="card-header">
                  <div className="icon-box">
                    {service.icon}
                  </div>
                  <span className="card-id">{service.id}</span>
                </div>

                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.desc}</p>

                <div className="tags-row">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="mini-tag">{tag}</span>
                  ))}
                </div>

                <div className="action-row">
                  <span className="learn-text">Get Details</span>
                  <div className="arrow-circle">
                    <ArrowRight />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* --- CTA FOOTER --- */}
        <section className="cta-section">
            <div className="cta-content">
                <h2 className="cta-title">Ready to secure your funding?</h2>
                <p>Get a precise estimation report tailored for bank approvals today.</p>
                <button className="cta-btn">Get Estimation Quote</button>
            </div>
        </section>

      </div>
    </div>
  );
}