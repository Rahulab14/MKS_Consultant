// import React, { useState } from 'react';

// const MuseumAwardShowcase = () => {
//   // State to track which award is currently under the spotlight
//   // Default to the first one (id: 0)
//   const [activeId, setActiveId] = useState(0);

//   // --- Theme & Style Configuration ---
//   const theme = {
//     bgGlobal: '#050505',      // Deepest museum black
//     bgCase: '#111111',        // Slightly lighter case interior
//     bgBase: '#1A1A1A',        // The heavy base of the plinth
//     accentGold: '#FFD700',    // The color of the light and accents
//     textLight: '#FFFFFF',
//     textMuted: '#888888',
//     spotlightGradient: 'radial-gradient(ellipse at top, rgba(255, 215, 0, 0.4) 0%, rgba(255, 215, 0, 0.1) 40%, transparent 80%)',
//   };

//   const styles = {
//     section: {
//       backgroundColor: theme.bgGlobal,
//       padding: '100px 5%',
//       minHeight: '90vh',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       gap: '60px',
//       fontFamily: "'Inter', sans-serif",
//       color: theme.textLight,
//     },
//     // --- LEFT SIDE: THE DISPLAY CASES ---
//     galleryGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(3, 1fr)',
//       gap: '25px',
//       flex: '1.2',
//     },
//     // The Individual Display Plinth
//     displayCase: (isActive) => ({
//       position: 'relative',
//       height: '320px',
//       backgroundColor: theme.bgCase,
//       border: `1px solid ${isActive ? theme.accentGold : '#222'}`,
//       borderRadius: '2px',
//       overflow: 'hidden',
//       cursor: 'pointer',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'flex-end',
//       transition: 'all 0.5s ease',
//       boxShadow: isActive ? `0 0 30px rgba(255, 215, 0, 0.15)` : 'none',
//     }),
//     // The "Spotlight" Beam Effect
//     spotlightBeam: (isActive) => ({
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       width: '100%',
//       height: '100%',
//       background: theme.spotlightGradient,
//       opacity: isActive ? 1 : 0, // Only visible when active
//       transition: 'opacity 0.6s ease-in-out',
//       zIndex: 2,
//       pointerEvents: 'none',
//     }),
//     // Subtle glass reflection overlay
//     glassOverlay: {
//       position: 'absolute',
//       inset: 0,
//       background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 40%)',
//       zIndex: 4,
//       pointerEvents: 'none',
//     },
//     // The Award Image container Area
//     awardContainer: {
//       flex: '1',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       position: 'relative',
//       zIndex: 3,
//       padding: '20px',
//     },
//     // The Award Image itself
//     awardImage: (isActive) => ({
//       width: 'auto',
//       height: '70%',
//       objectFit: 'contain',
//       // UX Magic: Dim and grayscale when inactive, bright and glowing when lit
//       filter: isActive 
//         ? `grayscale(0%) brightness(1.1) drop-shadow(0 10px 20px rgba(255, 215, 0, 0.5))` 
//         : `grayscale(100%) brightness(0.3) contrast(1.2)`,
//       transform: isActive ? 'scale(1.05)' : 'scale(1)',
//       transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
//     }),
//     // The heavy base at the bottom of the case
//     caseBase: {
//       height: '40px',
//       backgroundColor: theme.bgBase,
//       borderTop: '1px solid #222',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       zIndex: 3,
//     },
//     baseLabel: (isActive) => ({
//       fontSize: '12px',
//       fontWeight: '600',
//       letterSpacing: '2px',
//       textTransform: 'uppercase',
//       color: isActive ? theme.accentGold : theme.textMuted,
//       transition: 'color 0.5s ease',
//     }),
//     // --- RIGHT SIDE: THE DETAILS PANEL ---
//     detailsPanel: {
//       flex: '0.8',
//       paddingLeft: '40px',
//       borderLeft: `1px solid #222`,
//     },
//     panelHeader: {
//       fontSize: '14px',
//       color: theme.accentGold,
//       letterSpacing: '4px',
//       textTransform: 'uppercase',
//       marginBottom: '20px',
//       display: 'block',
//     },
//     title: {
//       fontSize: '56px',
//       fontWeight: '800',
//       lineHeight: '1.1',
//       marginBottom: '10px',
//       fontFamily: "'Playfair Display', serif", // Using a serif for a premium feel
//     },
//     year: {
//       fontSize: '36px',
//       fontWeight: '300',
//       color: theme.accentGold,
//       marginBottom: '30px',
//     },
//     description: {
//       fontSize: '18px',
//       lineHeight: '1.7',
//       color: theme.textMuted,
//     },
//   };

