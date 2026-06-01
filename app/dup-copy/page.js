import React from 'react';

const TimberHouse = () => {
  // --- Style Configuration ---
  const colors = {
    primary: '#1A1A1A',
    secondary: '#8D8D8D',
    accent: '#FFFFFF',
    bgLight: '#F9F9F9',
    border: '#E5E5E5'
  };

  const styles = {
    container: {
      fontFamily: "'Inter', 'Montserrat', sans-serif",
      color: colors.primary,
      backgroundColor: '#fff',
      lineHeight: '1.6',
    },
    // --- Hero Section ---
    hero: {
      position: 'relative',
      height: '100vh',
      width: '100%',
      backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
    },
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '30px 60px',
      color: '#fff',
      zIndex: 10,
    },
    navLinks: {
      display: 'flex',
      gap: '40px',
      fontSize: '13px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    heroOverlayText: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '20vw',
      fontWeight: '700',
      color: 'rgba(255,255,255,0.2)',
      width: '100%',
      textAlign: 'center',
      pointerEvents: 'none',
      letterSpacing: '-5px',
    },
    // --- Founder Section ---
    section: {
      padding: '100px 10%',
      display: 'flex',
      alignItems: 'center',
      gap: '80px',
    },
    founderImg: {
      width: '450px',
      height: '550px',
      objectFit: 'cover',
      borderRadius: '4px',
    },
    quote: {
      fontSize: '32px',
      fontWeight: '500',
      marginBottom: '30px',
      lineHeight: '1.4',
    },
    // --- Technologies Section ---
    techBanner: {
      height: '400px',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80')`,
      backgroundSize: 'cover',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: '#fff',
      fontSize: '48px',
      letterSpacing: '5px',
      fontWeight: '300',
    },
    techGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      padding: '80px 10%',
      gap: '30px',
      textAlign: 'center',
    },
    techItem: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '15px',
    },
    // --- House Plan Section ---
    planSection: {
      backgroundColor: colors.bgLight,
      padding: '100px 10%',
      textAlign: 'center',
    },
    planFlex: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginTop: '60px',
      textAlign: 'left',
    },
    planSpecs: {
      flex: 1,
    },
    specRow: {
      display: 'flex',
      justifyContent: 'space-between',
      borderBottom: `1px solid ${colors.border}`,
      padding: '12px 0',
      fontSize: '14px',
    },
    planImage: {
      flex: 1,
      maxWidth: '600px',
      marginLeft: '50px',
    },
    // --- Case Studio ---
    caseStudio: {
      padding: '100px 10%',
      textAlign: 'center',
    },
    filterBar: {
      display: 'flex',
      justifyContent: 'center',
      gap: '20px',
      margin: '40px 0',
    },
    activeFilter: {
      padding: '10px 30px',
      backgroundColor: colors.primary,
      color: '#fff',
      borderRadius: '25px',
      fontSize: '14px',
      border: 'none',
      cursor: 'pointer',
    },
    galleryGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
    },
    galleryImg: {
      width: '100%',
      height: '300px',
      objectFit: 'cover',
    },
    // --- Contact Section ---
    contactSection: {
      position: 'relative',
      padding: '100px 10%',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80')`,
      backgroundSize: 'cover',
      color: '#fff',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    formCard: {
      backgroundColor: '#fff',
      padding: '40px',
      borderRadius: '8px',
      width: '400px',
      color: colors.primary,
    },
    input: {
      width: '100%',
      padding: '15px',
      margin: '10px 0',
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
    },
    submitBtn: {
      width: '100%',
      padding: '15px',
      backgroundColor: colors.primary,
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      marginTop: '20px',
      cursor: 'pointer',
      fontWeight: '600',
    }
  };

  return (
    <div style={styles.container}>
      {/* 1. Hero */}
      <div style={styles.hero}>
        <nav style={styles.nav}>
          <div style={{ fontWeight: 'bold', fontSize: '20px' }}>TIMBER HOUSE</div>
          <div style={styles.navLinks}>
            <span>Home</span>
            <span>About</span>
            <span>Technologies</span>
            <span>Case Studio</span>
            <span>Contact</span>
          </div>
          <div style={styles.navLinks}>
            <span>FB</span>
            <span>IN</span>
          </div>
        </nav>
        <div style={styles.heroOverlayText}>MKS CONSULTANT</div>
      </div>

      {/* 2. Founder Section */}
      <section style={styles.section}>
        <img 
          src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" 
          alt="Founder" 
          style={styles.founderImg} 
        />
        <div style={{ flex: 1 }}>
          <p style={styles.quote}>«We build modern and high-quality houses in Ukraine.»</p>
          <p style={{ fontWeight: '600' }}>Alexander Gubkin</p>
          <p style={{ color: colors.secondary, fontSize: '14px' }}>Founder of Timber House</p>
          <div style={{ marginTop: '40px', borderBottom: '1px solid black', display: 'inline-block', cursor: 'pointer' }}>
            READ MORE →
          </div>
        </div>
      </section>

      {/* 3. Technologies */}
      <div style={styles.techBanner}>TECHNOLOGIES</div>
      <div style={styles.techGrid}>
        {[
          { title: "WALLS", desc: "Energy efficient and eco-friendly wood walls." },
          { title: "FOUNDATION", desc: "Monolithic reinforced concrete foundations." },
          { title: "ROOF", desc: "Durable metal tile or ceramic roofing." },
          { title: "WINDOWS", desc: "Panoramic energy-saving window systems." }
        ].map((item, i) => (
          <div key={i} style={styles.techItem}>
             <div style={{fontSize: '24px'}}>▣</div>
             <h4 style={{fontSize: '14px', letterSpacing: '2px'}}>{item.title}</h4>
             <p style={{fontSize: '13px', color: colors.secondary}}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* 4. House Plan */}
      <section style={styles.planSection}>
        <h2 style={{ fontSize: '36px', letterSpacing: '3px' }}>HOUSE PLAN</h2>
        <div style={styles.planFlex}>
          <div style={styles.planSpecs}>
            <h3 style={{ marginBottom: '30px' }}>THE AREA IS 141M²</h3>
            <div style={styles.specRow}><span>VESTIBULE</span><span>7.4 M²</span></div>
            <div style={styles.specRow}><span>FURNACE</span><span>4.0 M²</span></div>
            <div style={styles.specRow}><span>STUDIO-KITCHEN</span><span>58.3 M²</span></div>
            <div style={styles.specRow}><span>BEDROOM</span><span>16.0 M²</span></div>
            <div style={styles.specRow}><span>SHOWER ROOM</span><span>5.5 M²</span></div>
            <div style={styles.specRow}><span>MASTER BEDROOM</span><span>19.0 M²</span></div>
            <div style={styles.specRow}><span>WARDROBE</span><span>3.4 M²</span></div>
            <div style={styles.specRow}><span>BATHROOM</span><span>7.0 M²</span></div>
          </div>
          <img 
            src="https://i.pinimg.com/originals/9d/53/78/9d5378275662f928e8152140a7a0b80b.png" 
            alt="Floor Plan" 
            style={styles.planImage} 
          />
        </div>
      </section>

      {/* 5. Case Studio */}
      <section style={styles.caseStudio}>
        <h2 style={{ letterSpacing: '4px' }}>CASE STUDIO</h2>
        <div style={styles.filterBar}>
          <button style={styles.activeFilter}>ALL PROJECTS</button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: colors.secondary }}>NEW</button>
        </div>
        <div style={styles.galleryGrid}>
          {[1,2,3,4,5,6].map(i => (
            <img 
              key={i} 
              src={`https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80&sig=${i}`} 
              style={styles.galleryImg} 
              alt="House project"
            />
          ))}
        </div>
      </section>

      {/* 6. Contact */}
      <section style={styles.contactSection}>
        <div>
          <h2 style={{ fontSize: '42px', maxWidth: '400px' }}>DO YOU HAVE ANY QUESTIONS?</h2>
          <p style={{ fontSize: '24px', marginTop: '20px' }}>+38 (050) 777-44-50</p>
        </div>
        <div style={styles.formCard}>
          <h4 style={{ marginBottom: '20px' }}>Leave your details and manager will call you back</h4>
          <input style={styles.input} placeholder="Your name" />
          <input style={styles.input} placeholder="+38 (0__) ___-__-__" />
          <button style={styles.submitBtn}>SEND</button>
          <p style={{ fontSize: '10px', marginTop: '10px', textAlign: 'center', color: colors.secondary }}>
            By clicking the button, you agree to the privacy policy
          </p>
        </div>
      </section>

      {/* 7. Footer */}
      <footer style={{ backgroundColor: colors.primary, color: '#fff', padding: '40px 10%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
          <div>© 2025 TIMBER HOUSE. ALL RIGHTS RESERVED.</div>
          <div style={{ display: 'flex', gap: '30px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TimberHouse;



// 'use client'; // Required for Framer Motion and Hooks in Next.js

// import React from 'react';
// import { motion } from 'framer-motion'; // ADDED THIS IMPORT TO FIX THE ERROR
// import ParticleSphere from './components/ParticleSphere';

// const TimberHouse = () => {
//   // --- Style Configuration ---
//   const colors = {
//     primary: '#1A1A1A',
//     secondary: '#8D8D8D',
//     accent: '#FFFFFF',
//     bgLight: '#F9F9F9',
//     border: '#E5E5E5'
//   };

//   const styles = {
//     container: {
//       fontFamily: "'Inter', 'Montserrat', sans-serif",
//       color: colors.primary,
//       backgroundColor: '#fff',
//       lineHeight: '1.6',
//     },
//     // --- Hero Section ---
//     hero: {
//       position: 'relative',
//       height: '100vh',
//       width: '100%',
//       backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')`,
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       display: 'flex',
//       flexDirection: 'column',
//     },
//     nav: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       padding: '30px 60px',
//       color: '#fff',
//       zIndex: 10,
//     },
//     navLinks: {
//       display: 'flex',
//       gap: '40px',
//       fontSize: '13px',
//       textTransform: 'uppercase',
//       letterSpacing: '1px',
//     },
//     heroOverlayText: {
//       position: 'absolute',
//       top: '50%',
//       left: '50%',
//       transform: 'translate(-50%, -50%)',
//       fontSize: '20vw',
//       fontWeight: '700',
//       color: 'rgba(255,255,255,0.2)',
//       width: '100%',
//       textAlign: 'center',
//       pointerEvents: 'none',
//       letterSpacing: '-5px',
//     },
//     // --- Founder Section ---
//     section: {
//       padding: '100px 10%',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '80px',
//     },
//     founderImg: {
//       width: '450px',
//       height: '550px',
//       objectFit: 'cover',
//       borderRadius: '4px',
//     },
//     quote: {
//       fontSize: '32px',
//       fontWeight: '500',
//       marginBottom: '30px',
//       lineHeight: '1.4',
//     },
//     // --- Technologies Section ---
//     techBanner: {
//       height: '400px',
//       backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80')`,
//       backgroundSize: 'cover',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       color: '#fff',
//       fontSize: '48px',
//       letterSpacing: '5px',
//       fontWeight: '300',
//     },
//     techGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(4, 1fr)',
//       padding: '80px 10%',
//       gap: '30px',
//       textAlign: 'center',
//     },
//     techItem: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       gap: '15px',
//     },
//     // --- House Plan Section ---
//     planSection: {
//       backgroundColor: colors.bgLight,
//       padding: '100px 10%',
//       textAlign: 'center',
//     },
//     planFlex: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'flex-start',
//       marginTop: '60px',
//       textAlign: 'left',
//     },
//     planSpecs: {
//       flex: 1,
//     },
//     specRow: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       borderBottom: `1px solid ${colors.border}`,
//       padding: '12px 0',
//       fontSize: '14px',
//     },
//     planImage: {
//       flex: 1,
//       maxWidth: '600px',
//       marginLeft: '50px',
//     },
//     // --- Case Studio ---
//     caseStudio: {
//       padding: '100px 10%',
//       textAlign: 'center',
//     },
//     filterBar: {
//       display: 'flex',
//       justifyContent: 'center',
//       gap: '20px',
//       margin: '40px 0',
//     },
//     activeFilter: {
//       padding: '10px 30px',
//       backgroundColor: colors.primary,
//       color: '#fff',
//       borderRadius: '25px',
//       fontSize: '14px',
//       border: 'none',
//       cursor: 'pointer',
//     },
//     galleryGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(3, 1fr)',
//       gap: '20px',
//     },
//     galleryImg: {
//       width: '100%',
//       height: '300px',
//       objectFit: 'cover',
//     },
//     // --- Contact Section ---
//     contactSection: {
//       position: 'relative',
//       padding: '100px 10%',
//       backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80')`,
//       backgroundSize: 'cover',
//       color: '#fff',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//     },
//     formCard: {
//       backgroundColor: '#fff',
//       padding: '40px',
//       borderRadius: '8px',
//       width: '400px',
//       color: colors.primary,
//     },
//     input: {
//       width: '100%',
//       padding: '15px',
//       margin: '10px 0',
//       border: `1px solid ${colors.border}`,
//       borderRadius: '4px',
//     },
//     submitBtn: {
//       width: '100%',
//       padding: '15px',
//       backgroundColor: colors.primary,
//       color: '#fff',
//       border: 'none',
//       borderRadius: '4px',
//       marginTop: '20px',
//       cursor: 'pointer',
//       fontWeight: '600',
//     }
//   };

//   return (
//     <div style={styles.container}>
//       {/* 1. Hero */}
//       <div style={styles.hero}>
//         <nav style={styles.nav}>
//           <div style={{ fontWeight: 'bold', fontSize: '20px' }}>TIMBER HOUSE</div>
//           <div style={styles.navLinks}>
//             <span>Home</span>
//             <span>About</span>
//             <span>Technologies</span>
//             <span>Case Studio</span>
//             <span>Contact</span>
//           </div>
//           <div style={styles.navLinks}>
//             <span>FB</span>
//             <span>IN</span>
//           </div>
//         </nav>
//         <div style={styles.heroOverlayText}>MKS CONSULTANT</div>
//       </div>

//       <div className="scroll-content">
//         <motion.section 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="hero-section"
//           style={{ padding: '0 10%', marginTop: '-100px', zIndex: 20, position: 'relative' }}
//         >
//           <div className="hero-inner" style={{ backgroundColor: 'rgba(0,0,0,0.8)', padding: '60px', borderRadius: '12px', color: '#fff' }}>
//             <span className="chip" style={{ background: '#8D8D8D', padding: '5px 12px', borderRadius: '4px', fontSize: '10px' }}>PREMIUM ACCESS</span>
//             <h1 style={{ fontSize: '48px', margin: '20px 0' }}>Cyberpulse <br/>Radiance</h1>
//             <p style={{ color: '#ccc' }}>Master track: 48kHz Lossless • 24-bit Mastering</p>
            
//             <div className="visualizer" style={{ height: '400px', marginBottom: '20px', overflow: 'hidden', borderRadius: '12px', background: '#000' }}>
//               <ParticleSphere />
//             </div>

//             <div className="hero-btns" style={{ display: 'flex', gap: '20px' }}>
//               <button style={{ padding: '15px 40px', background: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>PLAY NOW</button>
//               <button style={{ padding: '15px 40px', background: 'transparent', border: '1px solid #fff', color: '#fff', cursor: 'pointer' }}>DETAILS</button>
//             </div>
//           </div>
//         </motion.section>
//       </div>

//       {/* 2. Founder Section */}
//       <section style={styles.section}>
//         <img 
//           src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" 
//           alt="Founder" 
//           style={styles.founderImg} 
//         />
//         <div style={{ flex: 1 }}>
//           <p style={styles.quote}>«We build modern and high-quality houses in Ukraine.»</p>
//           <p style={{ fontWeight: '600' }}>Alexander Gubkin</p>
//           <p style={{ color: colors.secondary, fontSize: '14px' }}>Founder of Timber House</p>
//           <div style={{ marginTop: '40px', borderBottom: '1px solid black', display: 'inline-block', cursor: 'pointer' }}>
//             READ MORE →
//           </div>
//         </div>
//       </section>

//       {/* 3. Technologies */}
//       <div style={styles.techBanner}>TECHNOLOGIES</div>
//       <div style={styles.techGrid}>
//         {[
//           { title: "WALLS", desc: "Energy efficient and eco-friendly wood walls." },
//           { title: "FOUNDATION", desc: "Monolithic reinforced concrete foundations." },
//           { title: "ROOF", desc: "Durable metal tile or ceramic roofing." },
//           { title: "WINDOWS", desc: "Panoramic energy-saving window systems." }
//         ].map((item, i) => (
//           <div key={i} style={styles.techItem}>
//              <div style={{fontSize: '24px'}}>▣</div>
//              <h4 style={{fontSize: '14px', letterSpacing: '2px'}}>{item.title}</h4>
//              <p style={{fontSize: '13px', color: colors.secondary}}>{item.desc}</p>
//           </div>
//         ))}
//       </div>

//       {/* 4. House Plan */}
//       <section style={styles.planSection}>
//         <h2 style={{ fontSize: '36px', letterSpacing: '3px' }}>HOUSE PLAN</h2>
//         <div style={styles.planFlex}>
//           <div style={styles.planSpecs}>
//             <h3 style={{ marginBottom: '30px' }}>THE AREA IS 141M²</h3>
//             <div style={styles.specRow}><span>VESTIBULE</span><span>7.4 M²</span></div>
//             <div style={styles.specRow}><span>FURNACE</span><span>4.0 M²</span></div>
//             <div style={styles.specRow}><span>STUDIO-KITCHEN</span><span>58.3 M²</span></div>
//             <div style={styles.specRow}><span>BEDROOM</span><span>16.0 M²</span></div>
//             <div style={styles.specRow}><span>SHOWER ROOM</span><span>5.5 M²</span></div>
//             <div style={styles.specRow}><span>MASTER BEDROOM</span><span>19.0 M²</span></div>
//             <div style={styles.specRow}><span>WARDROBE</span><span>3.4 M²</span></div>
//             <div style={styles.specRow}><span>BATHROOM</span><span>7.0 M²</span></div>
//           </div>
//           <img 
//             src="https://i.pinimg.com/originals/9d/53/78/9d5378275662f928e8152140a7a0b80b.png" 
//             alt="Floor Plan" 
//             style={styles.planImage} 
//           />
//         </div>
//       </section>

//       {/* 5. Case Studio */}
//       <section style={styles.caseStudio}>
//         <h2 style={{ letterSpacing: '4px' }}>CASE STUDIO</h2>
//         <div style={styles.filterBar}>
//           <button style={styles.activeFilter}>ALL PROJECTS</button>
//           <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: colors.secondary }}>NEW</button>
//         </div>
//         <div style={styles.galleryGrid}>
//           {[1,2,3,4,5,6].map(i => (
//             <img 
//               key={i} 
//               src={`https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80&sig=${i}`} 
//               style={styles.galleryImg} 
//               alt="House project"
//             />
//           ))}
//         </div>
//       </section>

//       {/* 6. Contact */}
//       <section style={styles.contactSection}>
//         <div>
//           <h2 style={{ fontSize: '42px', maxWidth: '400px' }}>DO YOU HAVE ANY QUESTIONS?</h2>
//           <p style={{ fontSize: '24px', marginTop: '20px' }}>+38 (050) 777-44-50</p>
//         </div>
//         <div style={styles.formCard}>
//           <h4 style={{ marginBottom: '20px' }}>Leave your details and manager will call you back</h4>
//           <input style={styles.input} placeholder="Your name" />
//           <input style={styles.input} placeholder="+38 (0__) ___-__-__" />
//           <button style={styles.submitBtn}>SEND</button>
//           <p style={{ fontSize: '10px', marginTop: '10px', textAlign: 'center', color: colors.secondary }}>
//             By clicking the button, you agree to the privacy policy
//           </p>
//         </div>
//       </section>

//       {/* 7. Footer */}
//       <footer style={{ backgroundColor: colors.primary, color: '#fff', padding: '40px 10%' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
//           <div>© 2026 TIMBER HOUSE. ALL RIGHTS RESERVED.</div>
//           <div style={{ display: 'flex', gap: '30px' }}>
//             <span>Privacy Policy</span>
//             <span>Terms of Service</span>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default TimberHouse;