// 'use client';

// import React from 'react';
// import Link from 'next/link';

// // --- ICONS ---
// const LockIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
//     <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
//   </svg>
// );

// const ArrowRight = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="5" y1="12" x2="19" y2="12"></line>
//     <polyline points="12 5 19 12 12 19"></polyline>
//   </svg>
// );

// const ArrowDiagonal = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="7" y1="17" x2="17" y2="7"></line>
//     <polyline points="7 7 17 7 17 17"></polyline>
//   </svg>
// );

// const CubeIcon = () => (
//   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
//     <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
//     <line x1="12" y1="22.08" x2="12" y2="12"></line>
//   </svg>
// );

// export default function ArchitecturalDesignPage() {
  
//   const sections = [
//     {
//       title: "Concept Planning",
//       isLocked: true,
//       cards: [
//         { title: "Zoning Diagrams", desc: "Strategic allocation of spaces based on functionality.", img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=600" },
//         { title: "Mood Boards", desc: "Visualizing the aesthetic direction and material palette.", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600" },
//         { title: "Feasibility Studies", desc: "Analyzing site potential and regulatory constraints.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600" },
//         { title: "Massing Models", desc: "3D block models to study volume and scale.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       title: "Architectural Drawings",
//       isLocked: true,
//       cards: [
//         { title: "Site Plans", desc: "Bird's eye view of the property including landscaping.", img: "https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=600" },
//         { title: "Detailed Floor Plans", desc: "Precision layouts with dimensions and furniture placement.", img: "https://images.unsplash.com/photo-1631528401399-63c63d590747?auto=format&fit=crop&q=80&w=600" },
//         { title: "Roof Plans", desc: "Drainage slopes, roofing materials, and vents.", img: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&q=80&w=600" },
//         { title: "Reflected Ceiling", desc: "Lighting fixtures and ceiling pattern designs.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       title: "Construction / Working Drawings",
//       isLocked: true,
//       cards: [
//         { title: "Structural Details", desc: "Column, beam, and foundation reinforcement details.", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" },
//         { title: "Joinery Details", desc: "Specifications for doors, windows, and cabinetry.", img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&q=80&w=600" },
//         { title: "Material Schedule", desc: "Comprehensive list of finishes and quantities.", img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600" },
//         { title: "Staircase Details", desc: "Riser, tread, and railing construction specifics.", img: "https://images.unsplash.com/photo-1596238623666-67096e22e541?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       title: "Floor Plans",
//       isLocked: true,
//       cards: [
//         { title: "2D Layouts", desc: "Classic blueprints for contractor execution.", img: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=600" },
//         { title: "3D Cutaways", desc: "Isometric views to visualize flow and depth.", img: "https://images.unsplash.com/photo-1599694726477-961d3bb7e54f?auto=format&fit=crop&q=80&w=600" },
//         { title: "Furniture Layouts", desc: "Optimized placement for movement and utility.", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600" },
//         { title: "Commercial Plans", desc: "Layouts for retail, office, and industrial spaces.", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       title: "Electrical Layouts",
//       isLocked: true,
//       cards: [
//         { title: "Lighting Plans", desc: "Layered lighting design for ambiance and task.", img: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=600" },
//         { title: "Power Distribution", desc: "Socket placement and circuit looping details.", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" },
//         { title: "Low Voltage Plans", desc: "Data, internet, CCTV, and audio system wiring.", img: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=600" },
//         { title: "HVAC & Plumbing", desc: "Integrated layouts for ducting and piping.", img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       title: "Sections & Elevations",
//       isLocked: true,
//       cards: [
//         { title: "Front Elevation", desc: "The 'Face' of your building designed to impress.", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600" },
//         { title: "Cross Sections", desc: "Vertical cuts showing heights and structural layers.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" },
//         { title: "Side Elevations", desc: "Detailing the depth and side architectural features.", img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=600" },
//         { title: "Detailed Sections", desc: "Zoomed-in views of complex wall and roof junctions.", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       title: "3D & Interior Views",
//       isLocked: true,
//       cards: [
//         { title: "Photorealistic Renders", desc: "High-definition visuals indistinguishable from reality.", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" },
//         { title: "Walkthrough Videos", desc: "Cinematic tours of your future property.", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600" },
//         { title: "Interior Styling", desc: "Color schemes, furniture, and decor visualization.", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=600" },
//         { title: "360° Panoramas", desc: "Immersive VR-ready views of key rooms.", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600" },
//       ]
//     }
//   ];

//   return (
//     <div className="page-wrapper">
//       {/* --- CSS STYLES --- */}
//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