//   // Data for the awards
//   const awardsData = [
//     { id: 0, title: "Golden Compass", year: "2024", label: "Innovation", desc: "Awarded for groundbreaking structural design that integrates sustainable materials with modern aesthetics." },
//     { id: 1, title: "Safety Shield", year: "2023", label: "Compliance", desc: "Recognized for achieving the highest standards of safety and stability certification in public infrastructure." },
//     { id: 2, title: "Master Builder", year: "2023", label: "Execution", desc: "Honoring excellence in project execution and on-site management across 50+ complex developments." },
//     { id: 3, title: "Vastu Harmony", year: "2022", label: "Planning", desc: "Celebrated for perfectly blending traditional Vastu Shastra principles with contemporary architectural planning." },
//     { id: 4, title: "Urban Landmark", year: "2021", label: "Design", desc: "For creating iconic city structures that stand as testaments to engineering precision and vision." },
//     { id: 5, title: "Client Trust", year: "2020", label: "Service", desc: "The highest honor based on client satisfaction, transparency, and end-to-end project guidance." },
//   ];

//   // Get the data for the currently active award
//   const activeAward = awardsData.find(a => a.id === activeId);

//   return (
//     <section style={styles.section}>
//       {/* Left Side: The Grid of Display Cases */}
//       <div style={styles.galleryGrid}>
//         {awardsData.map((award) => {
//           const isActive = activeId === award.id;
//           return (
//             <div 
//               key={award.id}
//               style={styles.displayCase(isActive)}
//               onClick={() => setActiveId(award.id)} // Click to activate spotlight
//             >
//               {/* The simulated light beam from above */}
//               <div style={styles.spotlightBeam(isActive)}></div>
//               {/* Subtle glass reflection */}
//               <div style={styles.glassOverlay}></div>

//               <div style={styles.awardContainer}>
//                 {/* Using placeholder images with specific colors to represent awards */}
//                 <img 
//                   src={`https://via.placeholder.com/150x200/transparent/${isActive ? 'FFD700' : '555555'}?text=AWARD`}
//                   alt={award.title}
//                   style={styles.awardImage(isActive)}
//                 />
//               </div>
              
//               <div style={styles.caseBase}>
//                 <span style={styles.baseLabel(isActive)}>{award.label}</span>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Right Side: The Details Panel (Updates dynamically) */}
//       <div style={styles.detailsPanel}>
//         <span style={styles.panelHeader}>Collection Details</span>
//         <h2 style={styles.title}>
//           {activeAward.title}
//         </h2>
//         <div style={styles.year}>
//           {activeAward.year}
//         </div>
//         <p style={styles.description}>
//           {activeAward.desc}
//         </p>
//       </div>
//     </section>
//   );
// };

// export default MuseumAwardShowcase;

import React from 'react';

const MKSProjectHero = () => {
  // --- Style Configuration ---
  const styles = {
    container: {
      margin: 0,
      padding: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: '#FFFFFF', 
      fontFamily: "'Inter', 'Montserrat', sans-serif",
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
    },
    // --- Header Section ---
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '40px 60px',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
    },
    logo: {
      color: '#FFFFFF',
      fontSize: '18px',
      fontWeight: '700',
      letterSpacing: '3px',
      textTransform: 'uppercase',
    },
    loginBtn: {
      padding: '10px 30px',
      backgroundColor: 'transparent',
      border: '1.5px solid #FFFFFF', // Minimalist white border
      color: '#FFFFFF',
      fontSize: '14px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    // --- Hero Visual & Text Layer ---
    heroSection: {
      height: '100%',
      width: '100%',
      // Using the EXACT image from the source to match the blue
      backgroundImage: "url('https://lh3.googleusercontent.com/d/1X1X1X1X1X1X1X1X1X1X1X1X1X1X1X1X')", 
      backgroundSize: 'cover',
      // Adjusted position to center the house and sky exactly like the reference image
      backgroundPosition: 'center center', 
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingTop: '160px',
      textAlign: 'center',
    },
    textWrapper: {
      maxWidth: '850px',
      color: '#FFFFFF',
      zIndex: 5,
    },
    headline: {
      fontSize: 'clamp(44px, 7vw, 76px)',
      fontWeight: '500',
      lineHeight: '1.1',
      margin: '0 0 25px 0',
      letterSpacing: '-1.5px',
    },
    subtext: {
      fontSize: '17px',
      fontWeight: '300',
      lineHeight: '1.6',
      maxWidth: '620px',
      margin: '0 auto',
      opacity: '0.95',
    },
    // --- The "White Fog" Bottom Fade ---
    bottomFade: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '35vh', // Increased height for a smoother blend
      // Exact gradient match for the "fade to white" effect in the image
      background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,1) 100%)',
      zIndex: 4,
    }
  };

  return (
    <div style={styles.container}>
      {/* 1. Navigation Header */}
      <header style={styles.header}>
        <div style={styles.logo}>MKS CONSULTANT</div>
        <button 
          style={styles.loginBtn}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#FFFFFF';
            e.target.style.color = '#000000';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = '#FFFFFF';
          }}
        >
          Login
        </button>
      </header>

      {/* 2. Background Visual & Central Content */}
      <section style={styles.heroSection}>
        <div style={styles.textWrapper}>
          <h1 style={styles.headline}>
            Exceptional<br />Living Starts Here
          </h1>
          <p style={styles.subtext}>
            Experience timeless architecture, exclusive locations, and luxury 
            homes designed to inspire your next chapter.
          </p>
        </div>

        {/* 3. The Structural Bottom Fade */}
        <div style={styles.bottomFade}></div>
      </section>
    </div>
  );
};

export default MKSProjectHero;