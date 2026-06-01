"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Chrome,
  User,
  Compass,
  Ruler,
  Building2,
  CheckCircle2,
  ShieldCheck,
  MapPin
} from 'lucide-react';

export default function MKSSignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const containerStagger = {
    animate: { transition: { staggerChildren: 0.05 } }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.6, 0.05, 0.01, 0.9] }
  };

  return (
    <main className="signup-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Italiana&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        :root {
          --noir: #0a0a0a;
          --cream: #fdfcfb;
          --gold: #C5A386;
          --mint: #a3d1c6;
          --font-main: 'Plus Jakarta Sans', sans-serif;
          --font-serif: 'Italiana', serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body, html {
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          background-color: var(--cream);
          font-family: var(--font-main);
          color: var(--noir);
        }

        .signup-wrapper {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
        }

        /* --- Left Side: MKS Visual Identity --- */
        .brand-side {
          position: relative;
          background: url('https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=2000&auto=format&fit=crop') center/cover no-repeat;
          color: white;
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }

        .brand-side::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.4));
          z-index: 1;
        }

        .brand-logo {
          font-family: var(--font-serif);
          font-size: 28px;
          letter-spacing: 4px;
          text-decoration: none;
          color: white;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .perks-container { z-index: 2; position: relative; }
        .perks-container h2 {
          font-family: var(--font-serif);
          font-size: 42px;
          line-height: 1.1;
          margin-bottom: 25px;
          color: var(--gold);
        }

        .perk-row {
          display: flex;
          gap: 15px;
          margin-bottom: 12px;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          padding: 18px;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.15);
        }
        .perk-icon-box {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(255,255,255,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          flex-shrink: 0;
        }
        .perk-text h4 { font-size: 14px; font-weight: 700; margin-bottom: 2px; text-transform: uppercase; letter-spacing: 1px; }
        .perk-text p { font-size: 12px; opacity: 0.8; line-height: 1.4; }

        .copyright { font-size: 10px; font-weight: 700; opacity: 0.5; z-index: 2; letter-spacing: 2px; }

        /* --- Right Side: Registration Form --- */
        .form-side {
          background: white;
          padding: 0 12%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          height: 100vh;
        }

        .login-link {
          position: absolute;
          top: 30px;
          right: 40px;
          font-size: 12px;
          font-weight: 700;
        }
        .login-link a { color: var(--gold); text-decoration: none; border-bottom: 1.5px solid var(--gold); }

        .form-header { margin-bottom: 30px; }
        .form-header h1 { font-family: var(--font-serif); font-size: 40px; margin-bottom: 6px; }
        .form-header p { color: #666; font-size: 14px; font-weight: 500; }

        .input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px; }
        .input-group { margin-bottom: 15px; }
        .label { display: block; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px; color: #999; }
        
        .field-wrap {
          display: flex; align-items: center; border: 1.5px solid #f2f2f2; border-radius: 12px;
          padding: 0 16px; height: 52px; transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .field-wrap:focus-within { border-color: var(--noir); background: #fafafa; }
        .field-wrap input {
          border: none; outline: none; background: transparent; width: 100%;
          font-size: 14px; font-weight: 600; margin-left: 10px;
        }

        .strength-bar { height: 3px; background: #eee; border-radius: 2px; margin-top: 8px; overflow: hidden; }
        .strength-fill { height: 100%; transition: 0.5s; }

        .match-indicator { font-size: 11px; font-weight: 700; margin-top: 6px; display: flex; align-items: center; gap: 5px; }

        .btn-join {
          width: 100%; height: 56px; background: var(--noir); color: white;
          border: none; border-radius: 50px; font-weight: 800; font-size: 13px;
          text-transform: uppercase; letter-spacing: 3px; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 12px;
          transition: 0.3s;
        }
        .btn-join:hover { background: #222; transform: translateY(-1px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }

        .divider { display: flex; align-items: center; gap: 15px; margin: 25px 0; color: #ccc; font-size: 10px; font-weight: 800; text-transform: uppercase; }
        .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: #eee; }

        @media (max-width: 1024px) {
          .signup-wrapper { grid-template-columns: 1fr; }
          .brand-side { display: none; }
          .form-side { padding: 40px 20px; }
        }
      `}</style>

      {/* --- Left Column: Architectural Excellence --- */}
      <section className="brand-side">
        <Link href="/" className="brand-logo">
          <Building2 size={26} color="var(--gold)" /> MKS CONSULTANT
        </Link>

        <motion.div 
          className="perks-container"
          variants={containerStagger}
          initial="initial"
          animate="animate"
        >
          <motion.h2 variants={fadeInUp}>Turning Ideas <br/>into Landmarks</motion.h2>
          
          <motion.div className="perk-row" variants={fadeInUp}>
            <div className="perk-icon-box"><Compass size={18} /></div>
            <div className="perk-text">
              <h4>Planning & Approvals</h4>
              <p>Specialized Vastu-compliant building plans and legal approvals.</p>
            </div>
          </motion.div>

          <motion.div className="perk-row" variants={fadeInUp}>
            <div className="perk-icon-box"><Ruler size={18} /></div>
            <div className="perk-text">
              <h4>560+ Landmarks</h4>
              <p>A track record of structural integrity and aesthetic excellence.</p>
            </div>
          </motion.div>

          <motion.div className="perk-row" variants={fadeInUp}>
            <div className="perk-icon-box"><CheckCircle2 size={18} /></div>
            <div className="perk-text">
              <h4>Expert Execution</h4>
              <p>Architecture and structural detailing since its inception in 2012.</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="copyright">
          © 2025 MKS CONSULTANT | MADURAI
        </div>
      </section>

      {/* --- Right Column: Precision Form --- */}
      <section className="form-side">
        <div className="login-link">
          Existing Client? <Link href="/login">Sign In</Link>
        </div>

        <motion.div 
          className="form-container"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
        >
          <div className="form-header">
            <h1>Create Account</h1>
            <p>Connect with Srinivasan M K’s collective of engineering innovators.</p>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();

              // @ts-ignore
              const firstName = e.target.firstName.value;
              // @ts-ignore
              const lastName = e.target.lastName.value;
              // @ts-ignore
              const email = e.target.email.value;
              // @ts-ignore
              const password = e.target.password.value;
              // @ts-ignore
              const confirmPassword = e.target.confirmPassword.value;

              if (password !== confirmPassword) {
                alert("❌ Passwords do not match");
                return;
              }

              try {
                const res = await fetch("/api/auth/register", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ firstName, lastName, email, password }),
                });

                const data = await res.json();

                if (data.error) {
                  alert("❌ " + data.error);
                } else {
                  alert("🎉 Account created successfully!");
                  window.location.href = "/login";
                }
              } catch (error) {
                alert("❌ An error occurred. Please try again.");
              }
            }}
          >
            <div className="input-row">
              <div className="input-group">
                <label className="label">First Name</label>
                <div className="field-wrap">
                  <User size={16} color="#ccc" />
                  <input type="text" placeholder="Srinivasan" required name="firstName" />
                </div>
              </div>
              <div className="input-group">
                <label className="label">Last Name</label>
                <div className="field-wrap">
                  <input type="text" placeholder="M K" required name="lastName" />
                </div>
              </div>
            </div>

            <div className="input-group">
              <label className="label">Email Address</label>
              <div className="field-wrap">
                <Mail size={16} color="#ccc" />
                <input type="email" placeholder="project@mksconsultant.com" required name="email" />
              </div>
            </div>

            <div className="input-row">
              <div className="input-group">
                <label className="label">Create Password</label>
                <div className="field-wrap">
                  <Lock size={16} color="#ccc" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Min. 8 characters" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                    name="password"
                  />
                  <div onClick={() => setShowPassword(!showPassword)} style={{ cursor: 'pointer' }}>
                    {showPassword ? <EyeOff size={16} color="#ccc" /> : <Eye size={16} color="#ccc" />}
                  </div>
                </div>
                <div className="strength-bar">
                  <div 
                    className="strength-fill" 
                    style={{ 
                      width: password.length > 0 ? `${Math.min(password.length * 12.5, 100)}%` : '0%',
                      background: password.length < 6 ? '#ff4d4d' : password.length < 10 ? '#ffd700' : '#4ade80'
                    }}
                  ></div>
                </div>
              </div>

              <div className="input-group">
                <label className="label">Confirm Password</label>
                <div className="field-wrap">
                  <ShieldCheck size={16} color="#ccc" />
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="Repeat password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required 
                    name="confirmPassword"
                  />
                  <div onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ cursor: 'pointer' }}>
                    {showConfirmPassword ? <EyeOff size={16} color="#ccc" /> : <Eye size={16} color="#ccc" />}
                  </div>
                </div>
                {confirmPassword && (
                  <div className="match-indicator" style={{ color: password === confirmPassword ? '#4ade80' : '#D45D5D' }}>
                    {password === confirmPassword ? '✔ Passwords Match' : '✘ Passwords do not match'}
                  </div>
                )}
              </div>
            </div>

            <motion.button 
              className="btn-join"
              whileTap={{ scale: 0.98 }}
              type="submit"
            >
              Initialize Project <ArrowRight size={16} />
            </motion.button>
          </form>

          <div className="divider">Or Professional Connect</div>

          <button className="google-btn" style={{ 
            width: '100%', height: '52px', border: '1.5px solid #f0f0f0', background: 'white', 
            borderRadius: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', 
            gap: '10px', fontSize: '12px', fontWeight: '700', cursor: 'pointer'
          }}>
            <Chrome size={16} /> Google
          </button>
        </motion.div>
      </section>
    </main>
  );
}