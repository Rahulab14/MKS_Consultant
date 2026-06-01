"use client";

import React from 'react';
import { ArrowUpRight, Instagram, Facebook, Twitter } from 'lucide-react';

const MKSFooter = () => {
  const theme = {
    bg: '#FFFFFF',
    text: '#000000',
    accent: '#C5A386', // Architectural Gold
    fadedText: '#EBEBEB',
    muted: '#999999',
    fontMain: "'Plus Jakarta Sans', sans-serif",
  };

  const styles = {
    container: {
      backgroundColor: theme.bg,
      color: theme.text,
      fontFamily: theme.fontMain,
      padding: '100px 8% 40px 8%',
      position: 'relative',
      overflow: 'hidden',
    },
    // --- LARGE BACKGROUND WATERMARK ---
    backgroundMKS: {
      fontSize: '25vw',
      fontWeight: '900',
      textAlign: 'center',
      position: 'absolute',
      top: '-5vw',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 0,
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
      lineHeight: '1',
      // Gradient: Fades from light grey to the white background
      backgroundImage: `linear-gradient(to bottom, ${theme.fadedText} 20%, ${theme.bg} 85%)`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    // --- MAIN FOOTER GRID ---
    grid: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
      gap: '40px',
      position: 'relative',
      zIndex: 1,
      marginTop: '18vw', // Spacing below the solid part of the watermark
    },
    newsletter: {
      display: 'flex',
      flexDirection: 'column',
      gap: '30px',
    },
    heading: {
      fontSize: '26px',
      fontWeight: '800',
      lineHeight: '1.2',
      maxWidth: '350px',
      textTransform: 'uppercase',
    },
    inputBox: {
      position: 'relative',
      maxWidth: '300px',
      borderBottom: '2px solid #000',
      display: 'flex',
      alignItems: 'center',
      paddingBottom: '10px',
    },
    input: {
      border: 'none',
      outline: 'none',
      width: '100%',
      fontSize: '16px',
      fontWeight: '600',
      backgroundColor: 'transparent',
    },
    socialCol: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px',
    },
    iconCircle: {
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      border: '1px solid #000',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      cursor: 'pointer',
      transition: '0.3s ease',
    },
    navLinks: {
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    link: {
      fontSize: '18px',
      fontWeight: '700',
      textDecoration: 'none',
      color: theme.text,
      transition: 'color 0.2s',
    },
    contactCol: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    contactInfo: {
      fontSize: '16px',
      fontWeight: '700',
      letterSpacing: '0.5px',
    },
    // --- BOTTOM BAR ---
    bottomBar: {
      marginTop: '80px',
      paddingTop: '30px',
      borderTop: '1px solid #F0F0F0',
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '12px',
      fontWeight: '600',
      color: theme.muted,
      textTransform: 'uppercase',
      letterSpacing: '1px',
    }
  };

  return (
    <div style={styles.container}>
      {/* Background Gradient Brand Text */}
      <div style={styles.backgroundMKS}>MKS</div>

      <div style={styles.grid}>
        {/* Newsletter Section */}
        <div style={styles.newsletter}>
          <h2 style={styles.heading}>Be Among the First to Explore Our Future.</h2>
          <div style={styles.inputBox}>
            <input style={styles.input} type="email" placeholder="YOUR EMAIL" />
            <ArrowUpRight size={24} style={{ cursor: 'pointer' }} />
          </div>
        </div>

        {/* Social Icons Col */}
        <div style={styles.socialCol}>
          <div style={styles.iconCircle} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#000'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
            <Facebook size={18} />
          </div>
          <div style={styles.iconCircle}>
            <Instagram size={18} />
          </div>
          <div style={styles.iconCircle}>
            <Twitter size={18} />
          </div>
        </div>

        {/* Navigation Col */}
        <div>
          <ul style={styles.navLinks}>
            <li><a href="#" style={styles.link}>HOME</a></li>
            <li><a href="#" style={styles.link}>ABOUT US</a></li>
            <li><a href="#" style={styles.link}>SERVICES</a></li>
            <li><a href="#" style={styles.link}>PORTFOLIO</a></li>
            <li><a href="#" style={styles.link}>CONTACTS</a></li>
          </ul>
        </div>

        {/* Contact Col */}
        <div style={styles.contactCol}>
          <p style={styles.contactInfo}>+380 96 421 93 58</p>
          <p style={styles.contactInfo}>MKS.CONSULTANT@GMAIL.COM</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        <div>© 2025 MKS CONSULTANT. ALL RIGHTS RESERVED.</div>
        <div style={{ display: 'flex', gap: '40px' }}>
          <span>PRIVACY POLICY</span>
          <span>TERMS OF USE</span>
        </div>
      </div>
    </div>
  );
};

export default MKSFooter;