"use client";

import React from "react";
import Link from "next/link";

// --- CUSTOM SVG ICONS ---
const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

const GraduationCap = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
);

export default function InternshipPage() {
  // --- DATA ---
  const programs = [
    { title: "CAD Drafting", duration: "30 Days", focus: "AutoCAD, Plan Drafting", target: "Beginners" },
    { title: "Rebar Detailing", duration: "45 Days", focus: "Reinforcement Drawings", target: "Structural Aspirants" },
    { title: "Quantity Surveying", duration: "30 Days", focus: "BOQ, Costing, Estimation", target: "Site Engineers" },
    { title: "Site Supervision", duration: "15 Days", focus: "Real-time Field Training", target: "Field Lovers" },
  ];

  const workflow = [
    { step: "01", title: "Enroll", desc: "Submit form & get shortlisted." },
    { step: "02", title: "Learn", desc: "Software + Theory modules." },
    { step: "03", title: "Practice", desc: "Work on live project drawings." },
    { step: "04", title: "Site Visit", desc: "Real-world field exposure." },
    { step: "05", title: "Certify", desc: "Get licensed certificate." },
  ];

  return (
    <div className="main-container">
      {/* --- CSS STYLES --- */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

        :root {
          --bg-white: #ffffff;
          --bg-subtle: #f8fafc;
          --text-primary: #0f172a;
          --text-secondary: #64748b;
          --border-color: #e2e8f0;
          --card-bg: #ffffff;
          --btn-black: #0f172a;
          --accent-blue: #3b82f6;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Manrope', sans-serif;
          background-color: var(--bg-white);
          color: var(--text-primary);
          -webkit-font-smoothing: antialiased;
        }

        html { scroll-behavior: smooth; }
      `}</style>

      <style jsx>{`
        .main-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .content-wrapper {
          width: 100%;
          max-width: 1400px;
          padding: 0 24px;
        }

        /* --- ANIMATIONS --- */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-up {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          opacity: 0; /* Hidden initially */
        }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }

        /* --- HEADER --- */
        .header {
          padding: 24px 0;
          width: 100%;
          display: flex;
          justify-content: center;
          position: absolute;
          top: 0;
          z-index: 10;
        }
        .header-pill {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border-color);
          border-radius: 999px;
          padding: 8px 24px;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          box-shadow: 0 2px 10px rgba(0,0,0,0.03);
        }

        /* --- HERO SECTION --- */
        .hero-section {
          padding-top: 180px;
          padding-bottom: 120px;
          width: 100%;
          background: radial-gradient(circle at 50% 0%, #f1f5f9 0%, #ffffff 70%);
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .hero-content h1 {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 24px;
          letter-spacing: -1.5px;
          color: var(--text-primary);
        }

        .hero-content p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 40px;
          max-width: 90%;
        }

        .stats-row {
          display: flex;
          gap: 40px;
          margin-bottom: 40px;
          padding-bottom: 40px;
          border-bottom: 1px solid var(--border-color);
        }

        .stat h3 { font-size: 2.2rem; font-weight: 800; color: var(--text-primary); line-height: 1; }
        .stat span { font-size: 0.9rem; color: var(--text-secondary); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }

        .btn-group { display: flex; gap: 16px; }

        .primary-btn {
          background: var(--btn-black);
          color: white;
          border: none;
          border-radius: 999px;
          padding: 16px 32px;
          font-size: 1rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .primary-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }

        .secondary-btn {
          background: white;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
          border-radius: 999px;
          padding: 16px 32px;
          font-size: 1rem;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s;
        }
        .secondary-btn:hover { background: var(--bg-subtle); }

        .hero-image-wrapper {
          height: 650px;
          border-radius: 32px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .hero-image-wrapper img { width: 100%; height: 100%; object-fit: cover; }
        .hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.4), transparent);
        }

        /* --- SECTION TITLES --- */
        .section-header { text-align: center; margin-bottom: 60px; }
        .section-title { font-size: 3rem; font-weight: 800; margin-bottom: 16px; letter-spacing: -1px; }
        .section-sub { font-size: 1.1rem; color: var(--text-secondary); max-width: 600px; margin: 0 auto; }

        /* --- PROGRAMS GRID --- */
        .programs-section { padding: 100px 0; width: 100%; }
        
        .programs-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .program-card {
          background: var(--bg-subtle);
          border-radius: 24px;
          padding: 32px;
          border: 1px solid transparent;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 320px;
          cursor: pointer;
        }
        .program-card:hover {
          background: white;
          border-color: var(--border-color);
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.08);
        }
        
        .prog-badge {
          font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px;
          background: #e2e8f0; padding: 6px 12px; border-radius: 8px;
          color: var(--text-primary); font-weight: 700; align-self: flex-start;
          margin-bottom: 20px;
        }
        .prog-title { font-size: 1.5rem; font-weight: 800; margin-bottom: 12px; line-height: 1.2; }
        .prog-focus { font-size: 0.95rem; color: var(--text-secondary); line-height: 1.5; }
        
        .prog-footer {
          margin-top: auto;
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .prog-target { font-size: 0.85rem; font-weight: 600; color: var(--text-primary); }
        .arrow-circle {
          width: 32px; height: 32px; border-radius: 50%; background: white;
          border: 1px solid var(--border-color); display: flex;
          align-items: center; justify-content: center; color: var(--text-primary);
        }

        /* --- WORKFLOW --- */
        .workflow-section {
          background: var(--btn-black);
          color: white;
          border-radius: 40px;
          padding: 100px 60px;
          margin: 80px 0;
          text-align: center;
        }
        
        .workflow-steps {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 40px;
          margin-top: 60px;
          position: relative;
        }
        
        /* Connecting Line */
        .workflow-steps::before {
          content: ''; position: absolute; top: 25px; left: 50px; right: 50px;
          height: 2px; background: rgba(255,255,255,0.1); z-index: 0;
        }

        .step { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; }
        .step-num {
          width: 50px; height: 50px; background: var(--btn-black);
          border: 2px solid rgba(255,255,255,0.2); border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; margin-bottom: 24px; font-size: 1.1rem;
          transition: border-color 0.3s;
        }
        .step:hover .step-num { border-color: white; background: white; color: black; }
        
        .step-title { font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; }
        .step-desc { font-size: 0.9rem; opacity: 0.6; line-height: 1.5; }

        /* --- CURRICULUM --- */
        .modules-section { padding: 100px 0; }
        .modules-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        
        .module-list {
          display: grid;
          gap: 20px;
        }
        .module-item {
          display: flex; align-items: center; gap: 20px;
          font-size: 1.15rem; font-weight: 600;
          padding: 24px; border: 1px solid var(--border-color);
          border-radius: 20px; background: white;
          transition: transform 0.2s;
        }
        .module-item:hover { transform: translateX(10px); border-color: var(--text-primary); }
        .module-icon {
          width: 40px; height: 40px; background: var(--bg-subtle);
          border-radius: 12px; display: flex; align-items: center; justify-content: center;
          color: var(--text-primary);
        }

        /* --- TESTIMONIALS --- */
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 120px;
        }
        .testi-card {
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 40px;
          background: white;
          display: flex; flex-direction: column; gap: 20px;
        }
        .stars { color: #f59e0b; display: flex; gap: 4px; }
        .quote { font-size: 1.05rem; line-height: 1.6; font-style: italic; color: var(--text-primary); }
        .author { font-size: 0.9rem; font-weight: 700; color: var(--text-secondary); margin-top: auto; }

        /* --- FORM SECTION --- */
        .apply-container {
          max-width: 900px;
          margin: 0 auto 120px auto;
          background: var(--bg-subtle);
          padding: 60px;
          border-radius: 40px;
          border: 1px solid var(--border-color);
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 32px;
        }
        .full-width { grid-column: span 2; }
        
        .input-group label {
          display: block; font-size: 0.85rem; font-weight: 700; 
          color: var(--text-secondary); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;
        }
        .input-field {
          width: 100%;
          padding: 16px 20px;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          font-family: 'Manrope', sans-serif;
          font-size: 1rem;
          background: white;
          color: var(--text-primary);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-field:focus { 
          outline: none; 
          border-color: var(--text-primary); 
          box-shadow: 0 0 0 4px rgba(15, 23, 42, 0.05); 
        }

        .submit-btn {
          width: 100%;
          background: var(--btn-black);
          color: white;
          padding: 20px;
          border-radius: 999px;
          font-size: 1.1rem;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: transform 0.1s;
        }
        .submit-btn:hover { transform: scale(1.01); }
        .submit-btn:active { transform: scale(0.99); }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-grid { grid-template-columns: 1fr; gap: 40px; }
          .hero-image-wrapper { height: 400px; order: -1; }
          .programs-grid { grid-template-columns: 1fr 1fr; }
          .modules-grid { grid-template-columns: 1fr; }
          .testimonials-grid { grid-template-columns: 1fr; }
          .workflow-steps { grid-template-columns: repeat(3, 1fr); gap: 40px; }
          .workflow-steps::before { display: none; }
        }
        @media (max-width: 640px) {
          .programs-grid { grid-template-columns: 1fr; }
          .form-grid { grid-template-columns: 1fr; }
          .full-width { grid-column: span 1; }
          .apply-container { padding: 30px 20px; }
          .workflow-section { padding: 60px 20px; border-radius: 24px; }
          .workflow-steps { grid-template-columns: 1fr; }
          .hero-content h1 { font-size: 2.8rem; }
          .stats-row { flex-wrap: wrap; gap: 24px; }
        }
      `}</style>

      {/* --- HEADER --- */}
      <header className="header">
        <div className="header-pill">MKS Internship Program 2025</div>
      </header>

      {/* --- HERO SECTION --- */}
      <div className="content-wrapper">
        <main className="hero-section">
          <div className="hero-grid animate-fade-up">
            
            <div className="hero-content">
              <div className="hero-badge">
                 <GraduationCap size={16} />
                 Careers & Training
              </div>
              <h1>
                Kickstart Your Career in <br/>
                Civil Engineering.
              </h1>
              <p>
                Join 500+ students who have transformed their careers with our project-based training. 
                Real sites, real drawings, real experience.
              </p>
              
              <div className="stats-row">
                <div className="stat"><h3>3+</h3><span>Years</span></div>
                <div className="stat"><h3>500+</h3><span>Alumni</span></div>
                <div className="stat"><h3>100%</h3><span>Practical</span></div>
              </div>

              <div className="btn-group">
                <Link href="#apply-form" className="primary-btn">
                  Apply Now <ArrowRight />
                </Link>
                <button className="secondary-btn">
                  Download Guide
                </button>
              </div>
            </div>

            <div className="hero-image-wrapper animate-fade-up delay-200">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200" alt="Students on site" />
              <div className="hero-overlay"></div>
            </div>

          </div>
        </main>

        {/* --- PROGRAMS SECTION --- */ }
        <section className="programs-section">
          <div className="section-header">
            <h2 className="section-title">Choose Your Path</h2>
            <p className="section-sub">Tailored programs designed to bridge the gap between academic theory and site reality.</p>
          </div>

          <div className="programs-grid">
            {programs.map((prog, index) => (
              <div key={index} className="program-card">
                <div>
                  <span className="prog-badge">{prog.duration}</span>
                  <h3 className="prog-title">{prog.title}</h3>
                  <p className="prog-focus">{prog.focus}</p>
                </div>
                <div className="prog-footer">
                  <span className="prog-target">{prog.target}</span>
                  <div className="arrow-circle">
                    <ArrowRight />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* --- WORKFLOW --- */}
      <section className="workflow-section">
        <div className="content-wrapper">
          <h2 className="section-title" style={{color:'white', marginBottom:'20px'}}>Your Journey with MKS</h2>
          <p style={{color:'rgba(255,255,255,0.7)', maxWidth:'600px', margin:'0 auto'}}>From application to certification, we guide you every step of the way.</p>
          
          <div className="workflow-steps">
            {workflow.map((step, i) => (
              <div key={i} className="step">
                <div className="step-num">{step.step}</div>
                <div className="step-title">{step.title}</div>
                <div className="step-desc">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CURRICULUM --- */}
      <div className="content-wrapper">
        <section className="modules-section">
          <div className="modules-grid">
            <div>
              <div className="hero-badge" style={{background:'#0f172a', color:'white', border:'none'}}>Curriculum</div>
              <h2 className="section-title" style={{textAlign:'left', marginBottom:'24px'}}>
                Practical Skills.<br/>Not Just Theory.
              </h2>
              <p className="section-sub" style={{textAlign:'left', margin:0, marginBottom:'40px'}}>
                Our curriculum is designed by industry experts to bridge the gap between academic knowledge and site reality. You will work on live project files.
              </p>
              
              <div style={{display:'flex', gap:'12px', flexWrap:'wrap'}}>
                  {['AutoCAD', 'Revit', 'Excel', 'Site Safety'].map(tag => (
                    <span key={tag} style={{padding:'8px 16px', background:'#f1f5f9', borderRadius:'8px', fontWeight:'600', fontSize:'0.9rem'}}>{tag}</span>
                  ))}
              </div>
            </div>
            
            <div className="module-list">
              {[
                "Planning & Architectural Drawings",
                "Structural Reinforcement Drafting",
                "Quantity Estimation & BOQ",
                "Site Execution Procedures",
                "Government Approval Process",
                "Vastu-Based Planning"
              ].map((mod, i) => (
                <div key={i} className="module-item">
                  <div className="module-icon"><CheckIcon /></div>
                  {mod}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- TESTIMONIALS --- */}
        <h2 className="section-title">Student Stories</h2>
        <div className="testimonials-grid">
          {[1, 2, 3].map((item) => (
            <div key={item} className="testi-card">
              <div className="stars">
                <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
              </div>
              <p className="quote">
                "The best part was the site visits. Understanding how drawings translate to reality changed my perspective completely. Highly recommend!"
              </p>
              <p className="author">Ramesh K. - Civil Engineering Student</p>
            </div>
          ))}
        </div>

        {/* --- APPLY FORM --- */}
        <div id="apply-form" className="apply-container">
          <div style={{textAlign:'center', marginBottom:'40px'}}>
            <h2 className="section-title" style={{marginBottom:'16px'}}>Start Your Journey</h2>
            <p className="section-sub">Fill out the form below. We will contact you regarding batch availability and fees.</p>
          </div>

          <form>
            <div className="form-grid">
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" className="input-field" placeholder="Enter your name" />
              </div>
              <div className="input-group">
                <label>Phone Number</label>
                <input type="tel" className="input-field" placeholder="+91 98765 43210" />
              </div>
              <div className="input-group full-width">
                <label>Email Address</label>
                <input type="email" className="input-field" placeholder="you@college.edu" />
              </div>
              <div className="input-group">
                <label>College / Location</label>
                <input type="text" className="input-field" placeholder="Ex: TCE Madurai" />
              </div>
              <div className="input-group">
                <label>Preferred Program</label>
                <select className="input-field">
                  <option>CAD Drafting (30 Days)</option>
                  <option>Rebar Detailing (45 Days)</option>
                  <option>Quantity Surveying (30 Days)</option>
                  <option>Site Supervision (15 Days)</option>
                </select>
              </div>
              <div className="input-group full-width">
                <label>Message / Queries</label>
                <textarea className="input-field" rows="4" placeholder="Tell us why you want to join..."></textarea>
              </div>
            </div>
            
            <div style={{textAlign:'center'}}>
              <button type="submit" className="submit-btn">
                Submit Application
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

// "use client";

// import React, { useState } from "react";

// // --- CUSTOM ENHANCED SVG ICONS ---
// const ArrowRight = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
// );

// const CheckIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
// );

// const StarIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
// );

// const GraduationCap = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
// );

// const BlueprintIcon = () => (
//   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/></svg>
// );

// export default function App() {
//   const [activeTab, setActiveTab] = useState("Civil");

//   // --- DATA ---
//   const programs = [
//     { title: "CAD Drafting", duration: "30 Days", focus: "AutoCAD, Plan Drafting, Submission Drawings", target: "Beginners" },
//     { title: "Rebar Detailing", duration: "45 Days", focus: "Reinforcement Drawings, BBS, Structural Layouts", target: "Structural Aspirants" },
//     { title: "Quantity Surveying", duration: "30 Days", focus: "BOQ, Costing, Estimation, Billing", target: "Site Engineers" },
//     { title: "Site Supervision", duration: "15 Days", focus: "Real-time Field Training, Quality Control", target: "Field Lovers" },
//   ];

//   const workflow = [
//     { step: "01", title: "Registration", desc: "Select your module and secure your spot." },
//     { step: "02", title: "Theory Mastery", desc: "Deep dive into technical standards." },
//     { step: "03", title: "Project Work", desc: "Execute live project blueprints." },
//     { step: "04", title: "Site Immersion", desc: "Observe real-world execution." },
//     { step: "05", title: "Certification", desc: "Receive your industry-valid license." },
//   ];

//   return (
//     <div className="main-wrapper">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

//         :root {
//           --brand-primary: #0f172a;
//           --brand-accent: #3b82f6;
//           --brand-soft: #eff6ff;
//           --text-main: #1e293b;
//           --text-muted: #64748b;
//           --border: #e2e8f0;
//           --glass: rgba(255, 255, 255, 0.7);
//         }

//         body {
//           margin: 0;
//           font-family: 'Manrope', sans-serif;
//           background-color: #ffffff;
//           color: var(--text-main);
//           overflow-x: hidden;
//         }

//         .main-wrapper {
//           width: 100%;
//           position: relative;
//         }

//         /* --- NAVIGATION --- */
//         .navbar {
//           position: fixed;
//           top: 0; width: 100%;
//           z-index: 1000;
//           display: flex;
//           justify-content: center;
//           padding: 20px 0;
//         }

//         .nav-inner {
//           background: var(--glass);
//           backdrop-filter: blur(15px);
//           border: 1px solid var(--border);
//           padding: 10px 30px;
//           border-radius: 100px;
//           display: flex;
//           align-items: center;
//           gap: 30px;
//           box-shadow: 0 10px 25px rgba(0,0,0,0.05);
//         }

//         .nav-logo { font-weight: 800; font-size: 1.1rem; letter-spacing: -0.5px; }

//         /* --- HERO --- */
//         .hero {
//           min-height: 100vh;
//           padding: 160px 5% 80px 5%;
//           background: 
//             radial-gradient(circle at 80% 20%, #e0f2fe 0%, transparent 40%),
//             radial-gradient(circle at 10% 80%, #f1f5f9 0%, transparent 30%);
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//         }

//         .hero-badge {
//           background: var(--brand-soft);
//           color: var(--brand-accent);
//           padding: 8px 16px;
//           border-radius: 50px;
//           font-weight: 700;
//           font-size: 0.85rem;
//           text-transform: uppercase;
//           margin-bottom: 25px;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }

//         .hero h1 {
//           font-size: clamp(3rem, 8vw, 5.5rem);
//           font-weight: 800;
//           line-height: 1;
//           letter-spacing: -3px;
//           margin: 0 0 30px 0;
//           max-width: 1100px;
//         }

//         .hero p {
//           font-size: 1.25rem;
//           color: var(--text-muted);
//           max-width: 700px;
//           line-height: 1.6;
//           margin-bottom: 45px;
//         }

//         .hero-actions { display: flex; gap: 15px; }

//         .btn {
//           padding: 18px 36px;
//           border-radius: 100px;
//           font-weight: 700;
//           font-size: 1rem;
//           cursor: pointer;
//           transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
//           text-decoration: none;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .btn-primary { background: var(--brand-primary); color: white; border: none; }
//         .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 15px 30px rgba(15,23,42,0.2); }

//         .btn-secondary { background: white; color: var(--brand-primary); border: 1px solid var(--border); }
//         .btn-secondary:hover { background: #f8fafc; }

//         /* --- STATS --- */
//         .stats-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 50px;
//           margin-top: 80px;
//           width: 100%;
//           max-width: 900px;
//         }

//         .stat-item h2 { font-size: 3rem; font-weight: 800; margin: 0; }
//         .stat-item span { font-weight: 600; color: var(--text-muted); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px; }

//         /* --- PROGRAMS --- */
//         .section-container {
//           max-width: 1300px;
//           margin: 0 auto;
//           padding: 100px 24px;
//         }

//         .section-title-box { text-align: center; margin-bottom: 70px; }
//         .section-title-box h2 { font-size: 3.5rem; font-weight: 800; letter-spacing: -1.5px; margin-bottom: 15px; }

//         .programs-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 25px;
//         }

//         .card {
//           background: #ffffff;
//           border: 1px solid var(--border);
//           border-radius: 32px;
//           padding: 40px;
//           transition: all 0.4s ease;
//           display: flex;
//           flex-direction: column;
//           position: relative;
//           overflow: hidden;
//         }

//         .card:hover {
//           border-color: var(--brand-primary);
//           box-shadow: 0 20px 40px rgba(0,0,0,0.06);
//           transform: translateY(-10px);
//         }

//         .card-tag {
//           font-size: 0.75rem;
//           font-weight: 800;
//           color: var(--brand-accent);
//           background: var(--brand-soft);
//           padding: 6px 12px;
//           border-radius: 8px;
//           width: fit-content;
//           margin-bottom: 25px;
//         }

//         .card h3 { font-size: 1.75rem; font-weight: 800; margin: 0 0 15px 0; }
//         .card p { font-size: 1rem; line-height: 1.6; color: var(--text-muted); margin-bottom: 30px; }

//         .card-footer {
//           margin-top: auto;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           padding-top: 25px;
//           border-top: 1px solid var(--border);
//         }

//         /* --- WORKFLOW --- */
//         .workflow-wrap {
//           background: var(--brand-primary);
//           color: white;
//           border-radius: 60px;
//           padding: 100px 60px;
//           margin: 50px 24px;
//         }

//         .workflow-grid {
//           display: grid;
//           grid-template-columns: repeat(5, 1fr);
//           gap: 30px;
//           margin-top: 60px;
//         }

//         .step-card {
//           display: flex;
//           flex-direction: column;
//           gap: 15px;
//         }

//         .step-num {
//           font-size: 3rem;
//           font-weight: 800;
//           opacity: 0.2;
//           font-family: serif;
//         }

//         .step-card h4 { font-size: 1.25rem; font-weight: 700; margin: 0; }
//         .step-card p { font-size: 0.95rem; opacity: 0.7; line-height: 1.6; margin: 0; }

//         /* --- CURRICULUM --- */
//         .curriculum-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 100px;
//           align-items: center;
//         }

//         .list-item {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           padding: 20px;
//           border-bottom: 1px solid var(--border);
//           font-weight: 700;
//           font-size: 1.1rem;
//         }

//         .list-icon {
//           background: var(--brand-soft);
//           color: var(--brand-accent);
//           width: 32px;
//           height: 32px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         /* --- FORM --- */
//         .apply-form {
//           background: #f8fafc;
//           border: 1px solid var(--border);
//           border-radius: 48px;
//           padding: 60px;
//           max-width: 1000px;
//           margin: 0 auto;
//         }

//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 25px;
//         }

//         .input-group { display: flex; flex-direction: column; gap: 8px; }
//         .input-group label { font-size: 0.85rem; font-weight: 800; text-transform: uppercase; opacity: 0.6; }

//         .form-control {
//           background: white;
//           border: 1px solid var(--border);
//           padding: 16px 20px;
//           border-radius: 16px;
//           font-family: inherit;
//           font-size: 1rem;
//           transition: all 0.2s;
//         }

//         .form-control:focus { outline: none; border-color: var(--brand-primary); box-shadow: 0 0 0 4px rgba(15,23,42,0.05); }

//         .full-width { grid-column: span 2; }

//         @media (max-width: 1024px) {
//           .workflow-grid { grid-template-columns: repeat(2, 1fr); }
//           .curriculum-grid { grid-template-columns: 1fr; gap: 50px; }
//           .hero h1 { font-size: 3.5rem; }
//         }

//         @media (max-width: 600px) {
//           .form-grid { grid-template-columns: 1fr; }
//           .full-width { grid-column: span 1; }
//           .stats-grid { grid-template-columns: 1fr; gap: 30px; }
//           .workflow-wrap { padding: 60px 30px; }
//           .apply-form { padding: 30px; }
//         }
//       `}</style>

