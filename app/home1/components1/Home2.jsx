// "use client";

// import React, { useRef, useState, useEffect, useCallback } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// // --- BEFORE/AFTER SLIDER COMPONENT ---
// const BeforeAfterSlider = ({ beforeSrc, afterSrc }) => {
//   const containerRef = useRef(null);
//   const [position, setPosition] = useState(0); // Start at 0 for sweep animation
//   const [isResizing, setIsResizing] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);

//   // Initial sweep animation
//   useEffect(() => {
//     const timer = setTimeout(() => setPosition(50), 500);
//     return () => clearTimeout(timer);
//   }, []);

//   const updatePosition = useCallback((clientX) => {
//     if (!containerRef.current) return;
//     const rect = containerRef.current.getBoundingClientRect();
//     let x = clientX - rect.left;
//     let newPos = (x / rect.width) * 100;
//     if (newPos < 0) newPos = 0;
//     if (newPos > 100) newPos = 100;
//     setPosition(newPos);
//   }, []);

//   const handleMouseDown = (e) => { e.preventDefault(); setIsResizing(true); };
//   const handleTouchStart = () => setIsResizing(true);

//   useEffect(() => {
//     const handleMouseMove = (e) => isResizing && updatePosition(e.clientX);
//     const handleTouchMove = (e) => isResizing && updatePosition(e.touches[0].clientX);
//     const handleStop = () => setIsResizing(false);

//     if (isResizing) {
//       window.addEventListener("mousemove", handleMouseMove);
//       window.addEventListener("touchmove", handleTouchMove);
//       window.addEventListener("mouseup", handleStop);
//       window.addEventListener("touchend", handleStop);
//     }
//     return () => {
//       window.removeEventListener("mousemove", handleMouseMove);
//       window.removeEventListener("touchmove", handleTouchMove);
//       window.removeEventListener("mouseup", handleStop);
//       window.removeEventListener("touchend", handleStop);
//     };
//   }, [isResizing, updatePosition]);

//   return (
//     <div 
//       className="slider-wrapper" 
//       style={{ 
//         position: 'relative', 
//         width: '100%', 
//         height: '600px', 
//         userSelect: 'none'
//       }}
//     >
//       <div 
//         ref={containerRef}
//         className="slider-container" 
//         style={{
//           position: 'relative',
//           width: '100%',
//           height: '100%',
//           overflow: 'hidden',
//           borderRadius: '20px',
//           backgroundColor: '#f0f0f0',
//           touchAction: 'none'
//         }}
//       >
//         {/* --- 1. BEFORE IMAGE (Bottom Layer) --- */}
//         <img 
//           src={beforeSrc} 
//           alt="Before" 
//           style={{
//             position: 'absolute', // Fixed positioning
//             top: 0,
//             left: 0,
//             width: '100%',
//             height: '100%',
//             objectFit: 'cover',
//             opacity: isLoaded ? 1 : 0,
//             transition: 'opacity 0.5s ease'
//           }}
//           onLoad={() => setIsLoaded(true)}
//         />
        
//         <span style={{ 
//             position: 'absolute', top: '25px', left: '25px', 
//             padding: '8px 16px', background: 'rgba(0,0,0,0.5)', 
//             color: 'white', borderRadius: '20px', fontSize: '0.8rem',
//             zIndex: 10, opacity: position < 10 ? 0 : 1 
//         }}>Before</span>

//         {/* --- 2. AFTER IMAGE (Top Layer - Clipped) --- */}
//         <div 
//           style={{ 
//             position: 'absolute', // Fixed positioning (On Top)
//             top: 0,
//             left: 0,
//             width: '100%',
//             height: '100%',
//             overflow: 'hidden',
//             clipPath: `inset(0 ${100 - position}% 0 0)`,
//             transition: isResizing ? "none" : "clip-path 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
//           }}
//         >
//           <img 
//             src={afterSrc} 
//             alt="After" 
//             style={{
//               width: '100%',
//               height: '100%',
//               objectFit: 'cover'
//             }} 
//           />
//         </div>
        
//         <span style={{ 
//             position: 'absolute', top: '25px', right: '25px', 
//             padding: '8px 16px', background: 'rgba(255,255,255,0.8)', 
//             color: 'black', borderRadius: '20px', fontSize: '0.8rem',
//             zIndex: 10, opacity: position > 90 ? 0 : 1 
//         }}>After</span>

