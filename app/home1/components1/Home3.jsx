import React from 'react';
import Link from "next/link";
import { useRouter } from 'next/router';

// For a real-world application, it's better to use CSS Modules or a CSS-in-JS library.
// However, to keep everything in one file as requested, a <style> tag is used here.

const Home3 = () => {

  // SVG for the arrow icon
  const ArrowIcon = ({ color = 'currentColor' }) => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
  
  // SVG for the left arrow icon
  const ArrowLeftIcon = ({ color = 'currentColor' }) => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );

  // SVG for the custom arrow in the main heading
  const HeadingArrowIcon = () => (
    <svg width="120" height="24" viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 12H110" stroke="black" strokeWidth="2"/>
      <path d="M100 2L110 12L100 22" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="70" y="1" width="30" height="22" rx="11" fill="white"/>
      <rect x="70" y="1" width="30" height="22" rx="11" stroke="black" strokeWidth="2"/>
    </svg>
  );

  // SVG for the asterisk icon
  const AsteriskIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2V22" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19.0711 4.92896L4.92896 19.0711" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 12L2 12" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19.0711 19.0711L4.92896 4.92896" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );


  return (
    <>
      {/* --- STYLES --- */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700&display=swap');

          :root {
            --background-color: #ffffff;
            --text-color: #1a1a1a;
            --card-bg: #f8f8f8;
            --border-color: #e0e0e0;
          }

          .hospitality-container {
            font-family: 'Manrope', sans-serif;
            background-color: var(--background-color);
            color: var(--text-color);
            padding: 4rem 6rem;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .main-grid {
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            gap: 5rem;
            width: 100%;
            max-width: 1400px;
          }

          /* Left Panel */
          .left-panel {
            display: flex;
            flex-direction: column;
            gap: 2rem;
          }

          .tabs-container {
            display: flex;
            gap: 0.5rem;
          }

          .tab-button {
            background-color: transparent;
            border: 1px solid var(--border-color);
            color: var(--text-color);
            border-radius: 999px;
            padding: 0.6rem 1.2rem;
            font-size: 0.9rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease-in-out;
          }
          
          .tab-button:hover {
            background-color: #f0f0f0;
          }

          .tab-button.active {
            background-color: var(--text-color);
            color: var(--background-color);
            border-color: var(--text-color);
          }

          .main-card {
            background-color: var(--card-bg);
            border-radius: 24px;
            padding: 1.25rem;
            display: flex;
            gap: 1.5rem;
          }

          .main-card-image {
            width: 50%;
            border-radius: 16px;
            object-fit: cover;
          }

          .main-card-content {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 0.5rem 0;
          }

          .main-card-content h3 {
            font-size: 1.5rem;
            font-weight: 500;
            line-height: 1.3;
            margin: 0 0 1rem 0;
          }

          .main-card-content p {
            font-size: 0.9rem;
            color: #666;
            line-height: 1.6;
            margin: 0 0 1.5rem 0;
          }

          .details-button {
            background-color: var(--text-color);
            color: var(--background-color);
            border: none;
            border-radius: 999px;
            padding: 0.8rem 1.5rem;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            transition: opacity 0.2s ease;
            align-self: flex-start;
          }

          .details-button:hover {
            opacity: 0.8;
          }

          .details-button .icon-wrapper {
            background-color: var(--background-color);
            color: var(--text-color);
            border-radius: 50%;
            width: 24px;
            height: 24px;
            display: grid;
            place-items: center;
          }

          .card-navigation {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 1rem;
            margin-top: 2rem;
          }

          .page-indicator {
            font-size: 0.9rem;
            color: #888;
          }
          
          .nav-arrow {
            background-color: transparent;
            border: 1px solid var(--border-color);
            color: var(--text-color);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: grid;
            place-items: center;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          
          .nav-arrow.dark {
            background-color: var(--text-color);
            color: var(--background-color);
            border-color: var(--text-color);
          }
          
          .nav-arrow:hover:not(.dark) {
            background-color: #f0f0f0;
          }

          /* Right Panel */
          .right-panel {
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 2rem;
          }
          
          .main-heading {
            font-size: 3.2rem;
            font-weight: 500;
            line-height: 1.2;
            margin: 0;
          }
          
          .heading-line {
            display: flex;
            align-items: center;
            gap: 1rem;
          }
          
          .small-image-card {
            border-radius: 24px;
            overflow: hidden;
            aspect-ratio: 4 / 3;
          }

          .small-image-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .info-block {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
          }

          .info-block p {
            font-size: 0.9rem;
            color: #555;
            line-height: 1.7;
            margin: 0;
          }

          /* Responsive Adjustments */
          @media (max-width: 1200px) {
            .hospitality-container {
              padding: 3rem;
            }
            .main-grid {
              grid-template-columns: 1fr;
            }
            .right-panel {
              margin-top: 2rem;
            }
            .main-heading {
              font-size: 2.8rem;
            }
          }
          
            @media (max-width: 768px) {
            .hospitality-container {
              padding: 1.5rem;
            }
            .main-card {
              flex-direction: column;
            }
            .main-card-image {
              width: 100%;
              height: 250px;
            }
              .main-heading {
              font-size: 2.2rem;
            }
          }
        `}
      </style>

      {/* --- JSX --- */}
      <div className="hospitality-container">
        <div className="main-grid">
          <div className="left-panel">
            <div className="tabs-container">
              <button className="tab-button">Hotel</button>
              <button className="tab-button active">Room</button>
              <button className="tab-button">Luxury Hotel</button>
            </div>
            <div className="main-card">
              <img
                src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop"
                alt="Bright and modern hotel room"
                className="main-card-image"
              />
              <div className="main-card-content">
                <div>
                  <h3>Comfortable rooms with excellent care</h3>
                  <p>
                    On-site convenience stores, fast room service, and even
                    virtual concierge support — all to make your stay
                    effortless.
                  </p>
                </div>
                <div>
                    <button className="details-button">
                        See Details
                        <span className="icon-wrapper">
                            <ArrowIcon />
                        </span>
                    </button>
                    <div className="card-navigation">
                        <span className="page-indicator">1 / 5</span>
                        <button className="nav-arrow"><ArrowLeftIcon /></button>
                        <button className="nav-arrow dark"><ArrowIcon /></button>
                    </div>
                </div>
              </div>
            </div>
          </div>
          <div className="right-panel">
            <h1 className="main-heading">
              Discover Excellence in Hospitality. Trusted Hotels You Can
              <span className="heading-line">Rely On <HeadingArrowIcon /></span>
            </h1>
            <div className="small-image-card">
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" alt="Luxury hotel pool and resort area" />
            </div>
            <div className="info-block">
                <AsteriskIcon />
                <p>
                    Our top-tier hotel amenities offer a comprehensive range of services — from modern rooms and curated experiences to 24/7 concierge support and seamless booking.
                </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home3;


// "use client";

// import React, { useState, useEffect } from 'react';
// import { motion, useScroll, useTransform } from 'framer-motion';
// import { 
//   Building2, 
//   Ruler, 
//   HardHat, 
//   ArrowRight, 
//   CheckCircle2, 
//   MapPin, 
//   Phone, 
//   Mail, 
//   Menu, 
//   X,
//   Construction,
//   Briefcase,
//   Layers
// } from 'lucide-react';
// import Link from 'next/link';

// export default function MKSHomepage() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const { scrollY } = useScroll();
  
//   // Parallax effect for Hero Text
//   const yHero = useTransform(scrollY, [0, 500], [0, 200]);
//   const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);

//   // Handle Navbar Scroll
//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 50);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // --- DATA ---
//   const services = [
//     { title: "Structural Analysis", icon: <Layers size={32} />, desc: "Advanced load testing and structural integrity assessments for high-rise developments." },
//     { title: "Project Management", icon: <Briefcase size={32} />, desc: "End-to-end supervision ensuring timeline adherence and budget optimization." },
//     { title: "Urban Planning", icon: <Building2 size={32} />, desc: "Sustainable city infrastructure planning and land development strategies." },
//     { title: "Site Surveying", icon: <Ruler size={32} />, desc: "Precision topographical surveys using LiDAR and drone technology." },
//   ];

//   const projects = [
//     { id: 1, name: "The Apex Tower", loc: "Mumbai", type: "Commercial", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" },
//     { id: 2, name: "Green Valley Bridge", loc: "Pune", type: "Infrastructure", img: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?q=80&w=2070&auto=format&fit=crop" },
//     { id: 3, name: "Horizon Refinery", loc: "Gujarat", type: "Industrial", img: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=2000&auto=format&fit=crop" },
//   ];

//   const stats = [
//     { num: "25+", label: "Years Experience" },
//     { num: "500+", label: "Projects Delivered" },
//     { num: "₹10B+", label: "Project Value Managed" },
//     { num: "100%", label: "Safety Record" },
//   ];

//   return (
//     <div className="mks-wrapper">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Oswald:wght@300;400;500;600;700&display=swap');

//         :root {
//           --navy: #0F172A;
//           --slate: #64748B;
//           --concrete: #F1F5F9;
//           --orange: #F97316; /* Safety Orange Accent */
//           --white: #ffffff;
          
//           --font-heading: 'Oswald', sans-serif;
//           --font-body: 'Manrope', sans-serif;
//         }

//         * { box-sizing: border-box; margin: 0; padding: 0; }
//         body { background-color: var(--white); color: var(--navy); font-family: var(--font-body); overflow-x: hidden; }

//         /* --- UTILS --- */
//         .container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
//         .grid-bg { 
//           background-image: 
//             linear-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(15, 23, 42, 0.03) 1px, transparent 1px);
//           background-size: 40px 40px;
//         }

//         /* --- NAVBAR --- */
//         .navbar { 
//           position: fixed; top: 0; width: 100%; z-index: 100; transition: 0.4s;
//           border-bottom: 1px solid transparent;
//         }
//         .navbar.scrolled { 
//           background: rgba(255, 255, 255, 0.95); 
//           backdrop-filter: blur(12px); 
//           border-bottom: 1px solid rgba(0,0,0,0.05); 
//           padding: 15px 0;
//         }
//         .navbar:not(.scrolled) { padding: 25px 0; color: white; }
//         .nav-inner { display: flex; justify-content: space-between; align-items: center; }
        
//         .logo { font-family: var(--font-heading); font-size: 28px; font-weight: 700; letter-spacing: -0.5px; display: flex; align-items: center; gap: 8px; }
//         .logo span { color: var(--orange); }
        
//         .nav-links { display: flex; gap: 40px; font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; }
//         .nav-item { cursor: pointer; position: relative; }
//         .nav-item::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: var(--orange); transition: 0.3s; }
//         .nav-item:hover::after { width: 100%; }

//         .btn-contact { 
//           background: var(--orange); color: white; border: none; padding: 12px 28px; 
//           font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 12px;
//           cursor: pointer; clip-path: polygon(10% 0, 100% 0, 100% 100%, 0% 100%);
//           transition: 0.3s;
//         }
//         .btn-contact:hover { background: var(--navy); transform: translateX(5px); }

//         /* --- HERO --- */
//         .hero { 
//           height: 100vh; position: relative; display: flex; align-items: center; overflow: hidden;
//           background: var(--navy); color: white;
//         }
//         .hero-bg { 
//           position: absolute; inset: 0; opacity: 0.4;
//           background: url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop') center/cover;
//         }
//         .hero-overlay {
//           position: absolute; inset: 0;
//           background: linear-gradient(90deg, rgba(15,23,42,1) 0%, rgba(15,23,42,0.8) 50%, rgba(15,23,42,0.2) 100%);
//         }
//         .hero-content { position: relative; z-index: 2; max-width: 800px; }
        
//         .hero-label { 
//           color: var(--orange); font-weight: 700; letter-spacing: 2px; text-transform: uppercase; 
//           margin-bottom: 20px; display: flex; align-items: center; gap: 10px; font-size: 14px;
//         }
//         .hero-label::before { content: ''; width: 40px; height: 2px; background: var(--orange); }
        
//         .hero-title { 
//           font-family: var(--font-heading); font-size: 82px; line-height: 1; margin-bottom: 30px; text-transform: uppercase;
//         }
//         .hero-desc { 
//           font-size: 18px; color: #94A3B8; margin-bottom: 40px; line-height: 1.6; max-width: 600px;
//           border-left: 2px solid rgba(255,255,255,0.2); padding-left: 20px;
//         }

//         /* --- STATS BAR --- */
//         .stats-bar { 
//           background: var(--orange); color: white; padding: 40px 0; margin-top: -80px; position: relative; z-index: 10; 
//         }
//         .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center; }
//         .stat-num { font-family: var(--font-heading); font-size: 48px; font-weight: 700; line-height: 1; }
//         .stat-label { font-size: 14px; font-weight: 600; text-transform: uppercase; margin-top: 5px; opacity: 0.9; }
//         .stat-item:not(:last-child) { border-right: 1px solid rgba(255,255,255,0.3); }

//         /* --- SERVICES --- */
//         .section { padding: 120px 0; position: relative; }
//         .section-header { margin-bottom: 60px; max-width: 600px; }
//         .section-tag { color: var(--orange); font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-size: 12px; margin-bottom: 10px; display: block; }
//         .section-title { font-family: var(--font-heading); font-size: 48px; line-height: 1.1; color: var(--navy); }
        
//         .services-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; }
//         .service-card { 
//           background: white; padding: 40px 30px; border: 1px solid #E2E8F0; transition: 0.3s;
//           border-top: 4px solid transparent; display: flex; flex-direction: column; gap: 20px;
//         }
//         .service-card:hover { border-top-color: var(--orange); box-shadow: 0 20px 40px rgba(0,0,0,0.05); transform: translateY(-10px); }
//         .icon-box { 
//           width: 60px; height: 60px; background: var(--concrete); color: var(--navy);
//           display: flex; align-items: center; justify-content: center; border-radius: 4px; transition: 0.3s;
//         }
//         .service-card:hover .icon-box { background: var(--navy); color: white; }
//         .service-title { font-family: var(--font-heading); font-size: 24px; font-weight: 600; }
//         .service-desc { color: var(--slate); font-size: 14px; line-height: 1.6; }

//         /* --- PROJECTS --- */
//         .projects-section { background: var(--navy); color: white; overflow: hidden; }
//         .project-slider { display: flex; gap: 0; }
//         .project-card { 
//           position: relative; height: 600px; flex: 1; transition: 0.5s; overflow: hidden; cursor: pointer; border-right: 1px solid rgba(255,255,255,0.1);
//         }
//         .project-card:hover { flex: 2; } /* Accordion effect */
//         .project-img { width: 100%; height: 100%; object-fit: cover; transition: 0.5s; filter: grayscale(100%); opacity: 0.6; }
//         .project-card:hover .project-img { filter: grayscale(0%); opacity: 1; scale: 1.1; }
        
//         .project-info { 
//           position: absolute; bottom: 0; left: 0; width: 100%; padding: 40px;
//           background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
//           transform: translateY(20px); transition: 0.4s;
//         }
//         .project-card:hover .project-info { transform: translateY(0); }
//         .proj-loc { color: var(--orange); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
//         .proj-name { font-family: var(--font-heading); font-size: 36px; margin: 5px 0; }
//         .proj-type { font-size: 14px; color: #ccc; display: flex; align-items: center; gap: 10px; opacity: 0; transition: 0.4s; }
//         .project-card:hover .proj-type { opacity: 1; transition-delay: 0.2s; }

//         /* --- CTA --- */
//         .cta-section { text-align: center; background: var(--concrete); }
//         .cta-box { max-width: 800px; margin: 0 auto; }
//         .btn-outline { 
//           border: 2px solid var(--navy); background: transparent; color: var(--navy); padding: 15px 40px; 
//           font-weight: 700; text-transform: uppercase; margin-top: 30px; cursor: pointer; transition: 0.3s;
//         }
//         .btn-outline:hover { background: var(--navy); color: white; }

//         /* --- FOOTER --- */
//         .footer { background: #0B1120; color: white; padding: 80px 0 30px; border-top: 4px solid var(--orange); }
//         .footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 60px; }
//         .footer-col h4 { font-family: var(--font-heading); font-size: 18px; margin-bottom: 25px; letter-spacing: 1px; }
//         .footer-links li { list-style: none; margin-bottom: 12px; font-size: 14px; color: #94A3B8; cursor: pointer; transition: 0.2s; }
//         .footer-links li:hover { color: var(--orange); padding-left: 5px; }
        
//         .contact-item { display: flex; gap: 15px; margin-bottom: 20px; color: #94A3B8; font-size: 14px; }
//         .contact-icon { color: var(--orange); }

//         .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 30px; display: flex; justify-content: space-between; font-size: 12px; color: #64748B; }

//         @media (max-width: 1024px) {
//           .hero-title { font-size: 56px; }
//           .services-grid, .stats-grid { grid-template-columns: 1fr 1fr; }
//           .project-slider { flex-direction: column; }
//           .project-card { height: 300px; width: 100%; border-bottom: 1px solid rgba(255,255,255,0.1); }
//           .footer-grid { grid-template-columns: 1fr; gap: 30px; }
//           .navbar:not(.scrolled) { color: var(--navy); background: white; } /* Mobile nav fix */
//           .nav-links { display: none; } /* Hide desktop menu on mobile */
//         }
//       `}</style>

//       {/* --- NAVBAR --- */ }
//       <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
//         <div className="container nav-inner">
//           <Link href="/" className="logo">
//             <Building2 size={28} />
//             MKS<span>CONSULTANT</span>
//           </Link>

//           <ul className="nav-links">
//             <li className="nav-item">About</li>
//             <li className="nav-item">Services</li>
//             <li className="nav-item">Projects</li>
//             <li className="nav-item">Careers</li>
//           </ul>

//           <button className="btn-contact">Get a Quote</button>
//         </div>
//       </nav>

//       {/* --- HERO SECTION --- */}
//       <section className="hero">
//         <div className="hero-bg"></div>
//         <div className="hero-overlay"></div>
//         <div className="container hero-content">
//           <motion.div style={{ y: yHero, opacity: opacityHero }}>
//             <span className="hero-label">Civil Engineering Excellence</span>
//             <h1 className="hero-title">Building The <br/>Future Foundation</h1>
//             <p className="hero-desc">
//               MKS Consultant delivers precision engineering solutions for complex infrastructure. 
//               From structural analysis to urban planning, we turn blueprints into enduring realities.
//             </p>
//             <div style={{ display: 'flex', gap: '20px' }}>
//               <button className="btn-contact" style={{ fontSize: '14px', padding: '16px 40px' }}>
//                 Our Expertise
//               </button>
//               <button className="btn-contact" style={{ background: 'transparent', border: '1px solid white' }}>
//                 View Portfolio
//               </button>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* --- STATS BANNER --- */}
//       <div className="stats-bar">
//         <div className="container stats-grid">
//           {stats.map((stat, i) => (
//             <motion.div 
//               key={i} 
//               className="stat-item"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.1 }}
//               viewport={{ once: true }}
//             >
//               <span className="stat-num">{stat.num}</span>
//               <p className="stat-label">{stat.label}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* --- SERVICES SECTION --- */}
//       <section className="section grid-bg">
//         <div className="container">
//           <div className="section-header">
//             <span className="section-tag">Our Expertise</span>
//             <h2 className="section-title">Comprehensive Civil Solutions</h2>
//           </div>

//           <div className="services-grid">
//             {services.map((service, i) => (
//               <motion.div 
//                 key={i} 
//                 className="service-card"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <div className="icon-box">{service.icon}</div>
//                 <h3 className="service-title">{service.title}</h3>
//                 <p className="service-desc">{service.desc}</p>
//                 <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: '700', color: 'var(--navy)' }}>
//                   LEARN MORE <ArrowRight size={14} color="var(--orange)" />
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- FEATURED PROJECTS (Accordion Slider) --- */}
//       <section className="projects-section">
//         <div className="container" style={{ padding: '80px 24px 40px' }}>
//           <span className="section-tag" style={{ color: 'white' }}>Featured Work</span>
//           <h2 className="section-title" style={{ color: 'white', marginBottom: '40px' }}>Landmark Projects</h2>
//         </div>
        
//         <div className="project-slider">
//           {projects.map((proj) => (
//             <div key={proj.id} className="project-card">
//               <img src={proj.img} alt={proj.name} className="project-img" />
//               <div className="project-info">
//                 <span className="proj-loc"><MapPin size={12} style={{ display: 'inline', marginRight: 4 }} /> {proj.loc}</span>
//                 <h3 className="proj-name">{proj.name}</h3>
//                 <div className="proj-type">
//                   <Construction size={16} color="var(--orange)" /> 
//                   <span>{proj.type} Development</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- CTA SECTION --- */}
//       <section className="section cta-section">
//         <div className="container cta-box">
//           <HardHat size={48} color="var(--orange)" style={{ margin: '0 auto 20px' }} />
//           <h2 className="section-title">Ready to Start Your Project?</h2>
//           <p style={{ fontSize: '18px', color: 'var(--slate)', marginTop: '20px' }}>
//             Consult with our certified engineers to ensure structural integrity and efficiency.
//           </p>
//           <button className="btn-outline">Schedule Consultation</button>
//         </div>
//       </section>

//       {/* --- FOOTER --- */}
//       <footer className="footer">
//         <div className="container">
//           <div className="footer-grid">
//             <div className="footer-col">
//               <Link href="/" className="logo" style={{ color: 'white', marginBottom: '20px', display: 'inline-block' }}>
//                 <Building2 size={28} />
//                 MKS<span>CONSULTANT</span>
//               </Link>
//               <p style={{ color: '#94A3B8', fontSize: '14px', lineHeight: '1.6' }}>
//                 A premier civil engineering consultancy firm dedicated to building sustainable, safe, and innovative infrastructure for the future.
//               </p>
//             </div>

//             <div className="footer-col">
//               <h4>Quick Links</h4>
//               <ul className="footer-links">
//                 <li>About Company</li>
//                 <li>Our Services</li>
//                 <li>Project Portfolio</li>
//                 <li>Safety Standards</li>
//                 <li>Careers</li>
//               </ul>
//             </div>

//             <div className="footer-col">
//               <h4>Services</h4>
//               <ul className="footer-links">
//                 <li>Structural Design</li>
//                 <li>Project Management</li>
//                 <li>Site Surveying</li>
//                 <li>Urban Planning</li>
//                 <li>Consultancy</li>
//               </ul>
//             </div>

//             <div className="footer-col">
//               <h4>Contact Us</h4>
//               <div className="contact-item">
//                 <MapPin size={20} className="contact-icon" />
//                 <span>123 Engineering Blvd, Tech Park, Mumbai 400001</span>
//               </div>
//               <div className="contact-item">
//                 <Phone size={20} className="contact-icon" />
//                 <span>+91 98765 43210</span>
//               </div>
//               <div className="contact-item">
//                 <Mail size={20} className="contact-icon" />
//                 <span>contact@mksconsultant.com</span>
//               </div>
//             </div>
//           </div>

//           <div className="footer-bottom">
//             <p>© 2025 MKS Consultant Pvt Ltd. All rights reserved.</p>
//             <div style={{ display: 'flex', gap: '20px' }}>
//               <span>Privacy Policy</span>
//               <span>Terms of Service</span>
//               <span>Sitemap</span>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }