"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  ArrowRight, 
  CheckCircle2, 
  Ruler, 
  Map, 
  Maximize, 
  FileText, 
  Activity, 
  GitMerge, 
  Download, 
  LandPlot, 
  Construction, 
  MousePointer2, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  Search
} from "lucide-react";

// --- THEME CONFIGURATION ---
const theme = {
  navy: '#1a1a1a',
  gold: '#C5A386',
  white: '#ffffff',
  cream: '#FDFCFB',
  softBlue: '#f0f4f8',
  border: '#e5e5e5',
  fontEditorial: "'Playfair Display', serif",
  fontMain: "'Manrope', sans-serif",
};

// --- REUSABLE COMPONENTS ---

// 1. Section Header
const SectionHeader = ({ title, subtitle, align = "center", light = false }) => (
  <div style={{ textAlign: align, marginBottom: '60px' }}>
    <h2 style={{ 
      fontFamily: theme.fontEditorial, 
      fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', 
      color: light ? 'white' : theme.navy,
      marginBottom: '16px'
    }}>
      {title}
    </h2>
    <p style={{ 
      fontFamily: theme.fontMain, 
      color: light ? 'rgba(255,255,255,0.7)' : '#666', 
      fontSize: '1.1rem',
      maxWidth: '600px',
      margin: align === 'center' ? '0 auto' : '0'
    }}>
      {subtitle}
    </p>
  </div>
);

// 2. Pricing/Eligibility Tool
const EligibilityTool = () => {
  return (
    <div className="eligibility-box">
      <style>{`
        .eligibility-box {
          background: linear-gradient(135deg, ${theme.navy} 0%, #2a2a2a 100%);
          border-radius: 20px; padding: 40px; color: white; margin-bottom: 80px;
          border: 1px solid ${theme.gold}; position: relative; overflow: hidden;
        }
        .tool-grid { display: grid; grid-template-columns: 1fr 1fr auto; gap: 20px; align-items: end; position: relative; z-index: 2; }
        .tool-input { 
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); 
          color: white; padding: 15px; border-radius: 8px; width: 100%; outline: none;
        }
        .tool-input::placeholder { color: rgba(255,255,255,0.5); }
        .tool-btn { 
          background: ${theme.gold}; color: white; border: none; padding: 16px 30px; 
          border-radius: 8px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 10px;
        }
        @media (max-width: 768px) { .tool-grid { grid-template-columns: 1fr; } }
      `}</style>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <h3 style={{ fontSize: '1.5rem', fontFamily: theme.fontEditorial, marginBottom: '10px' }}>
          <Search size={20} style={{ display: 'inline', marginRight: '10px', color: theme.gold }} />
          Free Survey Eligibility Check
        </h3>
        <p style={{ opacity: 0.7, marginBottom: '30px', fontSize: '0.9rem' }}>
          Not sure if you need a survey? Enter your plot details for an instant recommendation.
        </p>
        <div className="tool-grid">
          <div>
            <label style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '8px' }}>Location Pincode</label>
            <input className="tool-input" placeholder="e.g. 625001" />
          </div>
          <div>
            <label style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '8px' }}>Approx Land Size</label>
            <input className="tool-input" placeholder="e.g. 2400 Sq.ft" />
          </div>
          <button className="tool-btn">Check Status <ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  );
};