//         {/* --- 3. SLIDER HANDLE --- */}
//         <div 
//           style={{ 
//             position: 'absolute',
//             top: 0, bottom: 0,
//             left: `${position}%`,
//             width: '2px',
//             background: 'white',
//             transform: 'translateX(-50%)',
//             zIndex: 20,
//             boxShadow: '0 0 15px rgba(0,0,0,0.3)',
//             transition: isResizing ? "none" : "left 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
//           }}
//         >
//           <div 
//             onMouseDown={handleMouseDown}
//             onTouchStart={handleTouchStart}
//             style={{ position: 'absolute', top: 0, bottom: 0, left: '-20px', right: '-20px', cursor: 'col-resize', zIndex: 30 }}
//           ></div>
          
//           <div style={{
//             position: 'absolute', top: '50%', left: '50%',
//             transform: `translate(-50%, -50%) scale(${isResizing ? 1.1 : 1})`,
//             width: '56px', height: '56px',
//             backgroundColor: 'white', borderRadius: '50%',
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//             boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
//             transition: 'transform 0.2s',
//             pointerEvents: 'none'
//           }}>
//             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M15 18l-6-6 6-6" />
//               <path d="M21 18l-6-6 6-6" style={{ transform: 'rotate(180deg)', transformOrigin: 'center' }} />
//             </svg>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // --- MAIN HOME COMPONENT ---
// const Home2 = () => {
//   const router = useRouter();

//   const ArrowIcon = () => (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <line x1="5" y1="12" x2="19" y2="12"></line>
//       <polyline points="12 5 19 12 12 19"></polyline>
//     </svg>
//   );

//   const ArrowIconLeft = () => (
//      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <line x1="19" y1="12" x2="5" y2="12"></line>
//         <polyline points="12 19 5 12 12 5"></polyline>
//     </svg>
//   );

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');

//         :root {
//           --background-color: #ffffff;
//           --text-color: #1a1a1a;
//           --card-bg: #f5f5f5;
//           --border-color: #e0e0e0;
//         }

//         .sunrise-container {
//           font-family: 'Manrope', sans-serif;
//           background-color: var(--background-color);
//           color: var(--text-color);
//           padding: 2rem 4rem;
//           min-height: 100vh;
//           display: flex;
//           flex-direction: column;
//           box-sizing: border-box;
//           max-width: 1600px;
//           margin: 0 auto;
//         }

//         .sunrise-header { text-align: center; margin-bottom: 2rem; }
//         .header-button {
//           background-color: transparent; border: 1px solid var(--border-color);
//           border-radius: 999px; padding: 0.5rem 1rem; font-size: 0.9rem;
//           cursor: pointer; transition: all 0.2s ease-in-out;
//           font-family: 'Manrope', sans-serif;
//         }
//         .header-button:hover { background-color: #f0f0f0; }

//         .main-title {
//           font-size: 3.5rem; font-weight: 500; text-align: center;
//           max-width: 800px; margin: 0 auto 3rem auto; line-height: 1.2;
//         }

//         .main-content {
//           display: grid; grid-template-columns: 1fr 1.5fr 1.2fr;
//           gap: 2rem; align-items: start; margin-bottom: 4rem;
//         }

//         .left-column { padding-top: 2rem; }
//         .about-us-tag {
//           border: 1px solid var(--border-color); border-radius: 999px;
//           padding: 0.4rem 0.8rem; display: inline-block; font-size: 0.8rem;
//           margin-bottom: 1.5rem;
//         }
//         .left-column h2 {
//           font-size: 1.8rem; font-weight: 500; margin-bottom: 1rem; line-height: 1.3;
//         }
//         .learn-more-button {
//           background-color: var(--text-color); color: var(--background-color);
//           border: none; border-radius: 999px; padding: 0.8rem 1.5rem;
//           font-size: 1rem; cursor: pointer; display: inline-flex;
//           align-items: center; gap: 0.5rem; transition: opacity 0.2s ease;
//           font-family: 'Manrope', sans-serif;
//         }
//         .learn-more-button:hover { opacity: 0.8; }
//         .learn-more-button .icon-wrapper {
//           background-color: var(--background-color); color: var(--text-color);
//           border-radius: 50%; width: 24px; height: 24px;
//           display: grid; place-items: center;
//         }

