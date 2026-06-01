"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { 
  Hammer, PaintBucket, HardHat, Zap, 
  ArrowRight, Phone, Upload, CheckCircle2, 
  Clock, Home, ShieldCheck, ChevronDown, 
  ChevronUp, FileText, Layers, Ruler
} from "lucide-react";

// --- THEME CONFIGURATION ---
const theme = {
  navy: '#1a1a1a',
  gold: '#C5A386',
  white: '#ffffff',
  cream: '#FDFCFB',
  gray: '#f4f4f4',
  border: '#e0e0e0',
  fontEditorial: "'Playfair Display', serif",
  fontMain: "'Manrope', sans-serif",
};

// --- COMPONENT: BEFORE/AFTER SLIDER ---
const CompareSlider = ({ before, after, label }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleDrag = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    const pos = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(100, Math.max(0, pos)));
  }, []);

  return (
    <div className="slider-card">
      <style>{`
        .slider-card { margin-bottom: 40px; }
        .slider-box { 
          position: relative; width: 100%; height: 450px; overflow: hidden; 
          border-radius: 20px; cursor: col-resize; user-select: none;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .slider-img { 
          position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; 
        }
        .handle-line {
          position: absolute; top: 0; bottom: 0; width: 2px; background: white; z-index: 10;
          box-shadow: 0 0 10px rgba(0,0,0,0.5);
        }
        .handle-circle {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
          width: 40px; height: 40px; background: ${theme.gold}; border: 2px solid white;
          border-radius: 50%; display: grid; place-items: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        .img-label {
          position: absolute; top: 20px; padding: 6px 14px; background: rgba(0,0,0,0.6);
          color: white; font-size: 12px; font-weight: 700; border-radius: 20px; text-transform: uppercase;
        }
        @media (max-width: 768px) { .slider-box { height: 300px; } }
      `}</style>
      
      <div 
        className="slider-box" 
        ref={containerRef}
        onMouseMove={handleDrag}
        onTouchMove={handleDrag}
      >
        {/* Before Image (Base) */}
        <img src={before} className="slider-img" alt="Before Renovation" />
        <span className="img-label" style={{ left: 20 }}>Before</span>

        {/* After Image (Clipped) */}
        <div 
          style={{ 
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)` 
          }}
        >
          <img src={after} className="slider-img" alt="After Renovation" />
          <span className="img-label" style={{ right: 20, background: theme.gold }}>After</span>
        </div>

        {/* Handle */}
        <div className="handle-line" style={{ left: `${sliderPos}%` }}>
          <div className="handle-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 12H6M6 12L10 8M6 12L10 16M18 12L14 8M18 12L14 16"/></svg>
          </div>
        </div>
      </div>
      
      {/* Stats Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 10px', borderBottom: `1px solid ${theme.border}` }}>
        <h4 style={{ fontSize: '1.2rem', fontFamily: theme.fontEditorial }}>{label}</h4>
        <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', color: '#666' }}>
          <span><strong>Timeline:</strong> 45 Days</span>
          <span><strong>Cost:</strong> Approx ₹1600/sqft</span>
        </div>
      </div>
    </div>
  );
};

export default function RenovationPage() {
  const [activeTab, setActiveTab] = useState("Structural");
  const [activeFaq, setActiveFaq] = useState(null);

  // Animations
  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" },
    viewport: { once: true },
  };

  const services = {
    "Structural": [
      { title: "RCC Strengthening", icon: <HardHat /> },
      { title: "Crack Repair", icon: <ActivityIcon /> },
      { title: "Column Additions", icon: <PillarIcon /> },
      { title: "Slab Leak Treatment", icon: <DropletIcon /> },
    ],
    "Interior": [
      { title: "Living Room Remodel", icon: <Home /> },
      { title: "Modular Kitchen", icon: <UtensilsIcon /> },
      { title: "Bathroom Upgrade", icon: <BathIcon /> },
      { title: "False Ceiling", icon: <Layers /> },
    ],
    "Utility": [
      { title: "Electrical Rewiring", icon: <Zap /> },
      { title: "Plumbing Rework", icon: <WrenchIcon /> },
      { title: "Waterproofing", icon: <UmbrellaIcon /> },
      { title: "Painting & Texture", icon: <PaintBucket /> },
    ]
  };

  return (
    <main className="renovation-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Manrope:wght@300;400;500;600;700;800&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: ${theme.white}; color: ${theme.navy}; font-family: ${theme.fontMain}; overflow-x: hidden; }

        .container { max-width: 1400px; margin: 0 auto; padding: 0 24px; }
        .section-pad { padding: 120px 0; }
        .bg-navy { background: ${theme.navy}; color: white; }
        .text-gold { color: ${theme.gold}; }

        /* HERO */
        .hero { 
          min-height: 90vh; background: url('https://images.unsplash.com/photo-1503387762-592dee58c190?auto=format&fit=crop&q=80') center/cover;
          position: relative; display: flex; align-items: center; justify-content: center; text-align: center;
        }
        .hero::before { content:''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4)); }
        .hero-content { position: relative; z-index: 2; max-width: 900px; padding: 0 20px; }
        .hero-title { font-family: ${theme.fontEditorial}; font-size: clamp(3rem, 8vw, 5.5rem); color: white; line-height: 1.1; margin-bottom: 30px; }
        
        /* BUTTONS */
        .btn-gold { background: ${theme.gold}; color: white; padding: 18px 40px; border-radius: 50px; font-weight: 700; display: inline-flex; align-items: center; gap: 10px; border: none; cursor: pointer; transition: 0.3s; }
        .btn-gold:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(197, 163, 134, 0.4); }
        .btn-outline { background: transparent; border: 1px solid white; color: white; padding: 18px 40px; border-radius: 50px; font-weight: 700; cursor: pointer; transition: 0.3s; }
        .btn-outline:hover { background: white; color: ${theme.navy}; }

        /* GRID SYSTEM */
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

        /* SERVICES TAB */
        .tab-btn { padding: 15px 30px; border: none; background: transparent; font-size: 1.2rem; cursor: pointer; opacity: 0.5; border-bottom: 2px solid transparent; transition: 0.3s; font-family: ${theme.fontEditorial}; }
        .tab-btn.active { opacity: 1; border-bottom: 2px solid ${theme.gold}; color: ${theme.navy}; }
        .service-card { padding: 30px; background: ${theme.cream}; border: 1px solid ${theme.border}; border-radius: 16px; text-align: center; transition: 0.3s; }
        .service-card:hover { transform: translateY(-5px); border-color: ${theme.gold}; }

        /* PROCESS TIMELINE */
        .timeline { position: relative; margin-top: 60px; }
        .timeline::before { content:''; position: absolute; top: 24px; left: 0; right: 0; height: 1px; background: ${theme.border}; z-index: 0; }
        .step-item { position: relative; z-index: 1; text-align: center; padding: 0 10px; }
        .step-num { width: 50px; height: 50px; background: ${theme.navy}; color: ${theme.gold}; border-radius: 50%; display: grid; place-items: center; margin: 0 auto 20px; font-weight: 800; border: 4px solid white; }

        /* PRICING */
        .price-card { padding: 50px 30px; border: 1px solid ${theme.border}; border-radius: 20px; text-align: center; transition: 0.3s; background: white; }
        .price-card.popular { background: ${theme.navy}; color: white; border-color: ${theme.navy}; transform: scale(1.05); }
        .price-amount { font-size: 2.5rem; font-weight: 800; font-family: ${theme.fontEditorial}; margin: 20px 0; }
        .price-card.popular .price-amount { color: ${theme.gold}; }

        /* AUDIT SECTION */
        .audit-box { background: ${theme.navy}; color: white; padding: 80px; border-radius: 30px; position: relative; overflow: hidden; }
        .upload-zone { border: 2px dashed rgba(255,255,255,0.3); border-radius: 12px; padding: 40px; text-align: center; cursor: pointer; transition: 0.3s; }
        .upload-zone:hover { border-color: ${theme.gold}; background: rgba(255,255,255,0.05); }

        /* RESPONSIVE */
        @media (max-width: 1024px) { 
          .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; } 
          .timeline::before { display: none; }
          .step-item { margin-bottom: 40px; }
          .audit-box { padding: 40px; }
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <header className="hero">
        <motion.div className="hero-content" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span style={{ color: theme.gold, textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 800, fontSize: '0.9rem' }}>
            MKS Renovation Services
          </span>
          <h1 className="hero-title">Transforming Old Spaces into Modern Havens</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', marginBottom: '40px', lineHeight: 1.6 }}>
            From structural strengthening to luxury interiors — we provide end-to-end makeover solutions.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-gold"><Phone size={18} /> Book Site Visit</button>
            <button className="btn-outline">View Portfolio</button>
          </div>
        </motion.div>
      </header>

      {/* 2. BEFORE & AFTER SHOWCASE */}
      <section className="section-pad">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3.5rem', marginBottom: 15 }}>The Transformation</h2>
            <p style={{ color: '#666' }}>Drag the slider to see the impact of our renovation engineering.</p>
          </div>
          
          <div className="grid-2">
            <CompareSlider 
              before="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1000" 
              after="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000" 
              label="Living Room Modernization"
            />
            <CompareSlider 
              before="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000" 
              after="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000" 
              label="Kitchen Overhaul"
            />
          </div>
        </div>
      </section>

      {/* 3. WHEN TO RENOVATE */}
      <section className="section-pad" style={{ background: theme.cream }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span style={{ color: theme.gold, fontWeight: 800, letterSpacing: '2px', fontSize: '0.8rem' }}>SELF CHECK</span>
              <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', margin: '15px 0 30px' }}>Does your home show these signs?</h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: '20px' }}>
                {[
                  "Deep structural cracks or dampness on walls",
                  "Outdated electrical wiring causing fluctuations",
                  "Space feels dark, cramped, or unventilated",
                  "Plumbing leakage affecting lower floors",
                  "Planning to sell? (Renovation adds ~20% value)",
                  "Preparing for a wedding or new tenants"
                ].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.1rem' }}>
                    <CheckCircle2 color={theme.gold} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?q=80&w=1000" 
              alt="Home Inspection" 
              style={{ borderRadius: 30, boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}
            />
          </div>
        </div>
      </section>

      {/* 4. SERVICES TAB */}
      <section className="section-pad">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            {Object.keys(services).map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              >
                {tab} Renovation
              </button>
            ))}
          </div>
          
          <motion.div 
            key={activeTab} 
            className="grid-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {services[activeTab].map((svc, i) => (
              <div key={i} className="service-card">
                <div style={{ width: 50, height: 50, background: theme.white, borderRadius: '50%', display: 'grid', placeItems: 'center', margin: '0 auto 20px', color: theme.gold }}>
                  {svc.icon}
                </div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>{svc.title}</h4>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. PROCESS TIMELINE */}
      <section className="section-pad" style={{ background: theme.navy, color: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', color: theme.gold }}>The Renovation Roadmap</h2>
            <p style={{ opacity: 0.7 }}>Transparent execution from inspection to handover.</p>
          </div>
          
          <div className="timeline grid-4">
            {[
              { title: "Inspection", desc: "Site analysis & structural audit." },
              { title: "Planning", desc: "Design approval & material selection." },
              { title: "Execution", desc: "Construction with 100% supervision." },
              { title: "Handover", desc: "Quality check & key delivery." }
            ].map((step, i) => (
              <div key={i} className="step-item">
                <div className="step-num">{i + 1}</div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>{step.title}</h4>
                <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREE AUDIT (BONUS) */}
      <section className="section-pad">
        <div className="container">
          <div className="audit-box">
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <span style={{ background: theme.gold, padding: '5px 15px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800 }}>FREE SERVICE</span>
                <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', margin: '20px 0' }}>Get a Renovation Audit</h2>
                <p style={{ opacity: 0.8, fontSize: '1.1rem', marginBottom: '30px' }}>
                  Upload 3 photos of your current space. Our architects will analyze them and send you a 
                  <strong> renovation potential report + budget estimate</strong> within 24 hours.
                </p>
                <div style={{ display: 'flex', gap: 20 }}>
                  <input type="text" placeholder="Enter Phone Number" style={{ padding: '15px', borderRadius: '8px', border: 'none', flex: 1 }} />
                  <button className="btn-gold">Submit</button>
                </div>
              </div>
              <div className="upload-zone">
                <Upload size={40} color={theme.gold} style={{ marginBottom: 20 }} />
                <h3>Upload Site Photos</h3>
                <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>Drag & drop or click to browse</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRICING */}
      <section className="section-pad" style={{ background: theme.cream }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem' }}>Investment Packages</h2>
            <p style={{ color: '#666' }}>Transparent pricing based on material quality and finish.</p>
          </div>
          
          <div className="grid-3">
            <div className="price-card">
              <h4>Basic Makeover</h4>
              <div className="price-amount">₹1200<span style={{ fontSize: '1rem', fontWeight: 400 }}>/sqft</span></div>
              <p style={{ color: '#666', marginBottom: 30 }}>Best for Rental Properties</p>
              <ul style={{ textAlign: 'left', display: 'grid', gap: '15px', marginBottom: 30 }}>
                <li><CheckCircle2 size={16} /> Basic Painting</li>
                <li><CheckCircle2 size={16} /> Standard Tiles</li>
                <li><CheckCircle2 size={16} /> Electrical Repair</li>
              </ul>
              <button className="btn-outline" style={{ color: theme.navy, borderColor: theme.border, width: '100%' }}>Get Quote</button>
            </div>

            <div className="price-card popular">
              <div style={{ background: theme.gold, color: 'white', display: 'inline-block', padding: '5px 15px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, marginBottom: 20 }}>MOST POPULAR</div>
              <h4>Standard Home</h4>
              <div className="price-amount">₹1800<span style={{ fontSize: '1rem', fontWeight: 400 }}>/sqft</span></div>
              <p style={{ opacity: 0.8, marginBottom: 30 }}>Best for Family Living</p>
              <ul style={{ textAlign: 'left', display: 'grid', gap: '15px', marginBottom: 30 }}>
                <li><CheckCircle2 size={16} color={theme.gold} /> Premium Emulsion</li>
                <li><CheckCircle2 size={16} color={theme.gold} /> Vitrified Flooring</li>
                <li><CheckCircle2 size={16} color={theme.gold} /> Modular Kitchen</li>
                <li><CheckCircle2 size={16} color={theme.gold} /> False Ceiling</li>
              </ul>
              <button className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>Get Quote</button>
            </div>

            <div className="price-card">
              <h4>Luxury Finish</h4>
              <div className="price-amount">₹2500+<span style={{ fontSize: '1rem', fontWeight: 400 }}>/sqft</span></div>
              <p style={{ color: '#666', marginBottom: 30 }}>Best for High-End Villas</p>
              <ul style={{ textAlign: 'left', display: 'grid', gap: '15px', marginBottom: 30 }}>
                <li><CheckCircle2 size={16} /> Texture / Royal Paint</li>
                <li><CheckCircle2 size={16} /> Granite / Italian Marble</li>
                <li><CheckCircle2 size={16} /> Teak Wood Work</li>
              </ul>
              <button className="btn-outline" style={{ color: theme.navy, borderColor: theme.border, width: '100%' }}>Get Quote</button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT FORM */}
      <section className="section-pad">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', textAlign: 'center', marginBottom: 40 }}>Schedule a Site Visit</h2>
          <div style={{ background: theme.gray, padding: 50, borderRadius: 20 }}>
            <div className="grid-2" style={{ gap: 20, marginBottom: 20 }}>
              <input type="text" placeholder="Your Name" style={{ padding: 15, borderRadius: 8, border: 'none', width: '100%' }} />
              <input type="text" placeholder="Phone Number" style={{ padding: 15, borderRadius: 8, border: 'none', width: '100%' }} />
            </div>
            <div className="grid-2" style={{ gap: 20, marginBottom: 20 }}>
              <input type="text" placeholder="Property Location" style={{ padding: 15, borderRadius: 8, border: 'none', width: '100%' }} />
              <select style={{ padding: 15, borderRadius: 8, border: 'none', width: '100%', color: '#666' }}>
                <option>Select Renovation Type</option>
                <option>Full Home</option>
                <option>Kitchen/Bath Only</option>
                <option>Structural Repair</option>
              </select>
            </div>
            <textarea rows="4" placeholder="Describe your requirement..." style={{ padding: 15, borderRadius: 8, border: 'none', width: '100%', marginBottom: 30 }}></textarea>
            <button className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>Request Call Back</button>
          </div>
        </div>
      </section>

    </main>
  );
}

// Icons
const ActivityIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>;
const PillarIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12"/><path d="M6 21h12"/><path d="M10 21V3"/><path d="M14 21V3"/></svg>;
const DropletIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>;
const UtensilsIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>;
const BathIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-1C4.5 2.5 3.5 3.5 3.5 5c0 1.5 1 2.5 1 2.5l2.5 2.5"/><path d="M21 21c-5-5-5-5-5-10"/><path d="M10 12v3a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-3"/><path d="M6 19v2"/></svg>;
const WrenchIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
const UmbrellaIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12a10.06 10.06 0 0 0-20 0Z"/><path d="M12 12v8"/><path d="M12 2v1"/></svg>;