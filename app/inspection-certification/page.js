// // 'use client';

// // import React, { useState } from 'react';
// // import Link from 'next/link';

// // // --- ICONS ---
// // const CheckCircle = () => (
// //   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //     <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
// //     <polyline points="22 4 12 14.01 9 11.01"></polyline>
// //   </svg>
// // );

// // const ArrowRight = () => (
// //   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //     <line x1="5" y1="12" x2="19" y2="12"></line>
// //     <polyline points="12 5 19 12 12 19"></polyline>
// //   </svg>
// // );

// // const ShieldIcon = () => (
// //   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
// //     <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
// //   </svg>
// // );

// // export default function InspectionPage() {
  
// //   // State to track which service is hovered
// //   const [activeId, setActiveId] = useState("01");

// //   const services = [
// //     {
// //       id: "01",
// //       title: "Ammonia Blueprints",
// //       category: "Documentation",
// //       desc: "Official government-grade ammonia prints and digital archiving. We ensure your blueprints meet every regulatory standard for long-term preservation.",
// //       tags: ["Govt. Compliant", "Archival Quality"],
// //       img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1000"
// //     },
// //     {
// //       id: "02",
// //       title: "Public Building Stability Certification & Moment Calculation Sheet",
// //       category: "Certification",
// //       desc: "Comprehensive structural stability analysis for high-occupancy buildings. Includes detailed moment calculation sheets required for legal clearances.",
// //       tags: ["Structural Audit", "Safety Grade A"],
// //       img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000"
// //     },
// //     {
// //       id: "03",
// //       title: "Site Inspections (Stability, Rebar Checking, Renovation)",
// //       category: "On-Site Verification",
// //       desc: "Boots-on-the-ground engineering. We verify rebar placement, concrete quality, and structural health before you pour a single drop of concrete.",
// //       tags: ["Rebar Check", "Renovation Audit"],
// //       img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
// //     }
// //   ];

// //   // Helper to get active image
// //   const activeService = services.find(s => s.id === activeId);

// //   return (
// //     <div className="page-wrapper">
// //       {/* --- CSS STYLES --- */}
// //       <style jsx global>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

// //         :root {
// //           --bg-color: #ffffff;
// //           --text-primary: #1a1a1a;
// //           --text-secondary: #666666;
// //           --border-color: #e0e0e0;
// //           --accent-black: #1a1a1a;
// //           --accent-light: #f5f5f5;
// //           --success-green: #10b981;
// //         }

// //         * { box-sizing: border-box; margin: 0; padding: 0; }

// //         body {
// //           font-family: 'Manrope', sans-serif;
// //           background-color: var(--bg-color);
// //           color: var(--text-primary);
// //           -webkit-font-smoothing: antialiased;
// //         }
// //       `}</style>

// //       <style jsx>{`
// //         .page-wrapper {
// //           min-height: 100vh;
// //           width: 100%;
// //           display: flex;
// //           flex-direction: column;
// //           align-items: center;
// //           padding: 0 40px;
// //         }

// //         .container {
// //           width: 100%;
// //           max-width: 1600px;
// //         }

// //         /* --- HERO HEADER --- */
// //         .header-section {
// //           padding: 100px 0 60px 0;
// //           border-bottom: 1px solid var(--border-color);
// //           margin-bottom: 60px;
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: flex-end;
// //         }

// //         .header-left {
// //           max-width: 800px;
// //         }

// //         .badge-pill {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 8px;
// //           border: 1px solid var(--border-color);
// //           border-radius: 999px;
// //           padding: 8px 16px;
// //           font-size: 0.85rem;
// //           font-weight: 600;
// //           margin-bottom: 24px;
// //           text-transform: uppercase;
// //           letter-spacing: 1px;
// //         }

// //         .main-title {
// //           font-size: 4rem;
// //           font-weight: 800;
// //           line-height: 1.1;
// //           color: var(--text-primary);
// //           letter-spacing: -1.5px;
// //         }

