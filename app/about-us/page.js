"use client";

import React from "react";
import { Building2, Users, Trophy, Target, ArrowRight } from "lucide-react";

const AboutPage = () => {
  const theme = {
    primaryBg: "#ffffff",
    textDark: "#1a1a1a",
    accentGold: "#C5A386",
    cardBg: "#f5f5f5",
    borderColor: "#e0e0e0",
    fontFamily: "'Manrope', sans-serif",
  };

  const styles = {
    container: {
      backgroundColor: theme.primaryBg,
      color: theme.textDark,
      fontFamily: theme.fontFamily,
      overflowX: "hidden",
    },
    // --- Hero Section: Architectural Fog Transition ---
    hero: {
      height: "85vh",
      width: "100%",
      position: "relative",
      backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')",
      backgroundSize: "cover",
      backgroundPosition: "center 30%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    },
    heroFog: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "40vh",
      background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 95%)",
      zIndex: 2,
    },
    heroTitle: {
      fontSize: "clamp(3.5rem, 10vw, 8rem)",
      fontWeight: "800",
      letterSpacing: "-0.04em",
      margin: 0,
      zIndex: 3,
      lineHeight: "0.9",
      textTransform: "uppercase",
    },
    // --- Founder Section: Structural Precision ---
    founderSection: {
      padding: "120px 8%",
      display: "grid",
      gridTemplateColumns: "1.5fr 1fr",
      gap: "80px",
      alignItems: "center",
    },
    founderImage: {
      width: "100%",
      height: "650px",
      objectFit: "cover",
      borderRadius: "20px",
      boxShadow: `30px 30px 0px ${theme.cardBg}`,
    },
    founderQuote: {
      fontSize: "2.2rem",
      fontWeight: "500",
      lineHeight: "1.2",
      marginBottom: "30px",
      borderLeft: `4px solid ${theme.accentGold}`,
      paddingLeft: "30px",
    },
    // --- Stats: High-Contrast Grid ---
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      backgroundColor: theme.textDark,
      padding: "80px 8%",
    },
    statItem: {
      textAlign: "center",
      color: theme.primaryBg,
      padding: "40px",
      borderRight: "1px solid rgba(255,255,255,0.1)",
    },
    statNumber: {
      fontSize: "3.5rem",
      fontWeight: "700",
      color: theme.accentGold,
      display: "block",
    },
    // --- Footer Watermark: Axioma Inspired ---
    watermarkBox: {
      padding: "160px 8% 80px",
      position: "relative",
      textAlign: "center",
      overflow: "hidden",
    },
    mksWatermark: {
      fontSize: "25vw",
      fontWeight: "800",
      position: "absolute",
      top: "-5vw",
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 0,
      background: "linear-gradient(to bottom, #f0f0f0 20%, #ffffff 90%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      pointerEvents: "none",
      opacity: 0.8,
    }
  };

  return (
    <div style={styles.container}>
      {/* 1. Hero: Aureo Aesthetic */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>About <br/> MKS</h1>
        <div style={styles.heroFog}></div>
      </section>

      {/* 2. Mission Statement */}
      <section style={{ padding: "0 8% 100px", textAlign: "center" }}>
        <p style={{ fontSize: "1.2rem", maxWidth: "800px", margin: "0 auto", lineHeight: "1.8", color: "#666" }}>
          MKS Consultant is a premier architectural and civil engineering firm dedicated to 
          <strong> Turning Ideas into Landmarks</strong>. Founded in 2012 by Srinivasan M K, 
          we bridge the gap between traditional Vastu harmony and modern structural innovation.
        </p>
      </section>

      {/* 3. Founder Spotlight: Amber House Inspired */}
      <section style={styles.founderSection}>
        <div>
          <span style={{ color: theme.accentGold, fontWeight: "700", letterSpacing: "4px", textTransform: "uppercase", fontSize: "0.8rem" }}>
            Founder's Vision
          </span>
          <h2 style={styles.founderQuote}>
            "We build landmarks that stand the test of engineering precision and time."
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: "1.8", color: "#444", marginBottom: "40px" }}>
            Srinivasan M K established MKS Consultant with a core philosophy of structural integrity 
            and transparent client guidance. Over the past decade, the firm has delivered over 
            560+ successful milestones across residential and commercial sectors.
          </p>
          <button style={{ 
            padding: "15px 40px", 
            backgroundColor: theme.textDark, 
            color: theme.primaryBg, 
            border: "none", 
            borderRadius: "999px", 
            fontWeight: "700", 
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            Explore Our History <ArrowRight size={18} />
          </button>
        </div>
        <div>
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" 
            alt="Founder Srinivasan M K" 
            style={styles.founderImage}
          />
        </div>
      </section>

      {/* 4. Structural Stats: Housen Inspired */}
      <section style={styles.statsGrid}>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>560+</span>
          <span style={{ fontSize: "0.8rem", textTransform: "uppercase", opacity: 0.6 }}>Projects Delivered</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>12+</span>
          <span style={{ fontSize: "0.8rem", textTransform: "uppercase", opacity: 0.6 }}>Years Experience</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>300+</span>
          <span style={{ fontSize: "0.8rem", textTransform: "uppercase", opacity: 0.6 }}>Students Trained</span>
        </div>
        <div style={{ ...styles.statItem, borderRight: "none" }}>
          <span style={styles.statNumber}>60+</span>
          <span style={{ fontSize: "0.8rem", textTransform: "uppercase", opacity: 0.6 }}>Active Sites</span>
        </div>
      </section>

      {/* 5. MKS Watermark Footer: Axioma Inspired */}
      <section style={styles.watermarkBox}>
        <div style={styles.mksWatermark}>MKS</div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <Building2 size={48} color={theme.accentGold} style={{ marginBottom: "20px" }} />
          <h3 style={{ fontSize: "1.5rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "5px" }}>
            MKS Consultant
          </h3>
          <p style={{ opacity: 0.5, fontSize: "0.9rem", marginTop: "10px" }}>
            Turning Ideas into Landmarks. Professional Civil Engineering & Architectural Services.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;