//         :root {
//           --background-color: #ffffff;
//           --text-color: #1a1a1a;
//           --text-secondary: #666666;
//           --card-bg: #ffffff;
//           --border-color: #e0e0e0;
//           --btn-black: #1a1a1a;
//           --accent-gray: #f9f9f9;
//           --locked-red-bg: #fff0f0;
//           --locked-red-text: #d32f2f;
//           --locked-red-border: #ffcccc;
//         }

//         * { box-sizing: border-box; margin: 0; padding: 0; }

//         body {
//           font-family: 'Manrope', sans-serif;
//           background-color: var(--background-color);
//           color: var(--text-color);
//           -webkit-font-smoothing: antialiased;
//         }
//       `}</style>

//       <style jsx>{`
//         .page-wrapper {
//           min-height: 100vh;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 0 20px 100px 20px;
//         }

//         .container {
//           width: 100%;
//           max-width: 1400px;
//         }

//         /* --- HERO SECTION --- */
//         .hero-section {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           padding: 100px 0 80px 0;
//           max-width: 900px;
//           margin: 0 auto;
//         }

//         .hero-tag {
//           border: 1px solid var(--border-color);
//           border-radius: 999px;
//           padding: 0.5rem 1rem;
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.85rem;
//           font-weight: 600;
//           margin-bottom: 24px;
//           color: var(--text-color);
//           background-color: white;
//         }

//         .main-title {
//           font-size: 4rem;
//           font-weight: 800;
//           line-height: 1.1;
//           margin-bottom: 24px;
//           color: var(--text-color);
//           letter-spacing: -1px;
//         }

//         .subtitle {
//           font-size: 1.25rem;
//           color: var(--text-secondary);
//           line-height: 1.6;
//           max-width: 650px;
//         }

//         /* --- DYNAMIC SECTION --- */
//         .section-wrapper {
//           margin-bottom: 120px;
//         }

//         .section-bar {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-end;
//           margin-bottom: 40px;
//           border-bottom: 1px solid var(--border-color);
//           padding-bottom: 20px;
//         }

//         .section-title-group {
//           display: flex;
//           align-items: center;
//           gap: 16px;
//         }

//         .section-title-group h2 {
//           font-size: 1.8rem;
//           font-weight: 700;
//           margin-bottom: 0;
//           color: var(--text-color);
//           letter-spacing: -0.5px;
//         }

//         .status-pill {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 0.75rem;
//           font-weight: 700;
//           padding: 6px 12px;
//           border-radius: 999px;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }
        
//         .status-pill.locked {
//             background-color: var(--locked-red-bg);
//             color: var(--locked-red-text);
//             border: 1px solid var(--locked-red-border);
//         }

//         .browse-link {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           font-size: 0.95rem;
//           font-weight: 600;
//           color: var(--text-color);
//           text-decoration: none;
//           padding: 10px 20px;
//           border-radius: 999px;
//           background-color: var(--accent-gray);
//           transition: all 0.2s ease;
//         }

//         .browse-link:hover {
//           background-color: #ebebeb;
//         }

//         /* --- CARDS GRID --- */
//         .services-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 24px;
//         }

//         .service-card {
//           display: flex;
//           flex-direction: column;
//           gap: 16px;
//           cursor: pointer;
//           position: relative;
//         }

//         .image-container {
//           position: relative;
//           width: 100%;
//           aspect-ratio: 3 / 4; 
//           border-radius: 20px;
//           overflow: hidden;
//           background-color: var(--accent-gray);
//         }

//         .card-img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
//         }

//         .service-card:hover .card-img {
//           transform: scale(1.1);
//         }

//         /* Hover Overlay Effect */
//         .image-overlay {
//             position: absolute;
//             inset: 0;
//             background: rgba(0,0,0,0.2);
//             opacity: 0;
//             transition: opacity 0.3s ease;
//         }
//         .service-card:hover .image-overlay { opacity: 1; }

//         .hover-btn {
//             position: absolute;
//             bottom: 20px;
//             right: 20px;
//             width: 48px;
//             height: 48px;
//             background: white;
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: black;
//             opacity: 0;
//             transform: translateY(20px);
//             transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
//             z-index: 5;
//             box-shadow: 0 4px 15px rgba(0,0,0,0.15);
//         }
        
//         .service-card:hover .hover-btn {
//             opacity: 1;
//             transform: translateY(0);
//         }

//         .card-content {
//           display: flex;
//           flex-direction: column;
//           gap: 6px;
//           padding: 0 4px;
//         }

//         .card-title {
//           font-size: 1.2rem;
//           font-weight: 700;
//           color: var(--text-color);
//           line-height: 1.3;
//         }