//         .card {
//           position: relative; border-radius: 20px; overflow: hidden;
//           color: white; display: flex; flex-direction: column;
//           justify-content: space-between;
//         }
//         .card img {
//           position: absolute; top: 0; left: 0; width: 100%; height: 100%;
//           object-fit: cover; z-index: 1;
//         }
//         .card::after {
//            content: ''; position: absolute; inset: 0;
//            background: linear-gradient(to top, rgba(0,0,0,0.6), transparent 50%);
//            z-index: 2;
//         }
//         .card-content {
//           position: relative; z-index: 3; padding: 1.5rem;
//           display: flex; flex-direction: column; height: 100%;
//         }
//         .card-tag {
//           background-color: rgba(255, 255, 255, 0.2); backdrop-filter: blur(8px);
//           border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 999px;
//           padding: 0.4rem 0.8rem; font-size: 0.8rem; align-self: flex-start;
//         }
//         .center-card { height: 500px; }
//         .center-card-text {
//           margin-top: auto; font-size: 1.5rem; line-height: 1.4;
//           max-width: 90%; margin-bottom: 1rem;
//         }
//         .card-footer {
//           display: flex; justify-content: space-between; align-items: center;
//           margin-top: auto;
//         }
//         .location-tag {
//           background-color: rgba(255, 255, 255, 0.2); backdrop-filter: blur(8px);
//           border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 999px;
//           padding: 0.4rem 0.8rem; font-size: 0.9rem;
//           display: flex; align-items: center; gap: 0.3rem;
//         }
//         .location-tag::before { content: '●'; color: white; font-size: 0.6rem; opacity: 0.8; }
//         .card-button {
//           background-color: rgba(255, 255, 255, 0.9); color: black;
//           border-radius: 50%; width: 48px; height: 48px;
//           display: grid; place-items: center; cursor: pointer;
//           transition: transform 0.2s ease;
//         }
//         .card-button:hover { transform: scale(1.1); }

//         .right-column { display: flex; flex-direction: column; gap: 1.5rem; }
//         .right-card { height: 300px; }
//         .right-column-text { font-size: 0.9rem; color: #666; line-height: 1.6; }
//         .navigation-arrows { align-self: flex-end; display: flex; gap: 0.5rem; }
//         .nav-arrow {
//           background-color: transparent; border: 1px solid var(--border-color);
//           color: var(--text-color); width: 48px; height: 48px;
//           border-radius: 50%; display: grid; place-items: center;
//           cursor: pointer; transition: all 0.2s ease;
//         }
//         .nav-arrow.dark {
//           background-color: var(--text-color); color: var(--background-color);
//           border-color: var(--text-color);
//         }
//         .nav-arrow:hover { background-color: #f0f0f0; }
//         .nav-arrow.dark:hover { opacity: 0.8; }

//         .renovation-section { margin-top: 2rem; width: 100%; }
//         .section-header {
//           display: flex; justify-content: space-between; align-items: flex-end;
//           margin-bottom: 2rem;
//         }
//         .section-header h3 { font-size: 2.2rem; font-weight: 500; margin: 0; }
//         .section-header p {
//           color: #666; max-width: 400px; text-align: right;
//           font-size: 0.95rem; line-height: 1.5;
//         }

//         @media (max-width: 1200px) {
//           .main-content { grid-template-columns: 1fr 1.5fr; }
//           .left-column { grid-row: 2; grid-column: 1 / 2; }
//           .right-column { grid-column: 1 / 3; flex-direction: row; align-items: center; }
//         }
//         @media (max-width: 768px) {
//           .sunrise-container { padding: 1rem 1.5rem; }
//           .main-title { font-size: 2.5rem; }
//           .main-content { grid-template-columns: 1fr; }
//           .right-column { flex-direction: column; align-items: stretch; }
//           .section-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
//           .section-header p { text-align: left; }
//         }
//       `}</style>

//       <div className="sunrise-container">
//         <header className="sunrise-header">
//           <button className="header-button">Let's know us</button>
//         </header>

//         <h1 className="main-title">
//           Explore Stays, About Comfort, Your Stay, Our Priority
//         </h1>

//         <main className="main-content">
//           <section className="left-column">
//             <span className="about-us-tag">About Us</span>
//             <h2>
//               Sunrise is a trusted platform connecting travelers with top hotels
//               across the country
//             </h2>
            