// //         .subtitle {
// //           font-size: 1.1rem;
// //           color: var(--text-secondary);
// //           margin-top: 20px;
// //           max-width: 500px;
// //           line-height: 1.6;
// //         }

// //         .header-stats {
// //           display: flex;
// //           gap: 40px;
// //         }
        
// //         .stat-box { text-align: right; }
// //         .stat-num { font-size: 2.5rem; font-weight: 700; display: block; line-height: 1; }
// //         .stat-label { font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }

// //         /* --- SPLIT LAYOUT --- */
// //         .content-grid {
// //           display: grid;
// //           grid-template-columns: 1.2fr 1fr; /* List is wider for text, Image is narrower */
// //           gap: 60px;
// //           min-height: 600px;
// //           padding-bottom: 100px;
// //         }

// //         /* --- LEFT: INTERACTIVE LIST --- */
// //         .list-column {
// //           display: flex;
// //           flex-direction: column;
// //         }

// //         .list-item {
// //           display: flex;
// //           gap: 24px;
// //           padding: 40px 0;
// //           border-bottom: 1px solid var(--border-color);
// //           cursor: pointer;
// //           transition: all 0.3s ease;
// //           opacity: 0.5; /* Dim inactive items */
// //         }

// //         .list-item.active {
// //           opacity: 1; /* Highlight active */
// //         }

// //         .item-number {
// //           font-size: 1.2rem;
// //           font-weight: 600;
// //           color: var(--text-secondary);
// //           padding-top: 5px;
// //         }

// //         .item-content {
// //           flex-grow: 1;
// //         }

// //         .item-title {
// //           font-size: 2rem;
// //           font-weight: 600;
// //           margin-bottom: 12px;
// //           line-height: 1.2;
// //           transition: color 0.3s ease;
// //         }
        
// //         .list-item:hover .item-title {
// //             color: black;
// //         }

// //         .item-desc {
// //           font-size: 1rem;
// //           color: var(--text-secondary);
// //           line-height: 1.6;
// //           max-width: 90%;
// //           margin-bottom: 20px;
// //           display: none; /* Hidden by default, shown when active */
// //         }
        
// //         .list-item.active .item-desc {
// //             display: block;
// //             animation: fadeIn 0.5s ease;
// //         }

// //         .item-footer {
// //           display: flex;
// //           align-items: center;
// //           gap: 12px;
// //           display: none; /* Hidden by default */
// //         }
        
// //         .list-item.active .item-footer {
// //             display: flex;
// //             animation: fadeIn 0.5s ease 0.1s forwards; /* Slight delay */
// //         }

// //         .tag-pill {
// //           font-size: 0.75rem;
// //           background: var(--accent-light);
// //           padding: 6px 12px;
// //           border-radius: 999px;
// //           font-weight: 600;
// //           color: var(--text-primary);
// //         }

// //         /* --- RIGHT: STICKY VISUAL --- */
// //         .visual-column {
// //           position: relative;
// //         }

// //         .sticky-wrapper {
// //           position: sticky;
// //           top: 40px; /* Sticks to top of screen while scrolling */
// //           height: 600px;
// //           width: 100%;
// //           border-radius: 20px;
// //           overflow: hidden;
// //           background-color: var(--accent-light);
// //         }

// //         .visual-img {
// //           width: 100%;
// //           height: 100%;
// //           object-fit: cover;
// //           transition: transform 0.7s cubic-bezier(0.19, 1, 0.22, 1);
// //         }
        
// //         /* Slight zoom effect when image changes or loads */
// //         .visual-img.animate {
// //             animation: zoomIn 0.7s ease;
// //         }

// //         .visual-overlay {
// //           position: absolute;
// //           bottom: 20px;
// //           left: 20px;
// //           right: 20px;
// //           background: rgba(255, 255, 255, 0.9);
// //           backdrop-filter: blur(10px);
// //           padding: 20px;
// //           border-radius: 16px;
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //         }

