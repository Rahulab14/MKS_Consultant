"use client";

import React, { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { 
  PenTool, 
  LayoutTemplate, 
  Compass, 
  Sun, 
  Move, 
  Users, 
  Download, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  Lightbulb,
  Ruler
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

// --- COMPONENT: BEFORE/AFTER SLIDER (Sketch to CAD) ---
const ConceptSlider = ({ before, after, label }) => {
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
        .slider-card { margin-bottom: 40px; position: relative; }
        .slider-box { 
          position: relative; width: 100%; height: 500px; overflow: hidden; 
          border-radius: 20px; cursor: col-resize; user-select: none;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1); border: 1px solid ${theme.border};
        }
        .slider-img { 
          position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; 
        }
        .handle-line {
          position: absolute; top: 0; bottom: 0; width: 2px; background: ${theme.gold}; z-index: 10;
          box-shadow: 0 0 15px rgba(0,0,0,0.3);
        }
        .handle-circle {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
          width: 44px; height: 44px; background: ${theme.navy}; border: 2px solid ${theme.gold};
          border-radius: 50%; display: grid; place-items: center; color: white;
        }
        .img-badge {
          position: absolute; top: 20px; padding: 8px 16px; 
          font-size: 11px; font-weight: 800; border-radius: 50px; text-transform: uppercase; letter-spacing: 1px;
          z-index: 5;
        }
      `}</style>
      
      <div className="slider-box" ref={containerRef} onMouseMove={handleDrag} onTouchMove={handleDrag}>
        {/* Before (Sketch) */}
        <img src={before} className="slider-img" alt="Rough Idea" style={{ filter: 'sepia(30%)' }} />
        <span className="img-badge" style={{ left: 20, background: 'white', color: theme.navy }}>Client Idea (Sketch)</span>

        {/* After (CAD) */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
          <img src={after} className="slider-img" alt="MKS Concept" />
          <span className="img-badge" style={{ right: 20, background: theme.navy, color: theme.gold }}>MKS Concept Plan</span>
        </div>

        {/* Handle */}
        <div className="handle-line" style={{ left: `${sliderPos}%` }}>
          <div className="handle-circle"><Move size={20} /></div>
        </div>
      </div>
      <p style={{ textAlign: 'center', marginTop: '15px', fontStyle: 'italic', color: '#666', fontSize: '0.9rem' }}>{label}</p>
    </div>
  );
};

export default function ConceptPlanPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  // Animations
  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" },
    viewport: { once: true },
  };

  return (
    <main className="concept-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Manrope:wght@300;400;500;600;700;800&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: ${theme.white}; color: ${theme.navy}; font-family: ${theme.fontMain}; overflow-x: hidden; }

        .container { max-width: 1400px; margin: 0 auto; padding: 0 24px; }
        .section-pad { padding: 120px 0; }
        .bg-cream { background: ${theme.cream}; }
        .bg-navy { background: ${theme.navy}; color: white; }
        .text-gold { color: ${theme.gold}; }

        /* HERO SECTION */
        .hero { 
          min-height: 90vh; background: radial-gradient(circle at 50% 50%, #f9f9f9 0%, #ececec 100%);
          display: flex; align-items: center; justify-content: center; text-align: center; position: relative; padding-top: 80px;
        }
        .hero-title { font-family: ${theme.fontEditorial}; font-size: clamp(3rem, 7vw, 5.5rem); line-height: 1; margin-bottom: 24px; letter-spacing: -1px; }
        .hero-sub { font-size: 1.2rem; color: #555; max-width: 700px; margin: 0 auto 40px; line-height: 1.6; }
        
        .btn-gold { background: ${theme.gold}; color: white; padding: 18px 40px; border-radius: 50px; font-weight: 700; display: inline-flex; align-items: center; gap: 10px; border: none; cursor: pointer; transition: 0.3s; }
        .btn-gold:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(197, 163, 134, 0.4); }
        .btn-outline { background: transparent; border: 1px solid ${theme.navy}; color: ${theme.navy}; padding: 18px 40px; border-radius: 50px; font-weight: 700; cursor: pointer; transition: 0.3s; }
        .btn-outline:hover { background: ${theme.navy}; color: white; }

        /* WHAT IS IT */
        .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
        .edu-card { background: white; padding: 40px; border-radius: 20px; border: 1px solid ${theme.border}; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .feature-list li { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; font-weight: 600; font-size: 1.05rem; }

        /* CONSIDERATIONS GRID */
        .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
        .cons-card { padding: 30px; background: white; border: 1px solid ${theme.border}; border-radius: 16px; transition: 0.3s; }
        .cons-card:hover { border-color: ${theme.gold}; transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.05); }
        .icon-box { width: 50px; height: 50px; background: ${theme.cream}; color: ${theme.navy}; border-radius: 12px; display: grid; place-items: center; margin-bottom: 20px; }

        /* PROCESS TIMELINE */
        .process-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 60px; position: relative; }
        .step-card { text-align: center; background: white; padding: 30px 20px; border-radius: 16px; border: 1px solid ${theme.border}; z-index: 2; position: relative; }
        .step-num { width: 40px; height: 40px; background: ${theme.navy}; color: ${theme.gold}; border-radius: 50%; display: grid; place-items: center; font-weight: 800; margin: 0 auto 20px; }

        /* DELIVERABLES */
        .del-box { background: ${theme.navy}; color: white; padding: 80px; border-radius: 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
        .dl-card { background: rgba(255,255,255,0.1); padding: 30px; border-radius: 16px; backdrop-filter: blur(10px); text-align: center; border: 1px dashed rgba(255,255,255,0.3); }

        /* PRICING */
        .price-text { font-family: ${theme.fontEditorial}; font-size: 2.5rem; color: ${theme.gold}; margin-bottom: 20px; }

        /* FEASIBILITY CHECK */
        .check-box { background: ${theme.cream}; padding: 60px; border-radius: 20px; border: 1px solid ${theme.gold}; text-align: center; max-width: 800px; margin: 0 auto; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        .input-field { width: 100%; padding: 16px; border: 1px solid ${theme.border}; border-radius: 8px; outline: none; }

        /* FAQ */
        .faq-item { border-bottom: 1px solid ${theme.border}; padding: 20px 0; cursor: pointer; }
        .faq-q { display: flex; justify-content: space-between; font-weight: 700; font-size: 1.1rem; }
        
        @media (max-width: 1024px) {
          .edu-grid, .del-box { grid-template-columns: 1fr; }
          .hero-title { font-size: 3.5rem; }
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <header className="hero">
        <motion.div className="container" initial={{opacity:0, y:40}} animate={{opacity:1, y:0}} transition={{duration: 1}}>
          <span style={{ 
            background: 'white', border: `1px solid ${theme.border}`, padding: '8px 24px', 
            borderRadius: '99px', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '2px', 
            textTransform: 'uppercase', color: theme.gold, display: 'inline-block', marginBottom: '30px'
          }}>
            Strategic Space Planning
          </span>
          <h1 className="hero-title">
            The Foundation of Every <br/> Successful Building
          </h1>
          <p className="hero-sub">
            Smart concept planning that balances functionality, Vastu compliance, budget, and future growth.
            Don't build without a blueprint.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <button className="btn-gold">Get Concept Plan <ArrowRight size={18} /></button>
            <button className="btn-outline">Book Free Discussion</button>
          </div>
        </motion.div>
      </header>

      {/* 2. EDUCATION SECTION */}
      <section className="section-pad">
        <div className="container">
          <div className="edu-grid">
            <div>
              <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', marginBottom: '20px' }}>What is a Concept Plan?</h2>
              <p style={{ color: '#666', lineHeight: 1.7, marginBottom: '30px', fontSize: '1.1rem' }}>
                It is the first stage of design where we convert your rough ideas, needs, and site conditions 
                into a practical architectural layout before detailed engineering drawings begin.
              </p>
              <div className="edu-card">
                <ul className="feature-list">
                  <li><LayoutTemplate size={20} color={theme.gold} /> Optimized Room Positioning</li>
                  <li><Move size={20} color={theme.gold} /> Better Circulation & Flow</li>
                  <li><Compass size={20} color={theme.gold} /> Vastu Alignment (Optional)</li>
                  <li><Lightbulb size={20} color={theme.gold} /> Budget Feasibility Check</li>
                </ul>
              </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dee58c190?auto=format&fit=crop&q=80" 
              alt="Blueprint planning" 
              style={{ borderRadius: '30px', width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }} 
            />
          </div>
        </div>
      </section>

      {/* 3. BEFORE & AFTER (Interactive) */}
      <section className="section-pad bg-cream">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3.5rem' }}>Concept Evolution</h2>
            <p style={{ color: '#666' }}>See how we transform raw ideas into space-optimized layouts.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '40px' }}>
            <ConceptSlider 
              before="https://images.unsplash.com/photo-1544256277-33e1981639d6?auto=format&fit=crop&q=80&w=800" 
              after="https://images.unsplash.com/photo-1628103986927-142636c74b93?auto=format&fit=crop&q=80&w=800" 
              label="1200 Sq.ft Plot - Optimized for 18% More Space"
            />
            <ConceptSlider 
              before="https://images.unsplash.com/photo-1628103986927-142636c74b93?auto=format&fit=crop&q=80&w=800" 
              after="https://images.unsplash.com/photo-1503387762-592dee58c190?auto=format&fit=crop&q=80&w=800" 
              label="Commercial Complex - Improved Ventilation Flow"
            />
          </div>
        </div>
      </section>

      {/* 4. CONSIDERATIONS */}
      <section className="section-pad">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem' }}>Design Intelligence</h2>
            <p style={{ color: '#666' }}>What we analyze before drawing a single line.</p>
          </div>
          <div className="grid-4">
            {[
              { title: "Plot Orientation", icon: <Compass />, desc: "Maximizing energy efficiency based on sun path." },
              { title: "Natural Light", icon: <Sun />, desc: "Window placement for daylight optimization." },
              { title: "Circulation", icon: <Move />, desc: "Minimizing wasted corridor space." },
              { title: "Structural Logic", icon: <Ruler />, desc: "Aligning walls for cost-effective structure." },
              { title: "Family Needs", icon: <Users />, desc: "Privacy zoning and future expansion planning." },
              { title: "Vastu Shastra", icon: <LayoutTemplate />, desc: "Traditional alignment as per client belief." },
            ].map((item, i) => (
              <div key={i} className="cons-card">
                <div className="icon-box">{item.icon}</div>
                <h4 style={{ fontWeight: 700, marginBottom: '10px' }}>{item.title}</h4>
                <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS */}
      <section className="section-pad bg-cream">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem' }}>Our Planning Process</h2>
            <p>From discussion to final approved layout.</p>
          </div>
          <div className="process-row">
            {[
              { title: "Discussion", desc: "Lifestyle, rooms & budget analysis." },
              { title: "Site Study", desc: "Orientation & surroundings check." },
              { title: "Drafting", desc: "Initial zoning & rough layout." },
              { title: "Options", desc: "2-3 Concept alternatives provided." },
              { title: "Refinement", desc: "Revisions based on your feedback." },
              { title: "Final Plan", desc: "Approved base layout delivery." },
            ].map((step, i) => (
              <div key={i} className="step-card">
                <div className="step-num">{i + 1}</div>
                <h4 style={{ fontWeight: 700, marginBottom: '10px' }}>{step.title}</h4>
                <p style={{ fontSize: '0.85rem', color: '#666' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DELIVERABLES */}
      <section className="section-pad">
        <div className="container">
          <div className="del-box">
            <div>
              <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', marginBottom: '30px' }}>What You Receive</h2>
              <ul className="feature-list">
                {[
                  "Final Concept Layout Plan (PDF)",
                  "Room Size & Area Breakup Table",
                  "Zoning Diagram (Public/Private Areas)",
                  "Furniture Layout Suggestions",
                  "Future Expansion Guidance Notes"
                ].map((item, i) => (
                  <li key={i} style={{ color: 'rgba(255,255,255,0.9)' }}>
                    <CheckCircle2 color={theme.gold} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="dl-card">
              <FileText size={60} color="white" style={{ marginBottom: 20 }} />
              <h4 style={{ fontSize: '1.5rem', marginBottom: 10 }}>Sample Concept Pack</h4>
              <p style={{ opacity: 0.7, marginBottom: 20 }}>See the clarity and detail we provide.</p>
              <button className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                <Download size={18} /> Download Sample PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROJECT TYPES */}
      <section className="section-pad bg-cream">
        <div className="container text-center">
          <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', marginBottom: '40px' }}>We Plan For</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px' }}>
            {["Individual Houses", "Apartment Complexes", "Commercial Buildings", "Industrial Factories", "Institutional Campus", "Home Extensions"].map((tag, i) => (
              <span key={i} style={{ padding: '12px 24px', background: 'white', borderRadius: '50px', border: `1px solid ${theme.border}`, fontWeight: 600 }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PRICING MODEL */}
      <section className="section-pad text-center">
        <div className="container">
          <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem' }}>Transparent Pricing</h2>
          <p style={{ maxWidth: '600px', margin: '20px auto 40px', color: '#666' }}>
            Our concept fees are adjusted based on plot size and complexity. <br/>
            <strong>Note:</strong> This fee is fully adjustable if you proceed with our full architectural services.
          </p>
          <div className="price-text">Starting from ₹5 / Sq.ft</div>
          <button className="btn-outline">Call for Quote</button>
        </div>
      </section>

      {/* 9. WHY CHOOSE US */}
      <section className="section-pad bg-navy">
        <div className="container">
          <div className="grid-4" style={{ textAlign: 'center' }}>
            {[
              { num: "12+", label: "Years Planning Exp." },
              { num: "300+", label: "Layouts Delivered" },
              { num: "100%", label: "Vastu Compliance" },
              { num: "3", label: "Included Revisions" }
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontSize: '3.5rem', fontWeight: 800, color: theme.gold, lineHeight: 1 }}>{stat.num}</div>
                <div style={{ opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', marginTop: 10 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section-pad bg-cream">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', textAlign: 'center', marginBottom: '40px' }}>Common Questions</h2>
          {[
            { q: "Is the concept plan enough for government approval?", a: "No. This is a design layout. For approval, you need detailed municipal drawings which is a separate service we offer." },
            { q: "Can I make changes to the concept?", a: "Yes! The concept stage is specifically designed for revisions. We typically offer 2-3 rounds of changes." },
            { q: "Do you follow Vastu Shastra?", a: "We follow Vastu principles strictly based on client requirements. We balance it with modern practicality." },
            { q: "What if I have a small or irregular plot?", a: "Our expertise lies in space optimization. We specialize in making small or odd-shaped plots feel spacious." }
          ].map((faq, i) => (
            <div key={i} className="faq-item" onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}>
              <div className="faq-q">
                {faq.q}
                {activeFaq === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
              {activeFaq === i && <p style={{ marginTop: 15, color: '#666', lineHeight: 1.6 }}>{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 11. FEASIBILITY CHECK & CONTACT */}
      <section className="section-pad" id="contact">
        <div className="container">
          <div className="check-box">
            <span style={{ background: theme.gold, color: 'white', padding: '5px 15px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800 }}>FREE TOOL</span>
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '2.5rem', margin: '20px 0' }}>Concept Feasibility Check</h2>
            <p style={{ marginBottom: '30px', color: '#666' }}>Share your plot details. We'll tell you what's possible in 24 hours.</p>
            
            <form style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
              <div className="form-row">
                <input className="input-field" placeholder="Your Name" />
                <input className="input-field" placeholder="Phone Number" />
              </div>
              <div className="form-row">
                <input className="input-field" placeholder="Plot Size (e.g. 30x40)" />
                <input className="input-field" placeholder="Facing (e.g. North)" />
              </div>
              <textarea className="input-field" rows="3" placeholder="Any specific requirements?" style={{ marginBottom: 20 }}></textarea>
              <button className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                Get Free Analysis 
              </button>
            </form>
          </div>
        </div>
      </section>

    </main>
  );
}