//             {/* --- UPDATED BUTTON --- */}
//             <button 
//               className="learn-more-button" 
//               onClick={() => router.push('/subscribe')}
//             >
//               Learn More
//               <span className="icon-wrapper"><ArrowIcon /></span>
//             </button>
//             {/* ---------------------- */}

//           </section>

//           <section className="card center-card">
//             <img
//               src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
//               alt="Modern hotel room with city view"
//             />
//             <div className="card-content">
//               <span className="card-tag">Outdoor area</span>
//               <p className="center-card-text">
//                 A versatile platform offering a wide range of hotel options and services
//               </p>
//               <div className="card-footer">
//                 <span className="location-tag">NYC, United States</span>
//                 <div className="card-button"><ArrowIcon /></div>
//               </div>
//             </div>
//           </section>

//           <section className="right-column">
//             <div className="card right-card">
//               <img
//                 src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1325&q=80"
//                 alt="Luxury hotel room with ocean view"
//               />
//                <div className="card-content">
//                   <span className="card-tag">Out door</span>
//                    <div className="card-footer">
//                       <span className="location-tag">NYC, United States</span>
//                       <div className="card-button"><ArrowIcon /></div>
//                   </div>
//               </div>
//             </div>
//             <p className="right-column-text">
//               Explore the perfect destination for comfort, relaxation, and luxury.
//               Where hospitality meets excellence in every stay.
//             </p>
//             <div className="navigation-arrows">
//                 <button className="nav-arrow"><ArrowIconLeft /></button>
//                 <button className="nav-arrow dark"><ArrowIcon /></button>
//             </div>
//           </section>
//         </main>

//         {/* --- BEFORE / AFTER SLIDER SECTION --- */}
//         <section className="renovation-section">
//           <div className="section-header">
//             <h3>Experience The Transformation</h3>
//             <p>See how we transform ordinary spaces into luxurious sanctuaries. Drag the slider to view our renovation process.</p>
//           </div>
          
//            <BeforeAfterSlider beforeSrc="/after.png" afterSrc="/before.png" />
//         </section>
//       </div>
//     </>
//   );
// };

// export default Home2;




"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// --- BEFORE/AFTER SLIDER COMPONENT ---
const BeforeAfterSlider = ({ beforeSrc, afterSrc }) => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(0); 
  const [isResizing, setIsResizing] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setPosition(50), 500);
    return () => clearTimeout(timer);
  }, []);

  const updatePosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    let newPos = (x / rect.width) * 100;
    if (newPos < 0) newPos = 0;
    if (newPos > 100) newPos = 100;
    setPosition(newPos);
  }, []);

  const handleMouseDown = (e) => { e.preventDefault(); setIsResizing(true); };
  const handleTouchStart = () => setIsResizing(true);

  useEffect(() => {
    const handleMouseMove = (e) => isResizing && updatePosition(e.clientX);
    const handleTouchMove = (e) => isResizing && updatePosition(e.touches[0].clientX);
    const handleStop = () => setIsResizing(false);

    if (isResizing) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("mouseup", handleStop);
      window.addEventListener("touchend", handleStop);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseup", handleStop);
      window.removeEventListener("touchend", handleStop);
    };
  }, [isResizing, updatePosition]);

  return (
    <div className="slider-wrapper" style={{ position: 'relative', width: '100%', height: '600px', userSelect: 'none' }}>
      <div ref={containerRef} className="slider-container" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: '20px', backgroundColor: '#f0f0f0', touchAction: 'none' }}>
        <img src={beforeSrc} alt="Before" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease' }} onLoad={() => setIsLoaded(true)} />
        <span style={{ position: 'absolute', top: '25px', left: '25px', padding: '8px 16px', background: 'rgba(0,0,0,0.5)', color: 'white', borderRadius: '20px', fontSize: '0.8rem', zIndex: 10, opacity: position < 10 ? 0 : 1 }}>Draft</span>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', clipPath: `inset(0 ${100 - position}% 0 0)`, transition: isResizing ? "none" : "clip-path 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
          <img src={afterSrc} alt="After" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <span style={{ position: 'absolute', top: '25px', right: '25px', padding: '8px 16px', background: 'rgba(255,255,255,0.8)', color: 'black', borderRadius: '20px', fontSize: '0.8rem', zIndex: 10, opacity: position > 90 ? 0 : 1 }}>Final</span>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${position}%`, width: '2px', background: 'white', transform: 'translateX(-50%)', zIndex: 20, boxShadow: '0 0 15px rgba(0,0,0,0.3)', transition: isResizing ? "none" : "left 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>
          <div onMouseDown={handleMouseDown} onTouchStart={handleTouchStart} style={{ position: 'absolute', top: 0, bottom: 0, left: '-20px', right: '-20px', cursor: 'col-resize', zIndex: 30 }}></div>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, -50%) scale(${isResizing ? 1.1 : 1})`, width: '56px', height: '56px', backgroundColor: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', transition: 'transform 0.2s', pointerEvents: 'none' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" /><path d="M21 18l-6-6 6-6" style={{ transform: 'rotate(180deg)', transformOrigin: 'center' }} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN HOME COMPONENT ---