//         .card-desc {
//           font-size: 0.95rem;
//           color: var(--text-secondary);
//           line-height: 1.5;
//           opacity: 0.8;
//         }

//         /* Responsive */
//         @media (max-width: 1200px) {
//            .main-title { font-size: 3rem; }
//         }

//         @media (max-width: 1024px) {
//           .services-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 640px) {
//           .page-wrapper { padding-top: 40px; }
//           .main-title { font-size: 2.5rem; }
//           .section-bar { 
//               flex-direction: column; 
//               align-items: flex-start; 
//               gap: 16px; 
//           }
//           .section-title-group { flex-wrap: wrap; }
//           .services-grid {
//             grid-template-columns: 1fr;
//           }
//           .image-container { aspect-ratio: 16/9; }
//         }
//       `}</style>

//       <div className="container">
        
//         {/* --- HERO SECTION --- */}
//         <header className="hero-section">
//           <div className="hero-tag">
//             <CubeIcon />
//             <span>Design & Visualization</span>
//           </div>
//           <h1 className="main-title">Architectural Design & Visualization</h1>
//           <p className="subtitle">
//             Turning ideas into blueprints and immersive 3D visuals. 
//             We bridge the gap between imagination and construction with precision planning.
//           </p>
//         </header>

//         {/* --- DYNAMIC SECTIONS LOOP --- */}
//         {sections.map((section, sectionIndex) => (
//           <div key={sectionIndex} className="section-wrapper">
            
//             {/* Header Bar */}
//             <div className="section-bar">
//               <div className="section-title-group">
//                 <h2>{section.title}</h2>
//                 <div className={`status-pill ${section.isLocked ? 'locked' : ''}`}>
//                   <LockIcon />
//                   <span>Premium</span>
//                 </div>
//               </div>
              
//               <Link href="#" className="browse-link">
//                 Browse all
//                 <ArrowRight />
//               </Link>
//             </div>

//             {/* Vertical Cards Grid */}
//             <div className="services-grid">
//               {section.cards.map((card, cardIndex) => (
//                 <div key={cardIndex} className="service-card">
                  
//                   <div className="image-container">
//                     <img 
//                       src={card.img} 
//                       alt={card.title} 
//                       className="card-img" 
//                     />
//                     <div className="image-overlay"></div>
//                     <div className="hover-btn">
//                         <ArrowDiagonal />
//                     </div>
//                   </div>

//                   <div className="card-content">
//                     <h3 className="card-title">{card.title}</h3>
//                     <p className="card-desc">{card.desc}</p>
//                   </div>

//                 </div>
//               ))}
//             </div>

//           </div>
//         ))}

//       </div>
//     </div>
//   );
// }
// 'use client';

// import React from 'react';
// import Link from 'next/link';

// // --- ICONS ---
// const LockIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
//     <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
//   </svg>
// );

// const ArrowRight = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="5" y1="12" x2="19" y2="12"></line>
//     <polyline points="12 5 19 12 12 19"></polyline>
//   </svg>
// );

// const ArrowDiagonal = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="7" y1="17" x2="17" y2="7"></line>
//     <polyline points="7 7 17 7 17 17"></polyline>
//   </svg>
// );

// const PenToolIcon = () => (
//   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
//     <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
//     <path d="M2 2l7.586 7.586"></path>
//     <circle cx="11" cy="11" r="2"></circle>
//   </svg>
// );

// export default function ArchitecturalDesignPage() {
  