//       {/* --- NAVBAR --- */}
//       <nav className="navbar">
//         <div className="nav-inner">
//           <div className="nav-logo">MKS INTERNSHIP</div>
//           <div style={{display:'flex', gap:'20px', fontSize:'0.9rem', fontWeight:'600'}}>
//             <a href="#programs" style={{textDecoration:'none', color:'inherit'}}>Programs</a>
//             <a href="#apply" style={{textDecoration:'none', color:'inherit'}}>Apply Now</a>
//           </div>
//         </div>
//       </nav>

//       {/* --- HERO SECTION --- */}
//       <header className="hero">
//         <div className="hero-badge">
//           <GraduationCap />
//           2025 Winter Cohort Now Open
//         </div>
//         <h1>Bridge the Gap Between <br/> Degree and Site Reality.</h1>
//         <p>
//           Master technical drawings, structural detailing, and site supervision through 
//           our rigorous project-based training modules.
//         </p>
//         <div className="hero-actions">
//           <a href="#apply" className="btn btn-primary">Start Application <ArrowRight /></a>
//           <a href="#programs" className="btn btn-secondary">Explore Modules</a>
//         </div>

//         <div className="stats-grid">
//           <div className="stat-item">
//             <h2>500+</h2>
//             <span>Alumni Trained</span>
//           </div>
//           <div className="stat-item">
//             <h2>12+</h2>
//             <span>Live Projects</span>
//           </div>
//           <div className="stat-item">
//             <h2>100%</h2>
//             <span>Practical Focus</span>
//           </div>
//         </div>
//       </header>