// //         .overlay-text h4 {
// //           margin: 0;
// //           font-size: 1rem;
// //           font-weight: 700;
// //         }
        
// //         .overlay-text p {
// //           margin: 0;
// //           font-size: 0.8rem;
// //           color: var(--text-secondary);
// //         }

// //         .action-circle {
// //           width: 48px;
// //           height: 48px;
// //           border-radius: 50%;
// //           background: var(--accent-black);
// //           color: white;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           cursor: pointer;
// //           transition: transform 0.2s ease;
// //         }
        
// //         .action-circle:hover {
// //             transform: scale(1.1);
// //         }

// //         /* Animations */
// //         @keyframes fadeIn {
// //             from { opacity: 0; transform: translateY(10px); }
// //             to { opacity: 1; transform: translateY(0); }
// //         }
        
// //         @keyframes zoomIn {
// //             from { transform: scale(1.1); }
// //             to { transform: scale(1); }
// //         }

// //         /* Responsive */
// //         @media (max-width: 1024px) {
// //           .content-grid { grid-template-columns: 1fr; }
// //           .visual-column { display: none; } /* Hide sticky image on tablet/mobile */
// //           .list-item { opacity: 1; border-bottom: 1px solid var(--border-color); }
// //           .item-desc, .item-footer { display: flex; } /* Show all details on mobile */
// //           .header-section { flex-direction: column; align-items: flex-start; gap: 40px; }
// //           .header-stats { width: 100%; justify-content: space-between; }
// //           .stat-box { text-align: left; }
// //         }

// //         @media (max-width: 640px) {
// //           .main-title { font-size: 2.8rem; }
// //           .page-wrapper { padding: 0 20px; }
// //           .list-item { flex-direction: column; gap: 10px; }
// //           .item-title { font-size: 1.5rem; }
// //         }
// //       `}</style>

// //       <div className="container">
        
// //         {/* --- HERO HEADER --- */}
// //         <header className="header-section">
// //           <div className="header-left">
// //             <div className="badge-pill">
// //               <ShieldIcon />
// //               <span>Compliance & Safety</span>
// //             </div>
// //             <h1 className="main-title">
// //               Inspection, Certification <br/>
// //               & Documentation.
// //             </h1>
// //             <p className="subtitle">
// //               Stay compliant, safe, and certified at every stage. We handle the critical paperwork and physical verification so you can build without risk.
// //             </p>
// //           </div>

// //           <div className="header-stats">
// //             <div className="stat-box">
// //               <span className="stat-num">100%</span>
// //               <span className="stat-label">Compliance Rate</span>
// //             </div>
// //             <div className="stat-box">
// //               <span className="stat-num">ISO</span>
// //               <span className="stat-label">Certified Process</span>
// //             </div>
// //           </div>
// //         </header>

// //         {/* --- SPLIT INTERACTIVE LAYOUT --- */}
// //         <div className="content-grid">
          
// //           {/* LEFT: THE LIST */}
// //           <div className="list-column">
// //             {services.map((service) => (
// //               <div 
// //                 key={service.id} 
// //                 className={`list-item ${activeId === service.id ? 'active' : ''}`}
// //                 onMouseEnter={() => setActiveId(service.id)}
// //               >
// //                 <span className="item-number">{service.id}</span>
// //                 <div className="item-content">
// //                   <h3 className="item-title">{service.title}</h3>
// //                   <p className="item-desc">{service.desc}</p>
                  
// //                   <div className="item-footer">
// //                     {service.tags.map((tag, idx) => (
// //                       <span key={idx} className="tag-pill">{tag}</span>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>

// //           {/* RIGHT: STICKY VISUAL */}
// //           <div className="visual-column">
// //             <div className="sticky-wrapper">
// //               {/* Dynamic Image */}
// //               <img 
// //                 key={activeService.img} // Key forces re-render for animation
// //                 src={activeService.img} 
// //                 alt={activeService.title} 
// //                 className="visual-img animate"
// //               />
              
