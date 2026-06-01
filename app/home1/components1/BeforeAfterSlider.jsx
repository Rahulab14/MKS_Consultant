"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";

const BeforeAfterSlider = ({ beforeSrc, afterSrc }) => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(0); // Start at 0 for animation effect
  const [isResizing, setIsResizing] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Initial "Sweep" Animation on Load
  useEffect(() => {
    // Smoothly animate to 50% after mount
    const timer = setTimeout(() => setPosition(50), 200);
    return () => clearTimeout(timer);
  }, []);

  // 2. Logic to calculate position
  const updatePosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    
    // Calculate percentage
    let newPos = (x / rect.width) * 100;
    
    // Clamp between 0 and 100
    if (newPos < 0) newPos = 0;
    if (newPos > 100) newPos = 100;
    
    setPosition(newPos);
  }, []);

  // 3. Event Handlers
  const handleMouseDown = (e) => {
    e.preventDefault(); // Prevent text selection
    setIsResizing(true);
  };
  
  const handleTouchStart = (e) => {
    setIsResizing(true);
  };

  // Global listeners for smooth dragging outside the container
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      updatePosition(e.clientX);
    };

    const handleTouchMove = (e) => {
      if (!isResizing) return;
      updatePosition(e.touches[0].clientX);
    };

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

  // Handle Image Loading
  const handleImageLoad = () => setIsLoaded(true);

  // --- STYLES (Inline for portability) ---
  const styles = {
    wrapper: {
      position: "relative",
      width: "100%",
      maxWidth: "900px",
      margin: "0 auto",
      userSelect: "none",
      WebkitUserSelect: "none",
    },
    container: {
      position: "relative",
      width: "100%",
      overflow: "hidden",
      borderRadius: "16px",
      // Soft modern shadow
      boxShadow: "0 20px 40px -10px rgba(0,0,0,0.15)",
      // Background skeleton color
      backgroundColor: "#f0f0f0",
      cursor: "ew-resize",
      // Critical for mobile: prevents page scroll while dragging
      touchAction: "none", 
    },
    image: {
      display: "block",
      width: "100%",
      height: "auto",
      objectFit: "cover",
      pointerEvents: "none", // Prevent dragging the image itself
    },
    label: {
      position: "absolute",
      top: "20px",
      padding: "6px 14px",
      background: "rgba(0, 0, 0, 0.4)",
      backdropFilter: "blur(8px)", // Glassmorphism
      WebkitBackdropFilter: "blur(8px)",
      color: "white",
      fontSize: "12px",
      fontWeight: "600",
      letterSpacing: "1px",
      textTransform: "uppercase",
      borderRadius: "30px",
      pointerEvents: "none",
      transition: "opacity 0.3s ease",
      zIndex: 10,
    },
    handleBar: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: `${position}%`,
      width: "2px",
      backgroundColor: "white",
      transform: "translateX(-50%)",
      zIndex: 20,
      // Add a transition only when NOT resizing (for the intro animation)
      transition: isResizing ? "none" : "left 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      boxShadow: "0 0 15px rgba(0,0,0,0.5)",
    },
    handleButton: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: `translate(-50%, -50%) scale(${isResizing ? 1.1 : 1})`,
      width: "48px",
      height: "48px",
      backgroundColor: "white",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 15px rgba(0,0,0,0.25)",
      transition: "transform 0.1s ease",
      cursor: "ew-resize",
    },
    touchArea: {
        position: 'absolute',
        top: 0, 
        bottom: 0, 
        left: '-24px', 
        right: '-24px',
        zIndex: 30
    }
  };

  return (
    <div style={styles.wrapper}>
      <div 
        ref={containerRef} 
        style={styles.container}
      >
        {/* --- BEFORE IMAGE --- */}
        <img
          src={beforeSrc}
          alt="Before"
          onLoad={handleImageLoad}
          style={{...styles.image, opacity: isLoaded ? 1 : 0, transition: 'opacity 0.3s'}}
        />
        
        {/* Label: Before */}
        <span style={{ ...styles.label, left: "20px", opacity: position < 10 ? 0 : 1 }}>
          Before
        </span>

        {/* --- AFTER IMAGE (Clipped) --- */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            overflow: "hidden",
            // The magic clipping logic
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            // Transition only for the intro animation
            transition: isResizing ? "none" : "clip-path 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <img
            src={afterSrc}
            alt="After"
            style={styles.image}
          />
        </div>

        {/* Label: After */}
        <span style={{ ...styles.label, right: "20px", opacity: position > 90 ? 0 : 1 }}>
          After
        </span>

        {/* --- HANDLE CONTROLS --- */}
        <div style={styles.handleBar}>
          
          {/* Invisible wide touch area for easier mobile grabbing */}
          <div 
            style={styles.touchArea}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          ></div>

          {/* Visible Center Button */}
          <div style={styles.handleButton}>
            {/* SVG Icon for Arrows */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
              <path d="M21 18l-6-6 6-6" style={{ transform: 'rotate(180deg)', transformOrigin: 'center' }} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;