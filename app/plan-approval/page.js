'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, 
  FileCheck, 
  Building2, 
  MapPin, 
  ArrowRight, 
  Download, 
  Clock, 
  ShieldCheck,
  Phone,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Home,
  Hammer,
  Factory,
  PenTool,
  MoveRight
} from 'lucide-react';

export default function PlanApprovalPage() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger animations on load
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const services = [
    { title: "Plan Drawing & Submission", desc: "Ensures all documents strictly meet local body rules and zoning regulations.", icon: <FileCheck className="w-8 h-8" /> },
    { title: "Vastu-Compliant Planning", desc: "Harmonizing ancient principles with modern architecture for client satisfaction.", icon: <CompassIcon className="w-8 h-8" /> },
    { title: "Online Portal Submission", desc: "We navigate the complex government online application portals for you.", icon: <GlobeIcon className="w-8 h-8" /> },
    { title: "Compliance Check", desc: "Rigorous pre-verification to drastically reduce rejection chances.", icon: <ShieldCheck className="w-8 h-8" /> },
    { title: "Tracking & Follow-Up", desc: "We chase the file through every department so you don't have to.", icon: <Clock className="w-8 h-8" /> },
    { title: "Final Delivery", desc: "Hard & soft copies delivered to your doorstep, ready for construction.", icon: <CheckCircle2 className="w-8 h-8" /> },
  ];

  const documents = [
    "Aadhar Card / ID Proof",
    "Land Document / Patta / Sale Deed",
    "Encumbrance Certificate (EC)",
    "Property Tax Receipt",
    "Field Measurement Book (FMB)",
    "Approval Layout Copy (If Available)",
    "Soil / Site Photos"
  ];

  const authorities = [
    { title: "Corporation", icon: <Building2 className="w-8 h-8" />, color: "bg-blue-50 text-blue-600" },
    { title: "Municipality", icon: <CityIcon className="w-8 h-8" />, color: "bg-emerald-50 text-emerald-600" },
    { title: "Panchayat", icon: <VillageIcon className="w-8 h-8" />, color: "bg-amber-50 text-amber-600" },
    { title: "DTCP / CMDA", icon: <MapIcon className="w-8 h-8" />, color: "bg-purple-50 text-purple-600" },
  ];

  const process = [
    { step: "01", title: "Consultation", desc: "Site details & requirements.", time: "1 Day" },
    { step: "02", title: "Planning", desc: "Vastu + Rule compliance.", time: "3-7 Days" },
    { step: "03", title: "Submission", desc: "Online/Offline application.", time: "1-3 Days" },
    { step: "04", title: "Review", desc: "Corrections & Liaison.", time: "7-21 Days" },
    { step: "05", title: "Approval", desc: "Final permit issued.", time: "Final" },
  ];

  const faqs = [
    { q: "How long does plan approval take?", a: "Usually 15–45 days depending on the zone (Corporation vs Panchayat) and building type." },
    { q: "Can you help if my application was rejected before?", a: "Yes. We review the rejection reasons, correct the drawings/documents, and reapply." },
    { q: "Is Vastu required for approval?", a: "No, it is not mandatory for government approval, but we include it if the client requests it." },
    { q: "Do I need to visit the government office?", a: "Optional. We handle the submission, tracking, and follow-ups. You may only need to sign final papers." },
  ];

  const clientTypes = [
    { icon: <Home size={24} />, label: "New Homes" },
    { icon: <Hammer size={24} />, label: "Renovation" },
    { icon: <Building2 size={24} />, label: "Commercial" },
    { icon: <Factory size={24} />, label: "Industrial" },
    { icon: <PenTool size={24} />, label: "Architects" },
  ];

  return (
    <div className="page-wrapper">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

        :root {
          --bg-white: #ffffff;
          --bg-slate: #f8fafc;
          --text-primary: #1e293b; /* Slate 800 */
          --text-secondary: #64748b; /* Slate 500 */
          --border-color: #e2e8f0;
          --btn-black: #0f172a; /* Slate 900 */
          --accent-blue: #3b82f6;
          --accent-green: #10b981;
          --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
          --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
          --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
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
        .page-wrapper {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow-x: hidden;
        }

        .container {
          width: 100%;
          max-width: 1280px;
          padding: 0 24px;
        }

        /* --- UTILITY CLASSES --- */
        .text-center { text-align: center; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .items-center { align-items: center; }
        .justify-center { justify-content: center; }
        .justify-between { justify-content: space-between; }
        .gap-2 { gap: 0.5rem; }
        .gap-4 { gap: 1rem; }
        .gap-6 { gap: 1.5rem; }
        .gap-8 { gap: 2rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mt-4 { margin-top: 1rem; }
        .mt-8 { margin-top: 2rem; }
        .w-full { width: 100%; }

        /* Animation Keyframes */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          opacity: 0; 
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }

        /* --- HERO SECTION --- */
        .hero-section {
          padding-top: 160px;
          padding-bottom: 100px;
          background: radial-gradient(circle at 50% 0%, #f1f5f9 0%, #ffffff 60%);
          width: 100%;
          text-align: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 20px;
          border: 1px solid var(--border-color);
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 32px;
          background: white;
          color: var(--text-secondary);
          box-shadow: var(--shadow-sm);
        }

        .hero-title {
          font-size: 4.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 24px;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        
        .hero-title span { 
          background: -webkit-linear-gradient(45deg, #2563eb, #4f46e5);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 700px;
          margin: 0 auto 40px auto;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 16px;
        }

        .primary-btn {
          background: var(--btn-black);
          color: white;
          padding: 18px 36px;
          border-radius: 999px;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: transform 0.2s, box-shadow 0.2s;
          font-size: 1rem;
        }
        .primary-btn:hover { 
          transform: translateY(-2px); 
          box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.3);
        }

        .secondary-btn {
          background: white;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
          padding: 18px 36px;
          border-radius: 999px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
          font-size: 1rem;
        }
        .secondary-btn:hover { 
          background: var(--bg-slate); 
          border-color: #cbd5e1;
        }

        /* --- CLIENT TYPES --- */
        .client-section {
          padding: 80px 0;
          border-bottom: 1px solid var(--border-color);
          width: 100%;
          background: white;
        }
        
        .section-title-center {
          text-align: center;
          font-size: 2.25rem;
          font-weight: 700;
          margin-bottom: 40px;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }

        .client-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 24px;
        }

        .client-card {
          background: var(--bg-slate);
          padding: 30px 20px;
          border-radius: 20px;
          text-align: center;
          transition: all 0.3s ease;
          border: 1px solid transparent;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .client-card:hover {
          background: white;
          border-color: var(--border-color);
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .client-icon-box {
          padding: 12px;
          background: white;
          border-radius: 50%;
          margin-bottom: 16px;
          color: var(--accent-blue);
          box-shadow: var(--shadow-sm);
        }
        .client-card:hover .client-icon-box {
          background: var(--btn-black);
          color: white;
        }
        
        .client-label { 
          font-weight: 600; 
          font-size: 0.95rem; 
          color: var(--text-primary);
        }

        /* --- WHAT WE HANDLE (SERVICES) --- */
        .services-section {
          padding: 100px 0;
          background: var(--bg-slate);
          width: 100%;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .service-card {
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 36px;
          background: white;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }
        .service-card:hover {
          border-color: var(--btn-black);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .service-icon {
          width: 56px;
          height: 56px;
          background: var(--bg-slate);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          margin-bottom: 24px;
          transition: background 0.3s, color 0.3s;
        }
        .service-card:hover .service-icon { 
          background: var(--btn-black); 
          color: white; 
        }

        .service-title { 
          font-size: 1.25rem; 
          font-weight: 700; 
          margin-bottom: 12px; 
          line-height: 1.3;
          color: var(--text-primary);
        }
        .service-desc { 
          font-size: 1rem; 
          color: var(--text-secondary); 
          line-height: 1.6; 
        }

        /* --- DOCS & AUTHORITIES --- */
        .docs-auth-section {
          padding: 100px 0;
          background: white;
          width: 100%;
        }

        .split-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }

        .list-header { 
          font-size: 1.8rem; 
          font-weight: 700; 
          margin-bottom: 32px;
          color: var(--text-primary);
        }

        .doc-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .doc-item {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 1rem;
          color: var(--text-primary);
          background: var(--bg-slate);
          padding: 18px 24px;
          border-radius: 16px;
          border: 1px solid transparent;
          font-weight: 500;
          transition: border-color 0.2s;
        }
        .doc-item:hover {
          border-color: var(--text-primary);
          background: white;
        }

        .auth-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .auth-card {
          padding: 32px;
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 16px;
          transition: transform 0.2s;
        }
        .auth-card:hover { transform: scale(1.02); }
        .auth-title { font-weight: 700; font-size: 1.1rem; color: var(--text-primary); }

        .download-btn {
          margin-top: 32px;
          width: 100%;
          background: white;
          border: 2px dashed var(--border-color);
          color: var(--text-secondary);
          padding: 18px;
          border-radius: 16px;
          font-weight: 600;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 1rem;
        }
        .download-btn:hover { 
          border-color: var(--btn-black); 
          color: var(--btn-black); 
          background: var(--bg-slate);
        }

        /* --- PROCESS TIMELINE --- */
        .process-section {
          padding: 120px 0;
          background: var(--btn-black);
          color: white;
          width: 100%;
        }
        
        .timeline-header {
          text-align: center;
          margin-bottom: 80px;
        }
        .timeline-header h2 { font-size: 2.5rem; font-weight: 700; color: white; margin-bottom: 16px; }
        .timeline-header p { color: rgba(255,255,255,0.6); font-size: 1.1rem; }

        .timeline {
          display: flex;
          justify-content: space-between;
          position: relative;
        }
        .timeline::before {
          content: ''; position: absolute; top: 24px; left: 60px; right: 60px;
          height: 2px; background: rgba(255,255,255,0.2); z-index: 0;
        }

        .time-step {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 200px;
          text-align: center;
        }

        .step-circle {
          width: 50px; height: 50px; background: var(--btn-black);
          color: white; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; margin-bottom: 24px; font-size: 1.2rem;
          border: 4px solid var(--accent-blue);
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
        }

        .step-title { font-weight: 700; font-size: 1.1rem; margin-bottom: 8px; color: white; }
        .step-desc { font-size: 0.9rem; color: rgba(255,255,255,0.6); line-height: 1.5; margin-bottom: 12px; }
        .step-time { 
          font-size: 0.75rem; font-weight: 700; 
          color: var(--btn-black); background: white; 
          padding: 4px 12px; border-radius: 999px;
          display: inline-block;
        }

        /* --- FORM & FAQ --- */
        .contact-section {
          padding: 100px 0;
          background: var(--bg-slate);
          width: 100%;
        }

        .bottom-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 80px;
        }

        .form-card {
          background: white;
          padding: 50px;
          border-radius: 32px;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border-color);
        }

        .form-title { font-size: 2rem; font-weight: 700; margin-bottom: 12px; color: var(--text-primary); }
        .form-sub { color: var(--text-secondary); margin-bottom: 32px; font-size: 1.05rem; }

        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        
        .input-light {
          width: 100%; padding: 16px 20px; border-radius: 12px; border: 1px solid var(--border-color);
          background: var(--bg-slate); color: var(--text-primary); font-size: 1rem;
          outline: none; transition: border-color 0.2s, box-shadow 0.2s;
          font-family: 'Manrope', sans-serif;
        }
        .input-light:focus { 
          border-color: var(--btn-black); 
          box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.1); 
        }
        
        .submit-black {
          width: 100%; background: var(--btn-black); color: white; padding: 18px;
          border-radius: 999px; font-weight: 700; font-size: 1.1rem; border: none; cursor: pointer;
          transition: transform 0.2s;
          margin-top: 10px;
        }
        .submit-black:hover { transform: scale(1.02); }

        /* FAQ Styling */
        .faq-item {
          border-bottom: 1px solid var(--border-color);
          padding: 24px 0;
        }
        .faq-q {
          display: flex; justify-content: space-between; align-items: center;
          font-size: 1.1rem; font-weight: 700; cursor: pointer; color: var(--text-primary);
        }
        .faq-a {
          margin-top: 16px; font-size: 1rem; color: var(--text-secondary); line-height: 1.6;
          padding-right: 20px;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .client-grid { grid-template-columns: repeat(3, 1fr); }
          .services-grid { grid-template-columns: repeat(2, 1fr); }
          .split-grid { grid-template-columns: 1fr; gap: 60px; }
          .bottom-grid { grid-template-columns: 1fr; }
          .timeline { flex-direction: column; gap: 40px; align-items: flex-start; margin-top: 40px; }
          .timeline::before { width: 2px; height: 100%; left: 24px; top: 0; }
          .time-step { flex-direction: row; width: 100%; gap: 24px; text-align: left; }
          .step-circle { margin-bottom: 0; flex-shrink: 0; }
          .step-content { flex: 1; align-items: flex-start; display: flex; flex-direction: column; }
          .hero-title { font-size: 3.5rem; }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 2.8rem; }
          .client-grid { grid-template-columns: repeat(2, 1fr); }
          .services-grid { grid-template-columns: 1fr; }
          .hero-actions { flex-direction: column; }
          .form-card { padding: 30px; }
          .form-row { grid-template-columns: 1fr; }
          .auth-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* --- HERO --- */}
      <section className="hero-section">
        <div className="container">
          <div className={`hero-badge ${isVisible ? 'animate-fade-up' : ''}`}>
             <ShieldCheck size={16} />
             Hassle-Free Approvals
          </div>
          <h1 className={`hero-title ${isVisible ? 'animate-fade-up delay-100' : ''}`}>
            Building Plan Approval for <br/>
            <span>Corp, Panchayat & Municipality.</span>
          </h1>
          <p className={`hero-subtitle ${isVisible ? 'animate-fade-up delay-200' : ''}`}>
            From Drawing to Approval — We Handle Everything. Submit Plans. Follow Regulations. Get Approval Faster.
          </p>
          
          <div className={`hero-actions ${isVisible ? 'animate-fade-up delay-300' : ''}`}>
            <Link href="#contact" className="primary-btn">
              Request Consultation <ArrowRight size={18} />
            </Link>
            <button className="secondary-btn">
              <Phone size={18} /> Call / WhatsApp Now
            </button>
          </div>
        </div>
      </section>

      {/* --- WHO IT'S FOR --- */}
      <section className="client-section">
        <div className="container">
          <h2 className="section-title-center">Who This Service Is For</h2>
          <div className="client-grid">
            {clientTypes.map((client, i) => (
              <div key={i} className="client-card">
                <div className="client-icon-box">{client.icon}</div>
                <p className="client-label">{client.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES CHECKLIST --- */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title-center">What We Handle For You</h2>
          <div className="services-grid">
            {services.map((svc, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">{svc.icon}</div>
                <h3 className="service-title">{svc.title}</h3>
                <p className="service-desc">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DOCS & AUTHORITY --- */}
      <section className="docs-auth-section">
        <div className="container">
          <div className="split-grid">
            
            {/* Documents List */}
            <div>
              <h3 className="list-header">Required Documents</h3>
              <ul className="doc-list">
                {documents.map((doc, i) => (
                  <li key={i} className="doc-item">
                    <CheckCircle2 size={20} color="#10b981" /> {doc}
                  </li>
                ))}
              </ul>
              <button className="download-btn">
                <Download size={20} /> Download Checklist PDF
              </button>
            </div>

            {/* Authorities Grid */}
            <div>
               <h3 className="list-header">Applicable Authorities</h3>
               <div className="auth-grid">
                 {authorities.map((auth, i) => (
                   <div key={i} className={`auth-card ${auth.color}`}>
                     <div>{auth.icon}</div>
                     <span className="auth-title">{auth.title}</span>
                   </div>
                 ))}
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- PROCESS TIMELINE --- */}
      <section className="process-section">
        <div className="container">
          <div className="timeline-header">
             <h2>Approval Process Timeline</h2>
             <p>A transparent, step-by-step roadmap to your building permit.</p>
          </div>
          
          <div className="timeline">
            {process.map((p, i) => (
              <div key={i} className="time-step">
                <div className="step-circle">{p.step}</div>
                <div className="step-content">
                  <h4 className="step-title">{p.title}</h4>
                  <p className="step-desc">{p.desc}</p>
                  <span className="step-time">{p.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT & FAQ --- */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="bottom-grid">
            
            {/* Contact Form */}
            <div className="form-card">
              <h2 className="form-title">Start Your Approval</h2>
              <p className="form-sub">Get a free eligibility check and cost estimate.</p>
              <form>
                <div className="form-row">
                  <input type="text" placeholder="Your Name" className="input-light" />
                  <input type="tel" placeholder="Phone Number" className="input-light" />
                </div>
                <div className="form-row">
                  <input type="email" placeholder="Email Address" className="input-light" />
                  <input type="text" placeholder="Site Location" className="input-light" />
                </div>
                <div className="form-row">
                  <select className="input-light">
                    <option>Building Type...</option>
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Industrial</option>
                  </select>
                  <select className="input-light">
                     <option>Authority...</option>
                     <option>Corporation</option>
                     <option>Municipality</option>
                     <option>Panchayat</option>
                  </select>
                </div>
                <textarea className="input-light" rows="4" style={{marginBottom: '20px'}} placeholder="Describe your project..."></textarea>
                <button className="submit-black">Request Approval Support</button>
              </form>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="list-header" style={{marginBottom: '30px'}}>Common Questions</h3>
              <div>
                {faqs.map((faq, i) => (
                  <div key={i} className="faq-item">
                    <div className="faq-q" onClick={() => toggleFaq(i)}>
                      {faq.q}
                      {activeFaq === i ? <ChevronUp size={20} color="#3b82f6" /> : <ChevronDown size={20} color="#94a3b8" />}
                    </div>
                    {activeFaq === i && <p className="faq-a">{faq.a}</p>}
                  </div>
                ))}
              </div>
              
              <div className="hero-badge" style={{marginTop: '40px', background: '#f0fdf4', borderColor: '#bbf7d0', color: '#16a34a', boxShadow: 'none'}}>
                 <CheckCircle2 size={16} /> 500+ Successful Approvals
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

// --- ICON COMPONENTS ---
const CompassIcon = (props) => (<svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>);
const GlobeIcon = (props) => (<svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>);
const CityIcon = (props) => (<svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v8"/></svg>);
const VillageIcon = (props) => (<svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h20M12 2L2 10v10h8v-6h4v6h8V10L12 2z"/></svg>);
const MapIcon = (props) => (<svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>);

//it has the fixed if i scroll left will be fixed and the right one will be scrolling

// "use client";

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { 
//   FileCheck, 
//   Stamp, 
//   Building2, 
//   LandPlot, 
//   ScrollText, 
//   CheckCircle2, 
//   ArrowRight, 
//   ShieldCheck,
//   Clock,
//   MapPin,
//   FileText,
//   ChevronDown
// } from "lucide-react";

// // --- THEME CONFIGURATION ---
// const theme = {
//   navy: '#1a1a1a',
//   gold: '#C5A386',
//   white: '#ffffff',
//   cream: '#FDFCFB',
//   gray: '#f4f4f4',
//   border: '#e0e0e0',
//   fontEditorial: "'Playfair Display', serif",
//   fontMain: "'Manrope', sans-serif",
// };

// // --- COMPONENT: SPINNING BADGE ---
// const ApprovalBadge = () => {
//   return (
//     <div className="badge-wrap">
//       <style>{`
//         .badge-wrap { position: relative; width: 140px; height: 140px; display: flex; justify-content: center; align-items: center; margin: 0 auto 30px; }
//         .spin-text { position: absolute; width: 100%; height: 100%; animation: spin 15s linear infinite; }
//         .spin-text span { position: absolute; left: 50%; transform-origin: 0 70px; font-weight: 800; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: ${theme.gold}; }
//         .badge-center { width: 55px; height: 55px; background: ${theme.navy}; border-radius: 50%; display: grid; place-items: center; color: white; position: relative; z-index: 2; box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
//         @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
//       `}</style>
//       <div className="spin-text">
//         {"DTCP * CMDA * RERA * APPROVED * ".split("").map((char, i) => (
//           <span key={i} style={{ transform: `rotate(${i * 10.5}deg)` }}>{char}</span>
//         ))}
//       </div>
//       <div className="badge-center"><Stamp size={24} /></div>
//     </div>
//   );
// };

// // --- COMPONENT: ACCORDION CHECKLIST ---
// const DocItem = ({ title, items, isOpen, onClick }) => {
//   return (
//     <motion.div 
//       className="doc-card"
//       initial={false}
//       animate={{ backgroundColor: isOpen ? theme.navy : theme.white, color: isOpen ? theme.white : theme.navy }}
//       onClick={onClick}
//     >
//       <div className="doc-header">
//         <h4 style={{ fontSize: '18px', fontWeight: 600 }}>{title}</h4>
//         <ChevronDown 
//           size={20} 
//           style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} 
//           color={isOpen ? theme.gold : theme.navy} 
//         />
//       </div>
//       <motion.div 
//         initial={{ height: 0, opacity: 0 }}
//         animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
//         transition={{ duration: 0.3 }}
//         style={{ overflow: 'hidden' }}
//       >
//         <ul className="doc-list">
//           {items.map((item, i) => (
//             <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px', fontSize: '14px', opacity: 0.8 }}>
//               <div style={{ width: '6px', height: '6px', background: theme.gold, borderRadius: '50%' }}></div>
//               {item}
//             </li>
//           ))}
//         </ul>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default function PlanApprovalPage() {
//   const [openDoc, setOpenDoc] = useState(0);

//   const fadeUp = {
//     initial: { opacity: 0, y: 30 },
//     whileInView: { opacity: 1, y: 0 },
//     transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
//     viewport: { once: true },
//   };

//   return (
//     <main className="plan-approval-container">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Manrope:wght@300;400;500;600;700;800&display=swap');

//         * { margin: 0; padding: 0; box-sizing: border-box; }
//         body { background-color: ${theme.white}; color: ${theme.navy}; font-family: ${theme.fontMain}; overflow-x: hidden; }

//         /* --- LAYOUT UTILS --- */
//         .section-pad { padding: 120px 8%; }
//         .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
//         .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }

//         /* --- HERO SECTION --- */
//         .hero { 
//           text-align: center; padding: 140px 20px 80px; 
//           background: linear-gradient(to bottom, ${theme.cream} 0%, #fff 100%);
//           position: relative;
//         }
//         .hero-title { 
//           font-family: ${theme.fontEditorial}; font-size: clamp(3.5rem, 8vw, 6rem); 
//           line-height: 1; margin-bottom: 30px; letter-spacing: -1px;
//         }
//         .hero-desc {
//           max-width: 650px; margin: 0 auto 40px; color: #666; font-size: 1.1rem; line-height: 1.7;
//         }

//         /* --- STATS BAR --- */
//         .stats-bar {
//           background: ${theme.navy}; color: white; padding: 60px 8%; margin: 0 4% 100px;
//           border-radius: 20px; display: flex; justify-content: space-between; align-items: center;
//         }
//         .stat-item { text-align: center; border-right: 1px solid rgba(255,255,255,0.1); width: 100%; }
//         .stat-item:last-child { border: none; }
//         .stat-val { font-size: 3rem; font-weight: 700; color: ${theme.gold}; display: block; line-height: 1; }
//         .stat-label { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; opacity: 0.7; margin-top: 10px; }

//         /* --- SERVICES CARDS --- */
//         .service-card {
//           padding: 40px; border: 1px solid ${theme.border}; border-radius: 20px;
//           background: white; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
//           position: relative; overflow: hidden;
//         }
//         .service-card:hover { 
//           transform: translateY(-10px); border-color: ${theme.gold}; 
//           box-shadow: 0 20px 40px rgba(0,0,0,0.05);
//         }
//         .icon-circle {
//           width: 60px; height: 60px; background: ${theme.cream}; border-radius: 15px;
//           display: flex; align-items: center; justify-content: center; margin-bottom: 25px;
//           color: ${theme.navy}; transition: 0.3s;
//         }
//         .service-card:hover .icon-circle { background: ${theme.navy}; color: ${theme.gold}; }

//         /* --- PROCESS TIMELINE --- */
//         .timeline-section { background: ${theme.cream}; padding: 120px 8%; text-align: center; }
//         .step-grid { 
//           display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 60px; 
//           position: relative;
//         }
//         .step-line {
//           position: absolute; top: 30px; left: 10%; right: 10%; height: 1px; 
//           background: ${theme.border}; z-index: 0;
//         }
//         .step-card { 
//           background: white; padding: 30px 20px; border-radius: 15px; position: relative; z-index: 1; 
//           border: 1px solid transparent; transition: 0.3s;
//         }
//         .step-card:hover { border-color: ${theme.gold}; transform: scale(1.05); }
//         .step-num { 
//           background: ${theme.navy}; color: ${theme.gold}; width: 30px; height: 30px; 
//           border-radius: 50%; display: flex; align-items: center; justify-content: center; 
//           font-weight: 700; margin: 0 auto 20px; font-size: 12px;
//         }

//         /* --- DOCS ACCORDION --- */
//         .docs-section { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: flex-start; }
//         .doc-card {
//           padding: 25px 30px; border: 1px solid ${theme.border}; border-radius: 15px;
//           margin-bottom: 15px; cursor: pointer; transition: 0.3s;
//         }
//         .doc-header { display: flex; justify-content: space-between; align-items: center; }
//         .doc-list { padding-top: 20px; list-style: none; }

//         /* --- CTA --- */
//         .cta-box {
//           background: ${theme.navy}; color: white; text-align: center; padding: 80px 20px;
//           margin: 0 4% 80px; border-radius: 30px;
//         }
//         .gold-btn {
//           background: ${theme.gold}; color: white; padding: 18px 45px; border-radius: 50px;
//           border: none; font-weight: 700; font-size: 1rem; cursor: pointer; margin-top: 30px;
//           display: inline-flex; align-items: center; gap: 10px; transition: 0.3s;
//         }
//         .gold-btn:hover { transform: scale(1.05); background: white; color: ${theme.navy}; }

//         @media (max-width: 1024px) {
//           .grid-3, .grid-2, .stats-bar { grid-template-columns: 1fr; display: grid; gap: 40px; }
//           .step-grid { grid-template-columns: 1fr; gap: 30px; }
//           .step-line { display: none; }
//           .stat-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 20px; }
//           .docs-section { grid-template-columns: 1fr; }
//         }
//       `}</style>

//       {/* 1. HERO SECTION */}
//       <section className="hero">
//         <motion.div {...fadeUp}>
//           <ApprovalBadge />
//           <h1 className="hero-title">
//             Navigating Bureaucracy <br/> 
//             <span style={{ fontFamily: theme.fontMain, fontWeight: 300, fontStyle: 'italic', fontSize: '0.6em' }}>with</span> 
//             Engineering Precision
//           </h1>
//           <p className="hero-desc">
//             Secure your DTCP, CMDA, and RERA approvals seamlessly. We handle the complex 
//             regulatory landscape so you can focus on building your landmark.
//           </p>
//           <button className="gold-btn" style={{ marginTop: 0 }}>
//             Start Approval Process <ArrowRight size={20} />
//           </button>
//         </motion.div>
//       </section>

//       {/* 2. STATS BAR */}
//       <motion.div className="stats-bar" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
//         <div className="stat-item">
//           <span className="stat-val">100%</span>
//           <span className="stat-label">Compliance Rate</span>
//         </div>
//         <div className="stat-item">
//           <span className="stat-val">560+</span>
//           <span className="stat-label">Plans Approved</span>
//         </div>
//         <div className="stat-item">
//           <span className="stat-val">2X</span>
//           <span className="stat-label">Faster Processing</span>
//         </div>
//       </motion.div>

//       {/* 3. APPROVAL SERVICES (Grid) */}
//       <section className="section-pad">
//         <div style={{ textAlign: 'center', marginBottom: '60px' }}>
//           <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '48px', marginBottom: '15px' }}>Regulatory Services</h2>
//           <p style={{ color: '#666' }}>Comprehensive liaison solutions for all building types.</p>
//         </div>

//         <div className="grid-3">
//           {[
//             { title: "DTCP Approval", icon: <LandPlot size={28} />, desc: "Layout regularization and plot subdivision approvals for residential developments." },
//             { title: "CMDA Clearance", icon: <Building2 size={28} />, desc: "High-rise and commercial building planning permissions within metropolitan limits." },
//             { title: "Structural Stability", icon: <ShieldCheck size={28} />, desc: "Certified stability certificates (Form A, B, C) for existing and new structures." },
//             { title: "RERA Registration", icon: <Stamp size={28} />, desc: "End-to-end documentation for project registration under Real Estate Regulatory Authority." },
//             { title: "Panchayat/Local Body", icon: <MapPin size={28} />, desc: "Liaison with local bodies for residential building plan permits." },
//             { title: "Patta & EC Services", icon: <FileText size={28} />, desc: "Legal verification and procurement of Encumbrance Certificates and Patta transfers." }
//           ].map((service, i) => (
//             <motion.div 
//               key={i} 
//               className="service-card"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.1 }}
//             >
//               <div className="icon-circle">{service.icon}</div>
//               <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>{service.title}</h3>
//               <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>{service.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* 4. PROCESS TIMELINE */}
//       <section className="timeline-section">
//         <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '42px', marginBottom: '20px' }}>The Approval Roadmap</h2>
//         <div className="step-grid">
//           <div className="step-line"></div>
//           {[
//             { title: "Doc Verification", icon: <FileCheck size={20}/>, desc: "Initial scrutiny of land documents and layout feasibility." },
//             { title: "Drawing & Submission", icon: <ScrollText size={20}/>, desc: "Preparation of blueprints as per regulatory bylaws." },
//             { title: "Department Liaison", icon: <Stamp size={20}/>, desc: "Follow-ups with inspectors and regulatory officers." },
//             { title: "Final Order", icon: <Stamp size={20}/>, desc: "Receipt of approved plan copy and permit order." }
//           ].map((step, i) => (
//             <motion.div 
//               key={i} 
//               className="step-card"
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ delay: i * 0.2 }}
//             >
//               <div className="step-num">{i + 1}</div>
//               <div style={{ color: theme.gold, marginBottom: '15px', display: 'flex', justifyContent: 'center' }}>{step.icon}</div>
//               <h4 style={{ fontWeight: 700, marginBottom: '10px' }}>{step.title}</h4>
//               <p style={{ fontSize: '12px', color: '#666' }}>{step.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* 5. DOCUMENTS CHECKLIST (Interactive) */}
//       <section className="section-pad docs-section">
//         <div style={{ position: 'sticky', top: '100px' }}>
//           <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '48px', marginBottom: '20px', lineHeight: 1.1 }}>
//             Mandatory <br/> Documents
//           </h2>
//           <p style={{ color: '#666', marginBottom: '30px', fontSize: '1.1rem' }}>
//             Ensure a hassle-free approval process by having these documents ready. 
//             Select your category to view the checklist.
//           </p>
//           <div style={{ display: 'flex', gap: '15px', alignItems: 'center', fontWeight: 600 }}>
//             <div style={{ width: '40px', height: '40px', background: theme.gold, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
//               <Clock size={20} />
//             </div>
//             <span>Processing Time: 30 - 45 Days</span>
//           </div>
//         </div>

//         <div>
//           {[
//             { title: "DTCP / Layout Approval", items: ["Sale Deed / Parent Document", "Patta / Chitta / Adangal", "FMB Sketch", "Topo Plan", "Encumbrance Certificate (13 Years)"] },
//             { title: "Building Plan Approval", items: ["Approved Land Layout Copy", "Structural Stability Certificate", "Rainwater Harvesting Plan", "NOC from Fire Department (if applicable)", "Architectural Drawings (Blueprints)"] },
//             { title: "Commercial / High Rise", items: ["Soil Test Report", "Traffic Analysis Report", "Sewage Treatment Plan", "Solar Panel Provision", "Environmental Clearance"] }
//           ].map((doc, i) => (
//             <DocItem 
//               key={i} 
//               title={doc.title} 
//               items={doc.items} 
//               isOpen={openDoc === i} 
//               onClick={() => setOpenDoc(i === openDoc ? -1 : i)} 
//             />
//           ))}
//         </div>
//       </section>

//       {/* 6. CTA */}
//       <motion.section className="cta-box" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
//         <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '3.5rem', marginBottom: '20px' }}>Ready to Break Ground?</h2>
//         <p style={{ opacity: 0.8, maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
//           Don't let paperwork delay your project. Let MKS Consultant handle the approvals while you focus on execution.
//         </p>
//         <button className="gold-btn">
//           Get a Consultation <ArrowRight size={20} />
//         </button>
//       </motion.section>

//       {/* 7. FOOTER (MKS Standard) */}
//       <footer style={{ background: theme.navy, color: 'white', padding: '80px 8% 40px' }}>
//         <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '40px', marginBottom: '60px' }}>
//           <div>
//             <h2 style={{ fontFamily: theme.fontEditorial, fontSize: '32px', marginBottom: '20px' }}>MKS Consultant</h2>
//             <p style={{ opacity: 0.6, fontSize: '14px', lineHeight: 1.6 }}>
//               Professional Civil Engineering & Architectural Consulting Firm based in Madurai.
//             </p>
//           </div>
//           <div>
//             <h4 style={{ color: theme.gold, fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '20px' }}>Services</h4>
//             <ul style={{ listStyle: 'none', fontSize: '14px', lineHeight: '2.5', opacity: 0.7 }}>
//               <li>Plan Approval</li>
//               <li>Structural Design</li>
//               <li>Vastu Consultation</li>
//               <li>Project Management</li>
//             </ul>
//           </div>
//           <div>
//             <h4 style={{ color: theme.gold, fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '20px' }}>Contact</h4>
//             <p style={{ display: 'flex', gap: '10px', fontSize: '14px', opacity: 0.7, marginBottom: '10px' }}><MapPin size={16} /> Madurai, Tamil Nadu</p>
//             <p style={{ display: 'flex', gap: '10px', fontSize: '14px', opacity: 0.7 }}><MapPin size={16} /> +91 98765 43210</p>
//           </div>
//         </div>
//         <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px', textAlign: 'center', fontSize: '11px', opacity: 0.4 }}>
//           © 2025 MKS CONSULTANT. ALL RIGHTS RESERVED.
//         </div>
//       </footer>
//     </main>
//   );
// }