//   // DATA SECTIONS
//   const sections = [
//     {
//       id: "01",
//       title: "Concept Planning",
//       description: "The genesis of your project. We define the constraints and possibilities.",
//       isLocked: true,
//       cards: [
//         { title: "Zoning Diagrams", desc: "Strategic allocation of spaces based on functionality.", img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=600" },
//         { title: "Mood Boards", desc: "Visualizing the aesthetic direction and material palette.", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600" },
//         { title: "Feasibility Studies", desc: "Analyzing site potential and regulatory constraints.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600" },
//         { title: "Massing Models", desc: "3D block models to study volume and scale.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       id: "02",
//       title: "Architectural Drawings",
//       description: "Precision drafting that translates concepts into buildable reality.",
//       isLocked: true,
//       cards: [
//         { title: "Site Plans", desc: "Bird's eye view of the property including landscaping.", img: "https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=600" },
//         { title: "Detailed Floor Plans", desc: "Precision layouts with dimensions and furniture placement.", img: "https://images.unsplash.com/photo-1631528401399-63c63d590747?auto=format&fit=crop&q=80&w=600" },
//         { title: "Roof Plans", desc: "Drainage slopes, roofing materials, and vents.", img: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&q=80&w=600" },
//         { title: "Reflected Ceiling", desc: "Lighting fixtures and ceiling pattern designs.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       id: "03",
//       title: "Construction Drawings",
//       description: "The technical manual for your contractors.",
//       isLocked: true,
//       cards: [
//         { title: "Structural Details", desc: "Column, beam, and foundation reinforcement details.", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" },
//         { title: "Joinery Details", desc: "Specifications for doors, windows, and cabinetry.", img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&q=80&w=600" },
//         { title: "Material Schedule", desc: "Comprehensive list of finishes and quantities.", img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600" },
//         { title: "Staircase Details", desc: "Riser, tread, and railing construction specifics.", img: "https://images.unsplash.com/photo-1596238623666-67096e22e541?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       id: "04",
//       title: "Floor Plans",
//       description: "Optimizing flow and functionality for every square foot.",
//       isLocked: true,
//       cards: [
//         { title: "2D Layouts", desc: "Classic blueprints for contractor execution.", img: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=600" },
//         { title: "3D Cutaways", desc: "Isometric views to visualize flow and depth.", img: "https://images.unsplash.com/photo-1599694726477-961d3bb7e54f?auto=format&fit=crop&q=80&w=600" },
//         { title: "Furniture Layouts", desc: "Optimized placement for movement and utility.", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600" },
//         { title: "Commercial Plans", desc: "Layouts for retail, office, and industrial spaces.", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       id: "05",
//       title: "Electrical Layouts",
//       description: "Powering your space efficiently and safely.",
//       isLocked: true,
//       cards: [
//         { title: "Lighting Plans", desc: "Layered lighting design for ambiance and task.", img: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=600" },
//         { title: "Power Distribution", desc: "Socket placement and circuit looping details.", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" },
//         { title: "Low Voltage Plans", desc: "Data, internet, CCTV, and audio system wiring.", img: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=600" },
//         { title: "HVAC & Plumbing", desc: "Integrated layouts for ducting and piping.", img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       id: "06",
//       title: "Sections & Elevations",
//       description: "Defining the vertical dimension and facade aesthetics.",
//       isLocked: true,
//       cards: [
//         { title: "Front Elevation", desc: "The 'Face' of your building designed to impress.", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600" },
//         { title: "Cross Sections", desc: "Vertical cuts showing heights and structural layers.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" },
//         { title: "Side Elevations", desc: "Detailing the depth and side architectural features.", img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=600" },
//         { title: "Detailed Sections", desc: "Zoomed-in views of complex wall and roof junctions.", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600" },
//       ]
//     },
//     {
//       id: "07",
//       title: "3D & Interior Views",
//       description: "Experience your space before a single brick is laid.",
//       isLocked: true,
//       cards: [
//         { title: "Photorealistic Renders", desc: "High-definition visuals indistinguishable from reality.", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" },
//         { title: "Walkthrough Videos", desc: "Cinematic tours of your future property.", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600" },
//         { title: "Interior Styling", desc: "Color schemes, furniture, and decor visualization.", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=600" },
//         { title: "360° Panoramas", desc: "Immersive VR-ready views of key rooms.", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600" },
//       ]
//     }
//   ];

//   return (
//     <div className="page-wrapper">
//       {/* --- CSS STYLES --- */}
//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

//         :root {
//           /* Light Architectural Theme */
//           --bg-light: #ffffff;
//           --bg-card: #f9f9f9;
//           --text-primary: #111111;
//           --text-secondary: #555555;
//           --border-light: #e5e5e5;
//           --accent-black: #000000;
//           --locked-bg: #fff0f0;
//           --locked-text: #d32f2f;
//           --grid-line: rgba(0,0,0,0.03);
//         }

//         * { box-sizing: border-box; margin: 0; padding: 0; }

//         body {
//           font-family: 'Manrope', sans-serif;
//           background-color: var(--bg-light);
//           color: var(--text-primary);
//           -webkit-font-smoothing: antialiased;
//         }
//       `}</style>

//       <style jsx>{`
//         .page-wrapper {
//           min-height: 100vh;
//           width: 100%;
//           /* Subtle Technical Grid Background */
//           background-image: 
//             linear-gradient(var(--grid-line) 1px, transparent 1px),
//             linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
//           background-size: 40px 40px;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 0 20px 120px 20px;
//         }

//         .container {
//           width: 100%;
//           max-width: 1400px;
//         }

//         /* --- HERO SECTION --- */
//         .hero-section {
//           padding: 120px 0 100px 0;
//           text-align: left;
//           position: relative;
//           margin-bottom: 60px;
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 60px;
//           align-items: center;
//         }