// //               {/* Floating Glass Info */}
// //               <div className="visual-overlay">
// //                 <div className="overlay-text">
// //                   <h4>{activeService.category}</h4>
// //                   <p>Verified & Approved</p>
// //                 </div>
// //                 <div className="action-circle">
// //                   <ArrowRight />
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //         </div>

// //       </div>
// //     </div>
// //   );
// // }
// 'use client';

// import React from 'react';
// import Link from 'next/link';

// // --- ICONS ---
// const ShieldCheckIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
//     <path d="M9 12l2 2 4-4"></path>
//   </svg>
// );

// const ArrowRight = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="5" y1="12" x2="19" y2="12"></line>
//     <polyline points="12 5 19 12 12 19"></polyline>
//   </svg>
// );

// // --- MAIN COMPONENT ---
// export default function InspectionPage() {
  
//   const services = [
//     {
//       id: "01",
//       category: "Documentation",
//       title: "Ammonia Blueprints",
//       desc: "Official, government-compliant ammonia prints and digital archiving. We ensure your technical drawings meet long-term preservation standards required by municipal bodies.",
//       status: "Archival Grade",
//       img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1200"
//     },
//     {
//       id: "02",
//       category: "Certification",
//       title: "Public Building Stability Certification & Moment Calculation Sheet",
//       desc: "Mandatory structural stability analysis for high-occupancy buildings. Includes detailed moment calculation sheets and stamped certification for legal clearances.",
//       status: "Govt. Approved",
//       img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200"
//     },
//     {
//       id: "03",
//       category: "Verification",
//       title: "Site Inspections (Stability, Rebar Checking, Renovation)",
//       desc: "On-site engineering audits. We verify rebar placement, concrete quality, and structural health before construction proceeds, ensuring absolute safety.",
//       status: "Field Verified",
//       img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200"
//     }
//   ];

//   return (
//     <div className="page-wrapper">
//       {/* --- CSS STYLES --- */}
//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

//         :root {
//           --bg-white: #ffffff;
//           --text-primary: #1a1a1a;
//           --text-secondary: #555555;
//           --border-light: #e5e5e5;
//           --btn-black: #1a1a1a;
//           --accent-success: #10b981;
//           --card-hover-bg: #fafafa;
//         }

//         * { box-sizing: border-box; margin: 0; padding: 0; }

//         body {
//           font-family: 'Manrope', sans-serif;
//           background-color: var(--bg-white);
//           color: var(--text-primary);
//           -webkit-font-smoothing: antialiased;
//         }
//       `}</style>

//       <style jsx>{`
//         .page-wrapper {
//           min-height: 100vh;
//           width: 100%;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 0 20px 120px 20px;
//         }

//         .container {
//           width: 100%;
//           max-width: 1400px;
//         }

//         /* --- ENHANCED HERO SECTION --- */
//         .hero-section {
//           padding: 140px 0 100px 0;
//           border-bottom: 1px solid var(--border-light);
//           margin-bottom: 0;
//           text-align: center;
//           position: relative;
//           /* Technical Dot Grid Background for Professional Engineering Feel */
//           background-image: radial-gradient(#e5e5e5 1px, transparent 1px);
//           background-size: 32px 32px;
//         }

//         .hero-content {
//           max-width: 900px;
//           margin: 0 auto;
//           position: relative;
//           z-index: 2;
//         }

//         .hero-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           padding: 8px 20px;
//           background: var(--btn-black);
//           color: white;
//           border-radius: 999px;
//           font-size: 0.85rem;
//           font-weight: 700;
//           margin-bottom: 32px;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           box-shadow: 0 4px 20px rgba(0,0,0,0.15);
//         }