//       {/* --- PROGRAMS --- */}
//       <section id="programs" className="section-container">
//         <div className="section-title-box">
//           <div style={{display:'inline-flex', alignItems:'center', gap:10, marginBottom:10}}>
//              <BlueprintIcon />
//              <span style={{fontWeight:800, fontSize:'0.9rem', color: 'var(--brand-accent)'}}>TRAINING MODULES</span>
//           </div>
//           <h2>Specialized Pathways</h2>
//         </div>

//         <div className="programs-grid">
//           {programs.map((p, i) => (
//             <div key={i} className="card">
//               <span className="card-tag">{p.duration}</span>
//               <h3>{p.title}</h3>
//               <p>{p.focus}</p>
//               <div className="card-footer">
//                 <span style={{fontWeight:800, fontSize:'0.85rem'}}>{p.target}</span>
//                 <ArrowRight />
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- WORKFLOW --- */}
//       <section className="workflow-wrap">
//         <div style={{textAlign:'center'}}>
//           <h2 style={{fontSize:'3rem', fontWeight:800, margin:0}}>The MKS Blueprint</h2>
//           <p style={{opacity:0.6, marginTop:10}}>Our structured approach to turning students into professionals.</p>
//         </div>
//         <div className="workflow-grid">
//           {workflow.map((w, i) => (
//             <div key={i} className="step-card">
//               <span className="step-num">{w.step}</span>
//               <h4>{w.title}</h4>
//               <p>{w.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- CURRICULUM --- */}
//       <section className="section-container">
//         <div className="curriculum-grid">
//           <div>
//             <h2 style={{fontSize:'3.5rem', fontWeight:800, lineHeight:1.1, margin:'0 0 25px 0'}}>Skills You'll Master.</h2>
//             <p style={{color:'var(--text-muted)', fontSize:'1.1rem', marginBottom:40}}>
//               We don't teach software; we teach engineering standards through software. 
//               Our curriculum is updated monthly based on current site demands.
//             </p>
//             <div style={{display:'flex', gap:10}}>
//                <div style={{padding:'12px 20px', borderRadius:12, background:'var(--brand-soft)', fontWeight:700}}>AutoCAD</div>
//                <div style={{padding:'12px 20px', borderRadius:12, background:'var(--brand-soft)', fontWeight:700}}>MS Excel</div>
//                <div style={{padding:'12px 20px', borderRadius:12, background:'var(--brand-soft)', fontWeight:700}}>BBS Expert</div>
//             </div>
//           </div>
//           <div>
//             {[
//               "IS Code Standards & Compliance",
//               "Architectural Working Plans",
//               "BBS & Structural Reinforcement",
//               "BOQ & Tender Documents",
//               "Quality Control on Site",
//               "Govt Approval Drawings"
//             ].map((text, i) => (
//               <div key={i} className="list-item">
//                 <div className="list-icon"><CheckIcon /></div>
//                 {text}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- APPLY SECTION --- */}
//       <section id="apply" className="section-container">
//         <div className="apply-form">
//           <div style={{textAlign:'center', marginBottom:50}}>
//             <h2 style={{fontSize:'3rem', fontWeight:800, marginBottom:10}}>Enrollment Request</h2>
//             <p style={{color:'var(--text-muted)'}}>Submit your details for the upcoming Winter 2025 cohort selection.</p>
//           </div>
//           <form onSubmit={(e) => e.preventDefault()}>
//             <div className="form-grid">
//               <div className="input-group">
//                 <label>Full Name</label>
//                 <input type="text" className="form-control" placeholder="Ex. Rahul Sharma" />
//               </div>
//               <div className="input-group">
//                 <label>Phone Number</label>
//                 <input type="tel" className="form-control" placeholder="+91 00000 00000" />
//               </div>
//               <div className="input-group full-width">
//                 <label>College / Organization</label>
//                 <input type="text" className="form-control" placeholder="Institution Name" />
//               </div>
//               <div className="input-group">
//                 <label>Select Path</label>
//                 <select className="form-control">
//                   <option>CAD Drafting</option>
//                   <option>Rebar Detailing</option>
//                   <option>Quantity Surveying</option>
//                   <option>Site Supervision</option>
//                 </select>
//               </div>
//               <div className="input-group">
//                 <label>Email</label>
//                 <input type="email" className="form-control" placeholder="rahul@example.com" />
//               </div>
//               <div className="input-group full-width">
//                 <textarea className="form-control" rows="4" placeholder="Briefly describe your career goals..."></textarea>
//               </div>
//               <div className="full-width" style={{marginTop:20}}>
//                 <button className="btn btn-primary" style={{width:'100%', justifyContent:'center'}}>
//                    Submit Application
//                 </button>
//               </div>
//             </div>
//           </form>
//         </div>
//       </section>

//       <footer style={{textAlign:'center', padding:'40px 0', borderTop:'1px solid var(--border)', fontSize:'0.9rem', color:'var(--text-muted)'}}>
//          &copy; 2025 MKS Internship Program. All Rights Reserved.
//       </footer>
//     </div>
//   );
// }