//         .hero-content {
//           max-width: 600px;
//         }

//         .hero-meta {
//           color: var(--text-secondary);
//           font-weight: 600;
//           letter-spacing: 1px;
//           text-transform: uppercase;
//           font-size: 0.8rem;
//           margin-bottom: 24px;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }
        
//         .hero-icon-box {
//             width: 40px; height: 40px;
//             background: var(--bg-card);
//             border: 1px solid var(--border-light);
//             border-radius: 50%;
//             display: flex; align-items: center; justify-content: center;
//             color: var(--text-primary);
//         }

//         .main-title {
//           font-size: 4rem;
//           font-weight: 800;
//           line-height: 1.1;
//           color: var(--text-primary);
//           margin-bottom: 24px;
//           letter-spacing: -1.5px;
//         }
        
//         .main-title span {
//             color: var(--text-secondary);
//             font-weight: 300; /* Contrast weight */
//         }

//         .subtitle {
//           font-size: 1.25rem;
//           color: var(--text-secondary);
//           line-height: 1.6;
//           font-weight: 400;
//         }

//         .hero-visual {
//             position: relative;
//             height: 100%;
//             display: flex;
//             align-items: center;
//             justify-content: flex-end;
//         }
        
//         .hero-divider {
//             height: 1px;
//             width: 100%;
//             background: var(--border-light);
//             margin-bottom: 80px;
//         }

//         /* --- SECTIONS --- */
//         .section-wrapper {
//           margin-bottom: 120px;
//         }

//         /* Refined Section Header */
//         .section-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-end;
//           margin-bottom: 40px;
//           position: relative;
//         }

//         .section-info {
//           display: flex;
//           align-items: flex-start;
//           gap: 20px;
//         }

//         /* Large Number Behind Title */
//         .section-number {
//           font-size: 5rem;
//           font-weight: 800;
//           color: rgba(0,0,0,0.03); /* Extremely subtle watermark number */
//           line-height: 0.7;
//           position: absolute;
//           top: -30px;
//           left: -10px;
//           z-index: 0;
//           user-select: none;
//         }

//         .header-content-stack {
//             position: relative;
//             z-index: 1;
//         }

//         .section-title-row {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           margin-bottom: 8px;
//         }

//         .section-title {
//           font-size: 2rem;
//           font-weight: 700;
//           color: var(--text-primary);
//           margin: 0;
//           letter-spacing: -0.5px;
//         }

//         .section-desc {
//             font-size: 1rem;
//             color: var(--text-secondary);
//             max-width: 500px;
//         }

//         /* Pill Badge for Lock */
//         .premium-badge {
//           background: var(--locked-bg);
//           border: 1px solid rgba(211, 47, 47, 0.15);
//           color: var(--locked-text);
//           padding: 6px 12px;
//           border-radius: 99px;
//           font-size: 0.7rem;
//           font-weight: 700;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//           display: flex;
//           align-items: center;
//           gap: 6px;
//         }

//         .browse-btn {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           color: var(--text-primary);
//           text-decoration: none;
//           font-size: 0.9rem;
//           font-weight: 600;
//           padding: 10px 20px;
//           border: 1px solid var(--border-light);
//           border-radius: 99px;
//           transition: all 0.2s ease;
//           background: white;
//         }

//         .browse-btn:hover {
//           background: var(--text-primary);
//           color: white;
//           border-color: var(--text-primary);
//         }

//         /* --- CARDS GRID --- */
//         .grid-container {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 24px;
//         }

//         .arch-card {
//           background-color: white;
//           border-radius: 20px;
//           overflow: hidden;
//           position: relative;
//           /* Taller aspect ratio for elegance */
//           aspect-ratio: 3 / 4.2; 
//           cursor: pointer;
//           border: 1px solid transparent;
//           transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
//           box-shadow: 0 4px 20px rgba(0,0,0,0.03);
//         }

//         .arch-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 20px 40px rgba(0,0,0,0.08);
//         }

//         .card-img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           /* Subtle desaturation for sophisticated look, color on hover */
//           filter: grayscale(20%);
//           transition: transform 0.6s ease, filter 0.4s ease;
//         }

//         .arch-card:hover .card-img {
//           transform: scale(1.08);
//           filter: grayscale(0%);
//         }

//         /* Floating Info Card */
//         .card-content {
//           position: absolute;
//           bottom: 12px;
//           left: 12px;
//           right: 12px;
//           background: rgba(255, 255, 255, 0.95);
//           backdrop-filter: blur(10px);
//           padding: 20px;
//           border-radius: 14px;
//           border: 1px solid rgba(0,0,0,0.05);
//           transition: transform 0.3s ease;
//         }