//         .main-title {
//           font-size: 4.5rem;
//           font-weight: 800;
//           line-height: 1.1;
//           color: var(--text-primary);
//           margin-bottom: 24px;
//           letter-spacing: -2px;
//         }

//         .subtitle {
//           font-size: 1.25rem;
//           color: var(--text-secondary);
//           line-height: 1.6;
//           font-weight: 400;
//           max-width: 650px;
//           margin: 0 auto 60px auto;
//         }

//         /* Trust Stats Bar */
//         .trust-stats {
//           display: flex;
//           justify-content: center;
//           gap: 60px;
//           border-top: 1px solid rgba(0,0,0,0.05);
//           padding-top: 40px;
//         }

//         .stat-item {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//         }

//         .stat-value {
//           font-size: 1.8rem;
//           font-weight: 800;
//           color: var(--text-primary);
//         }

//         .stat-label {
//           font-size: 0.8rem;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           color: var(--text-secondary);
//           font-weight: 600;
//           margin-top: 4px;
//         }

//         /* --- CINEMATIC ROWS --- */
//         .rows-container {
//           display: flex;
//           flex-direction: column;
//         }

//         .process-row {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 80px;
//           padding: 100px 0;
//           border-bottom: 1px solid var(--border-light);
//           align-items: center;
//           transition: background-color 0.4s ease;
//         }

//         .process-row:hover {
//           background-color: var(--card-hover-bg);
//         }

//         /* Alternating Layout */
//         .process-row:nth-child(even) {
//           direction: rtl; /* Image on Left */
//         }
//         .process-row:nth-child(even) .row-content {
//           direction: ltr; /* Reset text direction */
//           padding-right: 0;
//           padding-left: 40px;
//         }

//         /* CONTENT SIDE */
//         .row-content {
//           padding-right: 40px;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//         }

//         .meta-bar {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           margin-bottom: 24px;
//           font-size: 0.85rem;
//           font-weight: 700;
//           color: var(--text-secondary);
//           text-transform: uppercase;
//           letter-spacing: 1px;
//         }

//         .row-number {
//           color: var(--text-primary);
//           font-weight: 800;
//           font-size: 1rem;
//         }

//         .divider {
//           color: var(--border-light);
//         }

//         .row-title {
//           font-size: 2.5rem;
//           font-weight: 700;
//           line-height: 1.2;
//           margin-bottom: 24px;
//           color: var(--text-primary);
//           letter-spacing: -1px;
//         }

//         .row-desc {
//           font-size: 1.05rem;
//           line-height: 1.7;
//           color: var(--text-secondary);
//           margin-bottom: 40px;
//           max-width: 90%;
//         }

//         /* Status Pill */
//         .status-box {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           padding: 12px 24px;
//           border: 1px solid var(--border-light);
//           border-radius: 999px;
//           background: white;
//           width: fit-content;
//           box-shadow: 0 4px 10px rgba(0,0,0,0.03);
//         }

//         .status-dot {
//           width: 8px;
//           height: 8px;
//           background-color: var(--accent-success);
//           border-radius: 50%;
//           box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.15);
//         }

//         .status-text {
//           font-size: 0.85rem;
//           font-weight: 700;
//           color: var(--text-primary);
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }

//         /* VISUAL SIDE */
//         .row-visual {
//           position: relative;
//           height: 450px;
//           width: 100%;
//           border-radius: 24px;
//           overflow: hidden;
//           box-shadow: 0 20px 40px rgba(0,0,0,0.08);
//         }

//         .row-img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transition: transform 0.8s cubic-bezier(0.19, 1, 0.22, 1);
//           filter: grayscale(100%);
//         }

//         .process-row:hover .row-img {
//           transform: scale(1.05);
//           filter: grayscale(0%);
//         }

//         /* Floating View Button */
//         .visual-action-btn {
//           position: absolute;
//           bottom: 30px;
//           right: 30px;
//           background: white;
//           color: black;
//           padding: 14px 28px;
//           border-radius: 999px;
//           font-size: 0.95rem;
//           font-weight: 700;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           opacity: 0;
//           transform: translateY(20px);
//           transition: all 0.4s ease;
//           box-shadow: 0 10px 30px rgba(0,0,0,0.15);
//         }