const Home2 = () => {
  const router = useRouter();

  const ArrowIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );

  const ArrowIconLeft = () => (
     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');
        :root { --background-color: #ffffff; --text-color: #1a1a1a; --card-bg: #f5f5f5; --border-color: #e0e0e0; }
        
        /* UPDATED: Uses the exact #e5e5e5 color blending into white */
        .sunrise-container { 
          font-family: 'Manrope', sans-serif; 
          background: linear-gradient(to bottom, #e5e5e5 0%, #f5f5f5 15%, #ffffff 35%);
          color: var(--text-color); 
          padding: 4rem 4rem 2rem 4rem; 
          min-height: 100vh; 
          display: flex; 
          flex-direction: column; 
          box-sizing: border-box; 
          max-width: 1600px; 
          margin: 0 auto; 
        }
        
        .sunrise-header { text-align: center; margin-bottom: 2.5rem; }
        
        .header-button { 
          background-color: rgba(255, 255, 255, 0.8); 
          backdrop-filter: blur(4px);
          border: 1px solid var(--border-color); 
          border-radius: 999px; 
          padding: 0.5rem 1.25rem; 
          font-size: 0.9rem; 
          font-weight: 500;
          color: #3f3f46;
          cursor: pointer; 
          transition: all 0.2s ease-in-out; 
          font-family: 'Manrope', sans-serif; 
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
        .header-button:hover { background-color: #ffffff; }
        
        .main-title { font-size: 3.5rem; font-weight: 500; text-align: center; max-width: 900px; margin: 0 auto 4rem auto; line-height: 1.2; letter-spacing: -0.02em; }
        .main-content { display: grid; grid-template-columns: 1fr 1.5fr 1.2fr; gap: 2rem; align-items: start; margin-bottom: 4rem; }
        .left-column { padding-top: 2rem; }
        .about-us-tag { border: 1px solid var(--border-color); border-radius: 999px; padding: 0.4rem 0.8rem; display: inline-block; font-size: 0.8rem; margin-bottom: 1.5rem; }
        .left-column h2 { font-size: 1.8rem; font-weight: 500; margin-bottom: 1rem; line-height: 1.3; }
        .learn-more-button { background-color: var(--text-color); color: var(--background-color); border: none; border-radius: 999px; padding: 0.8rem 1.5rem; font-size: 1rem; cursor: pointer; display: inline-flex; align-items: center; gap: 0.5rem; transition: opacity 0.2s ease; font-family: 'Manrope', sans-serif; }
        .learn-more-button:hover { opacity: 0.8; }
        .learn-more-button .icon-wrapper { background-color: var(--background-color); color: var(--text-color); border-radius: 50%; width: 24px; height: 24px; display: grid; place-items: center; }
        .card { position: relative; border-radius: 20px; overflow: hidden; color: white; display: flex; flex-direction: column; justify-content: space-between; }
        .card img { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }
        .card::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.6), transparent 50%); z-index: 2; }
        .card-content { position: relative; z-index: 3; padding: 1.5rem; display: flex; flex-direction: column; height: 100%; }
        .card-tag { background-color: rgba(255, 255, 255, 0.2); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 999px; padding: 0.4rem 0.8rem; font-size: 0.8rem; align-self: flex-start; }
        .center-card { height: 500px; }
        .center-card-text { margin-top: auto; font-size: 1.5rem; line-height: 1.4; max-width: 90%; margin-bottom: 1rem; }
        .card-footer { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
        .location-tag { background-color: rgba(255, 255, 255, 0.2); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 999px; padding: 0.4rem 0.8rem; font-size: 0.9rem; display: flex; align-items: center; gap: 0.3rem; }
        .location-tag::before { content: '●'; color: white; font-size: 0.6rem; opacity: 0.8; }
        .card-button { background-color: rgba(255, 255, 255, 0.9); color: black; border-radius: 50%; width: 48px; height: 48px; display: grid; place-items: center; cursor: pointer; transition: transform 0.2s ease; }
        .card-button:hover { transform: scale(1.1); }
        .right-column { display: flex; flex-direction: column; gap: 1.5rem; }
        .right-card { height: 300px; }
        .right-column-text { font-size: 0.9rem; color: #666; line-height: 1.6; }
        .navigation-arrows { align-self: flex-end; display: flex; gap: 0.5rem; }
        .nav-arrow { background-color: transparent; border: 1px solid var(--border-color); color: var(--text-color); width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; transition: all 0.2s ease; }
        .nav-arrow.dark { background-color: var(--text-color); color: var(--background-color); border-color: var(--text-color); }
        .nav-arrow:hover { background-color: #f0f0f0; }
        .nav-arrow.dark:hover { opacity: 0.8; }
        .renovation-section { margin-top: 2rem; width: 100%; }
        .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; }
        .section-header h3 { font-size: 2.2rem; font-weight: 500; margin: 0; }
        .section-header p { color: #666; max-width: 400px; text-align: right; font-size: 0.95rem; line-height: 1.5; }
        @media (max-width: 1200px) { .main-content { grid-template-columns: 1fr 1.5fr; } .left-column { grid-row: 2; grid-column: 1 / 2; } .right-column { grid-column: 1 / 3; flex-direction: row; align-items: center; } }
        @media (max-width: 768px) { .sunrise-container { padding: 3rem 1.5rem 1rem 1.5rem; } .main-title { font-size: 2.5rem; } .main-content { grid-template-columns: 1fr; } .right-column { flex-direction: column; align-items: stretch; } .section-header { flex-direction: column; align-items: flex-start; gap: 1rem; } .section-header p { text-align: left; } }
      `}</style>

      <div className="sunrise-container">
        <header className="sunrise-header">
          <button className="header-button">Engineering Excellence Since 2012</button>
        </header>

        <h1 className="main-title">
          Innovative Engineering, Architectural Vision, Turning Ideas Into Landmarks
        </h1>

        <main className="main-content">
          <section className="left-column">
            <span className="about-us-tag">About MKS</span>
            <h2>
              MKS Consultant is a trusted architectural and civil engineering firm based in Madurai
            </h2>
            <button className="learn-more-button" onClick={() => router.push('/about')}>
              Learn More <span className="icon-wrapper"><ArrowIcon /></span>
            </button>
          </section>

          <section className="card center-card">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1470&q=80" alt="High-rise architectural structure" />
            <div className="card-content">
              <span className="card-tag">Structural Design</span>
              <p className="center-card-text">
                Delivering over 560+ successful milestones with structural precision and Vastu harmony
              </p>
              <div className="card-footer">
                <span className="location-tag">Madurai, TN</span>
                <div className="card-button"><ArrowIcon /></div>
              </div>
            </div>
          </section>

          <section className="right-column">
            <div className="card right-card">
              <img src="https://images.unsplash.com/photo-1503387762-592dee58c190?auto=format&fit=crop&w=1325&q=80" alt="Architectural blueprint and construction" />
              <div className="card-content">
                <span className="card-tag">Consultancy</span>
                <div className="card-footer">
                  <span className="location-tag">Tamil Nadu, India</span>
                  <div className="card-button"><ArrowIcon /></div>
                </div>
              </div>
            </div>
            <p className="right-column-text">
              Bridging traditional wisdom with modern innovation to shape a smarter, 
              more resilient future for our clients.
            </p>
            <div className="navigation-arrows">
                <button className="nav-arrow"><ArrowIconLeft /></button>
                <button className="nav-arrow dark"><ArrowIcon /></button>
            </div>
          </section>
        </main>

        <section className="renovation-section">
          <div className="section-header">
            <h3>From Vision to Landmark</h3>
            <p>See how we evolve conceptual raw drafts into finished architectural masterpieces with our expert consultancy.</p>
          </div>
          <BeforeAfterSlider beforeSrc="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=1200" afterSrc="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200" />
        </section>
      </div>
    </>
  );
};

export default Home2;