//         .card-title {
//           font-size: 1.1rem;
//           font-weight: 700;
//           color: var(--text-primary);
//           margin-bottom: 4px;
//         }

//         .card-desc {
//           font-size: 0.85rem;
//           color: var(--text-secondary);
//           line-height: 1.4;
//           /* Line clamping for neatness */
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
        
//         .hover-icon {
//             position: absolute;
//             top: 20px;
//             right: 20px;
//             width: 40px; height: 40px;
//             background: white;
//             border-radius: 50%;
//             display: flex; align-items: center; justify-content: center;
//             opacity: 0;
//             transform: scale(0.8);
//             transition: all 0.3s ease;
//             color: var(--text-primary);
//             box-shadow: 0 4px 12px rgba(0,0,0,0.1);
//             z-index: 5;
//         }
        
//         .arch-card:hover .hover-icon {
//             opacity: 1;
//             transform: scale(1);
//         }

//         /* Responsive */
//         @media (max-width: 1200px) {
//             .hero-section { grid-template-columns: 1fr; padding-top: 80px; text-align: center; }
//             .hero-content { margin: 0 auto; }
//             .hero-meta { justify-content: center; }
//             .hero-visual { display: none; } /* Hide right side graphic on smaller screens */
//         }

//         @media (max-width: 1024px) {
//           .grid-container { grid-template-columns: repeat(2, 1fr); }
//           .main-title { font-size: 3.5rem; }
//         }

//         @media (max-width: 640px) {
//           .main-title { font-size: 2.5rem; }
//           .grid-container { grid-template-columns: 1fr; }
//           .section-header { flex-direction: column; align-items: flex-start; gap: 20px; }
//           .section-number { display: none; } /* Hide big number on mobile */
//           .arch-card { aspect-ratio: 16/12; }
//         }
//       `}</style>

//       <div className="container">
        
//         {/* --- HERO --- */}
//         <header className="hero-section">
//           <div className="hero-content">
//             <div className="hero-meta">
//               <div className="hero-icon-box"><PenToolIcon /></div>
//               Design & Visualization Services
//             </div>
//             <h1 className="main-title">
//               Architectural <br/>
//               <span>Design & Visualization.</span>
//             </h1>
//             <p className="subtitle">
//               Turning abstract ideas into precise blueprints and immersive 3D visuals. 
//               We bridge the gap between imagination and construction with engineering precision.
//             </p>
//           </div>
//           {/* Optional right side graphic could go here in grid */}
//           <div className="hero-visual">
//              {/* You could place a large showcase image here if desired */}
//           </div>
//         </header>
        
//         <div className="hero-divider"></div>

//         {/* --- GRID SECTIONS --- */ }
//         {sections.map((section) => (
//           <div key={section.id} className="section-wrapper">
            
//             {/* Section Header */}
//             <div className="section-header">
//               <div className="section-info">
//                 <span className="section-number">{section.id}</span>
                
//                 <div className="header-content-stack">
//                     <div className="section-title-row">
//                       <h2 className="section-title">{section.title}</h2>
//                       <div className="premium-badge">
//                         {section.isLocked && <LockIcon />}
//                         <span>Premium</span>
//                       </div>
//                     </div>
//                     <p className="section-desc">{section.description}</p>
//                 </div>
//               </div>
              
//               <Link href="#" className="browse-btn">
//                 Browse all
//                 <ArrowRight />
//               </Link>
//             </div>

//             {/* Architectural Cards Grid */}
//             <div className="grid-container">
//               {section.cards.map((card, idx) => (
//                 <div key={idx} className="arch-card">
                  
//                   <img src={card.img} alt={card.title} className="card-img" />
                  
//                   {/* Floating Action Button (Appears on Hover) */}
//                   <div className="hover-icon">
//                     <ArrowDiagonal />
//                   </div>

//                   <div className="card-content">
//                     <h3 className="card-title">{card.title}</h3>
//                     <p className="card-desc">{card.desc}</p>
//                   </div>

//                 </div>
//               ))}
//             </div>

//           </div>
//         ))}

//       </div>
//     </div>
//   );
// }
// dotted background
'use client';

import React from 'react';
import Link from 'next/link';

// --- CUSTOM ICONS ---
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const CubeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
    <line x1="12" y1="22.08" x2="12" y2="12"></line>
  </svg>
);

const ArrowDiagonal = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

export default function ArchitecturalDesignPage() {
  
  // DATA
  const sections = [
    {
      id: "01",
      title: "Concept Planning",
      description: "The strategic genesis. We analyze constraints to define limitless possibilities.",
      isLocked: true,
      cards: [
        { title: "Zoning Diagrams", desc: "Strategic allocation of spaces.", img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=600" },
        { title: "Mood Boards", desc: "Aesthetic & material direction.", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600" },
        { title: "Feasibility Studies", desc: "Site potential analysis.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600" },
        { title: "Massing Models", desc: "3D volume and scale study.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" },
      ]
    },
    {
      id: "02",
      title: "Architectural Drawings",
      description: "Translating abstract concepts into precision-engineered blueprints.",
      isLocked: true,
      cards: [
        { title: "Site Plans", desc: "Bird's eye property view.", img: "https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=600" },
        { title: "Detailed Floor Plans", desc: "Layouts with dimensions.", img: "https://images.unsplash.com/photo-1631528401399-63c63d590747?auto=format&fit=crop&q=80&w=600" },
        { title: "Roof Plans", desc: "Slopes, materials & vents.", img: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&q=80&w=600" },
        { title: "Reflected Ceiling", desc: "Lighting & patterns.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600" },
      ]
    },
    {
      id: "03",
      title: "Construction Drawings",
      description: "The comprehensive technical manual for contractors and engineers.",
      isLocked: true,
      cards: [
        { title: "Structural Details", desc: "Column & beam reinforcement.", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" },
        { title: "Joinery Details", desc: "Doors, windows & cabinetry.", img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&q=80&w=600" },
        { title: "Material Schedule", desc: "Finishes & quantities.", img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600" },
        { title: "Staircase Details", desc: "Riser & tread specifics.", img: "https://images.unsplash.com/photo-1596238623666-67096e22e541?auto=format&fit=crop&q=80&w=600" },
      ]
    },
    {
      id: "04",
      title: "Floor Plans",
      description: "Optimizing spatial flow, utility, and movement for every square foot.",
      isLocked: true,
      cards: [
        { title: "2D Layouts", desc: "Classic execution blueprints.", img: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=600" },
        { title: "3D Cutaways", desc: "Isometric flow visualization.", img: "https://images.unsplash.com/photo-1599694726477-961d3bb7e54f?auto=format&fit=crop&q=80&w=600" },
        { title: "Furniture Layouts", desc: "Optimized utility placement.", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600" },
        { title: "Commercial Plans", desc: "Retail & office layouts.", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" },
      ]
    },
    {
      id: "05",
      title: "Electrical Layouts",
      description: "Efficient power distribution ensuring safety and seamless utility.",
      isLocked: true,
      cards: [
        { title: "Lighting Plans", desc: "Ambiance & task lighting.", img: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=600" },
        { title: "Power Distribution", desc: "Sockets & circuit loops.", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" },
        { title: "Low Voltage Plans", desc: "Data, CCTV & Audio.", img: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=600" },
        { title: "HVAC & Plumbing", desc: "Ducting & piping grids.", img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=600" },
      ]
    },
    {
      id: "06",
      title: "Sections & Elevations",
      description: "Defining the vertical dimension, facade aesthetics, and structural depth.",
      isLocked: true,
      cards: [
        { title: "Front Elevation", desc: "Facade design.", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600" },
        { title: "Cross Sections", desc: "Height & structure layers.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" },
        { title: "Side Elevations", desc: "Side architectural features.", img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=600" },
        { title: "Detailed Sections", desc: "Complex wall junctions.", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600" },
      ]
    },
    {
      id: "07",
      title: "3D & Interior Views",
      description: "Experience your future space with hyper-realistic visuals before construction.",
      isLocked: true,
      cards: [
        { title: "Photorealistic Renders", desc: "High-definition visuals.", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" },
        { title: "Walkthrough Videos", desc: "Cinematic property tours.", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600" },
        { title: "Interior Styling", desc: "Decor & furniture concepts.", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=600" },
        { title: "360° Panoramas", desc: "VR-ready room views.", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600" },
      ]
    }
  ];

  return (
    <div className="page-wrapper">
      {/* --- CSS STYLES --- */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

        :root {
          /* Professional Light Architectural Theme */
          --bg-light: #ffffff;
          --bg-dots: #e5e5e5;
          --text-primary: #111111;
          --text-secondary: #666666;
          --border-color: #e5e5e5;
          --glass-bg: rgba(255, 255, 255, 0.85);
          --glass-border: rgba(255, 255, 255, 0.5);
          --btn-black: #111111;
          --locked-badge-bg: #fff1f2;
          --locked-badge-text: #e11d48;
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
          /* Technical Dot Grid Background */
          background-image: radial-gradient(var(--bg-dots) 1px, transparent 1px);
          background-size: 24px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 20px 120px 20px;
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
          line-height: 1.1;
          margin-bottom: 24px;
          color: var(--text-primary);
          letter-spacing: -1.5px;
        }
        
        .main-title span {
            font-weight: 800; /* Contrast Weight */
            display: block;
        }
        
        .main-title .light-text {
            font-weight: 300;
            color: var(--text-secondary);
        }

        .subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 650px;
          margin: 0 auto;
        }

        /* --- DYNAMIC SECTIONS --- */
        .section-wrapper {
          margin-bottom: 140px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 24px;
          position: relative;
        }

        /* Large Background Number */
        .section-number {
          position: absolute;
          left: -20px;
          top: -60px;
          font-size: 8rem;
          font-weight: 800;
          color: rgba(0,0,0,0.03); /* Watermark effect */
          z-index: 0;
          pointer-events: none;
        }

        .header-content {
          position: relative;
          z-index: 1;
        }

        .title-row {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 8px;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
          letter-spacing: -0.5px;
        }

        /* Premium Pill */
        .premium-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          padding: 6px 12px;
          border-radius: 99px;
          background-color: var(--locked-badge-bg);
          color: var(--locked-badge-text);
          letter-spacing: 0.5px;
        }

        .section-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          max-width: 500px;
        }

        .browse-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 20px;
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 99px;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          text-decoration: none;
          transition: all 0.2s ease;
          position: relative;
          z-index: 1;
        }

        .browse-btn:hover {
          background: var(--text-primary);
          color: white;
          border-color: var(--text-primary);
        }

        /* --- CARDS GRID --- */
        .grid-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .arch-card {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          background: white;
          /* Professional Portrait Aspect Ratio */
          aspect-ratio: 3 / 4.2; 
          cursor: pointer;
          /* Subtle border for technical feel */
          box-shadow: 0 0 0 1px rgba(0,0,0,0.05); 
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.4s ease;
        }

        .arch-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        /* Slight zoom on hover */
        .arch-card:hover .card-img {
          transform: scale(1.08);
        }

        /* Glassmorphism Info Panel (Floating at Bottom) */
        .card-info {
          position: absolute;
          bottom: 12px;
          left: 12px;
          right: 12px;
          padding: 16px;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: transform 0.3s ease;
        }

        .card-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .card-desc {
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Floating Action Button (Top Right) */
        .card-action {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 36px;
          height: 36px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          opacity: 0;
          transform: scale(0.8);
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          z-index: 5;
        }

        .arch-card:hover .card-action {
          opacity: 1;
          transform: scale(1);
        }

        /* Responsive */
        @media (max-width: 1200px) {
           .main-title { font-size: 3.5rem; }
        }

        @media (max-width: 1024px) {
          .grid-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .main-title { font-size: 2.8rem; }
          .section-header { flex-direction: column; align-items: flex-start; gap: 20px; }
          .section-number { display: none; }
          .grid-container { grid-template-columns: 1fr; }
          .arch-card { aspect-ratio: 16/11; }
        }
      `}</style>

      <div className="container">
        
        {/* --- HERO --- */}
        <header className="hero-section">
          <div className="hero-badge">
            <CubeIcon />
            <span>Visualization Studio</span>
          </div>
          <h1 className="main-title">
            <span className="light-text">Architectural</span>
            <span>Design & Visualization.</span>
          </h1>
          <p className="subtitle">
            Turning abstract ideas into precise blueprints and immersive 3D visuals. 
            We bridge the gap between imagination and construction with engineering precision.
          </p>
        </header>

        {/* --- DYNAMIC SECTIONS LOOP --- */}
        {sections.map((section) => (
          <div key={section.id} className="section-wrapper">
            
            {/* Section Header */}
            <div className="section-header">
              
              {/* Background Number */}
              <span className="section-number">{section.id}</span>

              <div className="header-content">
                <div className="title-row">
                  <h2 className="section-title">{section.title}</h2>
                  <div className="premium-pill">
                    {section.isLocked && <LockIcon />}
                    <span>Premium</span>
                  </div>
                </div>
                <p className="section-desc">{section.description}</p>
              </div>
              
              <Link href="#" className="browse-btn">
                Browse all
                <ArrowRight />
              </Link>
            </div>

            {/* Cards Grid */}
            <div className="grid-container">
              {section.cards.map((card, idx) => (
                <div key={idx} className="arch-card">
                  
                  <img src={card.img} alt={card.title} className="card-img" />
                  
                  {/* Interaction Button */}
                  <div className="card-action">
                    <ArrowDiagonal />
                  </div>

                  {/* Glass Info Panel */}
                  <div className="card-info">
                    <h3 className="card-title">{card.title}</h3>
                    <p className="card-desc">{card.desc}</p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}