//         .process-row:hover .visual-action-btn {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* --- TRUST CTA --- */
//         .cta-section {
//           margin-top: 100px;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           padding: 80px;
//           background: #f9f9f9;
//           border-radius: 30px;
//         }

//         .cta-title {
//           font-size: 2.2rem;
//           font-weight: 700;
//           margin-bottom: 20px;
//           letter-spacing: -1px;
//         }

//         .cta-btn {
//           background: var(--btn-black);
//           color: white;
//           padding: 18px 40px;
//           border-radius: 999px;
//           font-weight: 700;
//           text-decoration: none;
//           transition: transform 0.2s;
//           font-size: 1rem;
//         }
        
//         .cta-btn:hover { transform: scale(1.05); }

//         /* Responsive */
//         @media (max-width: 1024px) {
//           .process-row { gap: 40px; }
//           .main-title { font-size: 3.5rem; }
//         }

//         @media (max-width: 768px) {
//           .process-row { grid-template-columns: 1fr; gap: 40px; padding: 60px 0; direction: ltr !important; }
//           .process-row:nth-child(even) .row-content { padding-left: 0; }
//           .row-content { padding-right: 0; order: 2; }
//           .row-visual { height: 300px; order: 1; }
//           .main-title { font-size: 2.8rem; }
//           .trust-stats { flex-direction: column; gap: 30px; }
//           .hero-section { padding-top: 80px; }
//           .visual-action-btn { opacity: 1; transform: translateY(0); bottom: 15px; right: 15px; padding: 10px 20px; }
//         }
//       `}</style>

//       <div className="container">
        
//         {/* --- HERO HEADER --- */}
//         <header className="hero-section">
//           <div className="hero-content">
//             <div className="hero-badge">
//               <ShieldCheckIcon />
//               <span>Safety & Compliance</span>
//             </div>
//             <h1 className="main-title">
//               Inspection, Certification <br/>
//               & Documentation.
//             </h1>
//             <p className="subtitle">
//               Stay compliant, safe, and certified at every stage. We provide the official engineering documents and on-site verifications required by local bodies.
//             </p>

//             <div className="trust-stats">
//               <div className="stat-item">
//                 <span className="stat-value">100%</span>
//                 <span className="stat-label">Approval Rate</span>
//               </div>
//               <div className="stat-item">
//                 <span className="stat-value">ISO 9001</span>
//                 <span className="stat-label">Certified Process</span>
//               </div>
//               <div className="stat-item">
//                 <span className="stat-value">500+</span>
//                 <span className="stat-label">Audits Completed</span>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* --- CINEMATIC PROCESS ROWS --- */}
//         <div className="rows-container">
          
//           {services.map((service, index) => (
//             <div key={service.id} className="process-row">
              
//               {/* Text Content */}
//               <div className="row-content">
//                 <div className="meta-bar">
//                   <span className="row-number">{service.id}</span>
//                   <span className="divider">/</span>
//                   <span className="row-category">{service.category}</span>
//                 </div>
                
//                 <h2 className="row-title">{service.title}</h2>
//                 <p className="row-desc">{service.desc}</p>
                
//                 <div className="status-box">
//                   <span className="status-dot"></span>
//                   <span className="status-text">{service.status}</span>
//                 </div>
//               </div>

//               {/* Visual Content */}
//               <div className="row-visual">
//                 <img 
//                   src={service.img} 
//                   alt={service.title} 
//                   className="row-img" 
//                 />
                
//                 {/* Floating "View" Button on Hover */}
//                 <div className="visual-action-btn">
//                   View Details <ArrowRight />
//                 </div>
//               </div>

//             </div>
//           ))}

//         </div>