export default function LandSurveyPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  // Animations
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // Data: Survey Types
  const surveyTypes = [
    { title: "Plot Measurement", desc: "Confirms exact land size & boundaries.", bestFor: "Home Builders", icon: <Ruler /> },
    { title: "Topographic Survey", desc: "Shows physical features & elevation levels.", bestFor: "Architects", icon: <Map /> },
    { title: "Boundary Fencing", desc: "Confirms correct borders to avoid disputes.", bestFor: "Property Resale", icon: <Maximize /> },
    { title: "FMB Correlation", desc: "Matches field measurement with govt records.", bestFor: "Approvals", icon: <FileText /> },
    { title: "Leveling Survey", desc: "Checks site height variation for foundation.", bestFor: "Construction", icon: <Activity /> },
    { title: "Roadline / Layout", desc: "For road width & approach planning.", bestFor: "Developers", icon: <GitMerge /> },
  ];

  // Data: Process
  const processSteps = [
    { num: "01", title: "Contact", desc: "Phone / WhatsApp / Site Details" },
    { num: "02", title: "Site Visit", desc: "Measurements & Field Marking (2-6 Hrs)" },
    { num: "03", title: "Processing", desc: "CAD Drawing & Report Generation" },
    { num: "04", title: "Delivery", desc: "PDF / DWG Hardcopy Handoff" },
  ];

  // Data: Tools
  const tools = [
    { name: "Total Station", img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=400" },
    { name: "GPS Rover", img: "https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&q=80&w=400" },
    { name: "Auto Level", img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400" },
    { name: "CAD Suite", img: "https://images.unsplash.com/photo-1503387762-592dee58c190?auto=format&fit=crop&q=80&w=400" }
  ];

  return (
    <main className="mks-survey-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Manrope:wght@300;400;500;600;700;800&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontMain}; color: ${theme.navy}; background: ${theme.white}; overflow-x: hidden; }

        .container { max-width: 1400px; margin: 0 auto; padding: 0 24px; }
        .section-pad { padding: 100px 0; }
        .bg-cream { background: ${theme.cream}; }
        .text-gold { color: ${theme.gold}; }

        /* --- 1. HERO SECTION --- */
        .hero { 
          min-height: 90vh; display: flex; align-items: center; justify-content: center; text-align: center;
          background: linear-gradient(to bottom, ${theme.softBlue} 0%, #fff 100%);
          padding-top: 100px; position: relative; overflow: hidden;
        }
        .hero-title { 
          font-family: ${theme.fontEditorial}; font-size: clamp(3.5rem, 8vw, 6rem); 
          line-height: 1; margin-bottom: 24px; letter-spacing: -1px;
        }
        .hero-sub { font-size: 1.2rem; color: #666; max-width: 700px; margin: 0 auto 40px; line-height: 1.6; }
        
        .hero-btn { 
          padding: 18px 40px; border-radius: 50px; font-weight: 700; font-size: 1rem; 
          cursor: pointer; display: inline-flex; align-items: center; gap: 10px; transition: transform 0.2s;
        }
        .btn-primary { background: ${theme.navy}; color: white; border: none; }
        .btn-secondary { background: white; color: ${theme.navy}; border: 1px solid ${theme.border}; }
        .hero-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }

        /* --- 2. WHY SURVEY (Cards) --- */
        .why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        .why-card { 
          padding: 40px; border-radius: 20px; background: white; border: 1px solid ${theme.border};
          transition: 0.3s; position: relative; overflow: hidden;
        }
        .why-card:hover { border-color: ${theme.gold}; transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.05); }
        .why-icon { 
          width: 50px; height: 50px; background: ${theme.softBlue}; color: ${theme.navy};
          border-radius: 12px; display: grid; place-items: center; margin-bottom: 20px;
        }

        /* --- 3. SURVEY TYPES --- */
        .type-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        .type-card {
          background: ${theme.navy}; color: white; padding: 40px; border-radius: 16px;
          position: relative; transition: 0.3s; border: 1px solid transparent;
        }
        .type-card:hover { border-color: ${theme.gold}; background: #222; }
        .best-for { 
          position: absolute; top: 20px; right: 20px; font-size: 10px; text-transform: uppercase; 
          letter-spacing: 1px; background: rgba(255,255,255,0.1); padding: 4px 10px; border-radius: 4px;
        }

        /* --- 4. DELIVERABLES --- */
        .del-box {
          background: ${theme.cream}; padding: 60px; border-radius: 30px; 
          display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
        }
        .check-list li { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; font-weight: 600; font-size: 1.1rem; }
        .sample-card { 
          background: white; padding: 30px; border-radius: 16px; text-align: center;
          border: 2px dashed ${theme.border}; cursor: pointer; transition: 0.3s;
        }
        .sample-card:hover { border-color: ${theme.gold}; background: ${theme.softBlue}; }

        /* --- 5. TOOLS & EQUIPMENT --- */
        .tools-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .tool-item { text-align: center; }
        .tool-img { width: 100%; height: 200px; object-fit: cover; border-radius: 16px; margin-bottom: 15px; filter: grayscale(100%); transition: 0.3s; }
        .tool-item:hover .tool-img { filter: grayscale(0%); }

        /* --- 6. PROCESS --- */
        .process-line { 
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 60px; position: relative;
        }
        .process-line::before {
          content: ''; position: absolute; top: 25px; left: 10%; right: 10%; height: 2px; background: ${theme.border}; z-index: 0;
        }
        .step-card { 
          background: white; padding: 30px 20px; text-align: center; border-radius: 16px; position: relative; z-index: 1; border: 1px solid ${theme.border};
        }
        .step-num { 
          width: 50px; height: 50px; background: ${theme.navy}; color: ${theme.gold}; border-radius: 50%; 
          display: grid; place-items: center; font-weight: 800; margin: 0 auto 20px;
        }

        /* --- 7. PRICING MODEL --- */
        .pricing-card {
          background: ${theme.navy}; color: white; padding: 80px; text-align: center; border-radius: 30px;
          background-image: radial-gradient(circle at 100% 0%, #333 0%, ${theme.navy} 50%);
        }

        /* --- 9. GALLERY --- */
        .gallery-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;
        }
        .gallery-img { width: 100%; height: 300px; object-fit: cover; border-radius: 8px; transition: 0.3s; }
        .gallery-img:hover { transform: scale(0.98); opacity: 0.9; }

        /* --- 11. FAQ --- */
        .faq-item { border-bottom: 1px solid ${theme.border}; padding: 20px 0; cursor: pointer; }
        .faq-q { display: flex; justify-content: space-between; font-weight: 700; font-size: 1.1rem; }
        .faq-a { margin-top: 15px; color: #666; line-height: 1.6; }

        /* --- 12. CONTACT FORM --- */
        .form-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 60px; background: ${theme.softBlue}; padding: 80px; border-radius: 30px; }
        .form-input { 
          width: 100%; padding: 16px; border: 1px solid ${theme.border}; border-radius: 8px; margin-bottom: 20px; 
          font-family: ${theme.fontMain}; outline: none;
        }
        .form-input:focus { border-color: ${theme.navy}; }

        @media (max-width: 1024px) {
          .why-grid, .tools-grid, .process-line, .gallery-grid { grid-template-columns: 1fr 1fr; }
          .hero-title { font-size: 3rem; }
          .del-box, .form-grid { grid-template-columns: 1fr; padding: 40px; }
          .process-line::before { display: none; }
        }
        @media (max-width: 768px) {
          .why-grid, .tools-grid, .process-line, .gallery-grid, .type-grid { grid-template-columns: 1fr; }
          .hero-actions { flex-direction: column; }
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <section className="hero">
        <motion.div className="container" initial="hidden" animate="visible" variants={fadeUp}>
          <span style={{ 
            background: 'white', border: `1px solid ${theme.border}`, padding: '8px 20px', 
            borderRadius: '99px', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '2px', 
            textTransform: 'uppercase', color: theme.gold, display: 'inline-block', marginBottom: '30px'
          }}>
            Survey & Documentation
          </span>
          <h1 className="hero-title">
            Precision Land Surveying <br/> for Construction
          </h1>
          <p className="hero-sub">
            Accurate Measurements • FMB Correlation • Boundary Verification. <br/>
            Start your project on the right foundation with MKS Consultant.
          </p>
          <div className="hero-actions" style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <button className="hero-btn btn-primary">Get Survey Quote <ArrowRight size={18} /></button>
            <button className="hero-btn btn-secondary">WhatsApp Booking <Phone size={18} /></button>
          </div>
        </motion.div>
      </section>

      {/* 2. WHY NEEDED */}
      <section className="section-pad">
        <div className="container">
          <SectionHeader title="Why Survey is Mandatory" subtitle="Avoid legal disputes and construction errors before they happen." />
          <div className="why-grid">
            {[
              { title: "Confirm Boundaries", desc: "Prevent encroachment and disputes with neighbors.", icon: <Maximize /> },
              { title: "Drawing Preparation", desc: "Architects need exact dimensions for floor plans.", icon: <Ruler /> },
              { title: "Approval Prerequisite", desc: "Mandatory for Panchayat/Corporation building permits.", icon: <FileText /> },
              { title: "FMB Correlation", desc: "Ensure your physical land matches government records.", icon: <LandPlot /> },
              { title: "Safe Construction", desc: "Identify slope/levels for accurate foundation costs.", icon: <Construction /> },
              { title: "Resale Value", desc: "Clear documentation increases property trust & value.", icon: <CheckCircle2 /> }
            ].map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SURVEY TYPES */}
      <section className="section-pad bg-cream">
        <div className="container">
          <SectionHeader title="Survey Services" subtitle="Specialized technical surveys for every need." />
          <div className="type-grid">
            {surveyTypes.map((type, i) => (
              <div key={i} className="type-card">
                <div className="best-for">{type.bestFor}</div>
                <div style={{ color: theme.gold, marginBottom: '20px' }}>{React.cloneElement(type.icon, { size: 32 })}</div>
                <h3 style={{ fontSize: '1.5rem', fontFamily: theme.fontEditorial, marginBottom: '10px' }}>{type.title}</h3>
                <p style={{ opacity: 0.7, fontSize: '0.95rem', lineHeight: 1.6 }}>{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DELIVERABLES */}
      <section className="section-pad">
        <div className="container">
          <div className="del-box">
            <div>
              <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '2.5rem', marginBottom: '30px' }}>What You Receive</h2>
              <ul className="check-list">
                {[
                  "Land Survey Sketch (PDF / Hardcopy)",
                  "AutoCAD Drawing File (.DWG)",
                  "Site Plan for Approval Submission",
                  "FMB Correlation Sheet",
                  "Boundary Stone Marking Report"
                ].map((item, i) => (
                  <li key={i}><CheckCircle2 color={theme.gold} size={24} /> {item}</li>
                ))}
              </ul>
            </div>
            <div className="sample-card">
              <FileText size={60} color={theme.navy} style={{ marginBottom: '20px' }} />
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Sample Survey Report</h4>
              <p style={{ color: '#666', margin: '10px 0 20px' }}>See the level of detail we provide.</p>
              <button style={{ background: 'transparent', border: 'none', color: theme.gold, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                DOWNLOAD PDF <Download size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TOOLS & EQUIPMENT */}
      <section className="section-pad">
        <div className="container">
          <SectionHeader title="Precision Equipment" subtitle="Our tools ensure accuracy up to ±3mm." />
          <div className="tools-grid">
            {tools.map((tool, i) => (
              <div key={i} className="tool-item">
                <img src={tool.img} alt={tool.name} className="tool-img" />
                <h4 style={{ fontWeight: 700 }}>{tool.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section className="section-pad bg-cream">
        <div className="container">
          <SectionHeader title="The Process" subtitle="From booking to blueprint in 4 steps." />
          <div className="process-line">
            {processSteps.map((step, i) => (
              <div key={i} className="step-card">
                <div className="step-num">{step.num}</div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '10px' }}>{step.title}</h4>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRICING */}
      <section className="section-pad">
        <div className="container">
          <div className="pricing-card">
            <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', marginBottom: '20px' }}>Transparent Pricing</h2>
            <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: '700px', margin: '0 auto 40px' }}>
              Pricing depends on location distance, land acreage, and survey complexity. 
              <br/> Rates start from <strong>₹3,500</strong> for basic plots.
            </p>
            <button className="hero-btn" style={{ background: theme.gold, color: 'white', border: 'none' }}>
              Call for Exact Quote <Phone size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 8. GALLERY */}
      <section className="section-pad">
        <div className="container">
          <SectionHeader title="On The Field" align="left" />
          <div className="gallery-grid">
            {[
              "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800",
              "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800",
              "https://images.unsplash.com/photo-1590959651373-a3db0f38a961?q=80&w=800",
              "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=800"
            ].map((src, i) => (
              <img key={i} src={src} className="gallery-img" alt="Survey" />
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section-pad bg-cream">
        <div className="container" style={{ maxWidth: '800px' }}>
          <SectionHeader title="Common Questions" />
          {[
            { q: "What documents do I need?", a: "You need a copy of the Patta, Sale Deed, and any existing FMB sketches if available." },
            { q: "How long does it take?", a: "Field work takes 2-4 hours. Drawings are delivered within 24-48 hours." },
            { q: "Do you provide Soft Copies?", a: "Yes, we email the AutoCAD (.dwg) and PDF files immediately after processing." },
            { q: "Is FMB correlation mandatory?", a: "It is highly recommended to avoid future legal disputes with neighbors or the government." }
          ].map((faq, i) => (
            <div key={i} className="faq-item" onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}>
              <div className="faq-q">
                {faq.q}
                {activeFaq === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
              {activeFaq === i && <p className="faq-a">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 10. ELIGIBILITY & CONTACT */}
      <section className="section-pad">
        <div className="container">
          
          <EligibilityTool />

          <div id="contact" className="form-grid">
            <div>
              <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3rem', marginBottom: '20px' }}>Book a Survey</h2>
              <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '40px' }}>
                Fill in the details. Our team will call you within 2 hours to confirm the slot.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ background: theme.white, padding: '10px', borderRadius: '50%' }}><Phone size={20} color={theme.gold} /></div>
                  <span style={{ fontWeight: 700 }}>+91 98765 43210</span>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ background: theme.white, padding: '10px', borderRadius: '50%' }}><MapPin size={20} color={theme.gold} /></div>
                  <span style={{ fontWeight: 700 }}>Madurai & Southern Districts</span>
                </div>
              </div>
            </div>

            <form style={{ background: theme.white, padding: '40px', borderRadius: '20px' }}>
              <input className="form-input" placeholder="Your Name" />
              <input className="form-input" placeholder="Phone Number" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <input className="form-input" placeholder="Location" />
                <input className="form-input" placeholder="Land Area (Sq.ft)" />
              </div>
              <select className="form-input" style={{ color: '#666' }}>
                <option>Select Survey Type...</option>
                <option>Plot Measurement</option>
                <option>Topographic</option>
                <option>Boundary Marking</option>
              </select>
              <button className="hero-btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Request Schedule <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

    </main>
  );
}