//         {/* --- TRUST CTA --- */}
//         <div className="cta-section">
//           <h3 className="cta-title">Need a specific certificate?</h3>
//           <Link href="/contact" className="cta-btn">
//             Request an Inspection
//           </Link>
//         </div>

//       </div>
//     </div>
//   );
// }
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// --- ICONS ---
const ShieldCheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M9 12l2 2 4-4"></path>
  </svg>
);

const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

// --- MAIN COMPONENT ---
export default function InspectionPage() {
  
  // State for interactive section
  const [activeId, setActiveId] = useState("01");

  const services = [
    {
      id: "01",
      category: "Documentation",
      title: "Ammonia Blueprints",
      desc: "Official, government-compliant ammonia prints and digital archiving. We ensure your technical drawings meet long-term preservation standards required by municipal bodies.",
      status: "Archival Grade",
      img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "02",
      category: "Certification",
      title: "Public Building Stability Certification",
      desc: "Mandatory structural stability analysis for high-occupancy buildings. Includes detailed moment calculation sheets and stamped certification for legal clearances.",
      status: "Govt. Approved",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "03",
      category: "Verification",
      title: "Site Inspections (Stability, Rebar)",
      desc: "On-site engineering audits. We verify rebar placement, concrete quality, and structural health before construction proceeds, ensuring absolute safety.",
      status: "Field Verified",
      img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  // Helper to get active image for the split layout
  const activeService = services.find(s => s.id === activeId);

  return (
    <div className="page-wrapper">
      {/* --- CSS STYLES --- */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

        :root {
          --bg-white: #ffffff;
          --text-primary: #1a1a1a;
          --text-secondary: #555555;
          --border-light: #e5e5e5;
          --btn-black: #1a1a1a;
          --accent-success: #10b981;
          --card-hover-bg: #fafafa;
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

        /* --- ENHANCED HERO SECTION --- */
        .hero-section {
          padding: 140px 0 100px 0;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 0;
          text-align: center;
          position: relative;
          /* Technical Dot Grid Background for Professional Engineering Feel */
          background-image: radial-gradient(#e5e5e5 1px, transparent 1px);
          background-size: 32px 32px;
        }

        .hero-content {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 20px;
          background: var(--btn-black);
          color: white;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 32px;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }

        .main-title {
          font-size: 4.5rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-primary);
          margin-bottom: 24px;
          letter-spacing: -2px;
        }

        .subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.6;
          font-weight: 400;
          max-width: 650px;
          margin: 0 auto 60px auto;
        }

        /* Trust Stats Bar */
        .trust-stats {
          display: flex;
          justify-content: center;
          gap: 60px;
          border-top: 1px solid rgba(0,0,0,0.05);
          padding-top: 40px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .stat-value {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-secondary);
          font-weight: 600;
          margin-top: 4px;
        }

        /* --- SPLIT INTERACTIVE LAYOUT --- */
        .content-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 60px;
          padding-top: 80px;
          padding-bottom: 100px;
        }

        /* --- LEFT: LIST --- */
        .list-column {
          display: flex;
          flex-direction: column;
        }

        .list-item {
          display: flex;
          gap: 24px;
          padding: 40px 0;
          border-bottom: 1px solid var(--border-light);
          cursor: pointer;
          transition: all 0.3s ease;
          opacity: 0.4; /* Inactive State */
        }

        .list-item:hover {
          opacity: 0.7;
        }

        .list-item.active {
          opacity: 1; /* Active State */
        }

        .item-number {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--text-primary);
          padding-top: 5px;
        }

        .item-content { flex-grow: 1; }

        .item-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.2;
          color: var(--text-primary);
        }

        .item-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 90%;
          margin-bottom: 20px;
          display: none;
        }
        
        .list-item.active .item-desc {
            display: block;
            animation: slideDown 0.4s ease;
        }

        .item-meta {
          display: flex;
          gap: 10px;
          display: none;
        }
        
        .list-item.active .item-meta {
            display: flex;
            animation: slideDown 0.4s ease 0.1s forwards;
        }

        .status-pill {
          font-size: 0.75rem;
          background: #f0fdf4;
          color: var(--accent-success);
          border: 1px solid #dcfce7;
          padding: 6px 12px;
          border-radius: 999px;
          font-weight: 700;
          text-transform: uppercase;
        }

        /* --- RIGHT: STICKY VISUAL --- */
        .visual-column {
          position: relative;
        }

        .sticky-wrapper {
          position: sticky;
          top: 40px;
          height: 600px;
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          background-color: var(--card-hover-bg);
          box-shadow: 0 20px 40px rgba(0,0,0,0.05);
        }

        .visual-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1);
        }
        
        /* Keyframe for smooth image swap */
        @keyframes fadeInImg {
            from { opacity: 0; transform: scale(1.05); }
            to { opacity: 1; transform: scale(1); }
        }
        .visual-img.animate {
            animation: fadeInImg 0.6s ease-out;
        }

        .visual-overlay {
          position: absolute;
          bottom: 24px;
          left: 24px;
          right: 24px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          padding: 24px;
          border-radius: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid rgba(0,0,0,0.05);
        }

        .overlay-text h4 {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        
        .overlay-text p {
          margin: 0;
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-top: 4px;
        }

        .action-circle {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--btn-black);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        .action-circle:hover { transform: scale(1.1); }

        @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .content-grid { grid-template-columns: 1fr; }
          .visual-column { display: none; } 
          .list-item { opacity: 1; border-bottom: 1px solid var(--border-light); }
          .item-desc, .item-meta { display: flex; }
          .main-title { font-size: 3.5rem; }
        }

        @media (max-width: 640px) {
          .main-title { font-size: 2.5rem; }
          .trust-stats { flex-wrap: wrap; gap: 30px; }
          .list-item { flex-direction: column; gap: 10px; }
          .item-title { font-size: 1.5rem; }
        }
      `}</style>

      <div className="container">
        
        {/* --- HERO HEADER --- */}
        <header className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <ShieldCheckIcon />
              <span>Safety & Compliance</span>
            </div>
            
            <h1 className="main-title">
              Inspection, Certification <br/>
              & Documentation.
            </h1>
            
            <p className="subtitle">
              Stay compliant, safe, and certified at every stage. We provide the official engineering documents and on-site verifications required by local bodies.
            </p>

            <div className="trust-stats">
              <div className="stat-item">
                <span className="stat-value">100%</span>
                <span className="stat-label">Approval Rate</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">ISO 9001</span>
                <span className="stat-label">Certified Process</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">500+</span>
                <span className="stat-label">Audits Completed</span>
              </div>
            </div>
          </div>
        </header>

        {/* --- SPLIT INTERACTIVE CONTENT --- */}
        <div className="content-grid">
          
          {/* LEFT: LIST */}
          <div className="list-column">
            {services.map((service) => (
              <div 
                key={service.id} 
                className={`list-item ${activeId === service.id ? 'active' : ''}`}
                onMouseEnter={() => setActiveId(service.id)}
              >
                <span className="item-number">{service.id}</span>
                <div className="item-content">
                  <h3 className="item-title">{service.title}</h3>
                  <p className="item-desc">{service.desc}</p>
                  
                  <div className="item-meta">
                    <span className="status-pill">{service.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: STICKY VISUAL */}
          <div className="visual-column">
            <div className="sticky-wrapper">
              
              {/* Animated Image */}
              <img 
                key={activeService.img} 
                src={activeService.img} 
                alt={activeService.title} 
                className="visual-img animate"
              />
              
              {/* Glass Info Card */}
              <div className="visual-overlay">
                <div className="overlay-text">
                  <h4>{activeService.category}</h4>
                  <p>Ready for Processing</p>
                </div>
                <div className="action-circle">
                  <ArrowRight />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}