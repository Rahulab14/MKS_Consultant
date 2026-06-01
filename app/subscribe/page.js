'use client';

import React, { useState } from 'react';

export default function PricingPage() {
  // State for FAQ Accordion
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What are premium solutions? Can I see a sample?",
      answer: "Premium solutions are detailed, expert-curated explanations for problems. You can view sample solutions on selected free problems to see the quality before subscribing."
    },
    {
      question: "How do you group questions by company?",
      answer: "We tag questions based on recent interview reports from our users. You can filter questions by specific companies (e.g., Google, Facebook) and time periods (e.g., last 6 months)."
    },
    {
      question: "I clicked the subscribe button, filled in my credit card information, and clicked \"Add Payment Method\". I still don't have access to any premium features.",
      answer: "Please check your email for a confirmation receipt. If payment was successful but access isn't granted, try logging out and back in. If the issue persists, contact our support team."
    },
    {
      question: "What if I subscribe and want to cancel?",
      answer: "You can cancel your subscription at any time from your account settings. Your premium access will remain active until the end of your current billing period."
    },
    {
      question: "Can I subscribe with my current rates?",
      answer: "Subscription rates are subject to change. However, we often honor legacy pricing for active recurring subscriptions. Please check your billing details for specifics."
    }
  ];

  return (
    <div className="page-wrapper">
      {/* Internal CSS Styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');

        :root {
          --background-color: #ffffff;
          --text-color: #1a1a1a;
          --text-secondary: #666666;
          --border-color: #e0e0e0;
          --btn-black: #1a1a1a;
          
          /* Peach/Orange Theme for Yearly Card */
          --peach-gradient: linear-gradient(180deg, #fff9f0 0%, #fff0e0 100%);
          --peach-border: #ffe0c2;
          --peach-shadow: rgba(255, 200, 150, 0.3);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Manrope', sans-serif;
          background-color: var(--background-color);
          color: var(--text-color);
          -webkit-font-smoothing: antialiased;
          margin: 0;
        }
      `}</style>

      <style jsx>{`
        .page-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 60px;
        }

        .container {
          width: 100%;
          max-width: 1100px;
          padding: 0 20px;
          flex-grow: 1;
        }

        /* --- HEADER --- */
        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .header-tag {
          border: 1px solid var(--border-color);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          display: inline-block;
          font-size: 0.85rem;
          margin-bottom: 1.5rem;
          color: var(--text-color);
          font-weight: 500;
        }

        .main-title {
          font-size: 3rem;
          font-weight: 500;
          line-height: 1.2;
          margin-bottom: 1rem;
        }

        /* --- PRICING CARDS --- */
        .pricing-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 100px;
          align-items: center;
          max-width: 950px;
          margin-left: auto;
          margin-right: auto;
        }

        .card {
          border-radius: 20px;
          padding: 40px;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: transform 0.3s ease;
          position: relative;
        }

        .card.monthly {
          background-color: #ffffff;
          border: 1px solid var(--border-color);
        }

        .card.yearly {
          background: var(--peach-gradient);
          border: 1px solid var(--peach-border);
          color: var(--text-color);
          transform: scale(1.05);
          box-shadow: 0 20px 40px -10px var(--peach-shadow);
          z-index: 2;
        }

        .header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        h2 {
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .billing-text {
          font-size: 0.9rem;
          font-weight: 400;
          opacity: 0.7;
        }

        .popular-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--btn-black);
          background: rgba(255, 255, 255, 0.6);
          padding: 6px 12px;
          border-radius: 999px;
        }

        .description {
          font-size: 1rem;
          line-height: 1.6;
          opacity: 0.8;
          margin-bottom: 40px;
          min-height: 50px;
        }

        .price-row {
          margin-top: auto;
          display: flex;
          align-items: baseline;
          margin-bottom: 30px;
        }

        .currency {
          font-size: 2rem;
          font-weight: 400;
          margin-right: 4px;
        }

        .amount {
          font-size: 3.5rem;
          font-weight: 600;
          letter-spacing: -1px;
        }

        .period {
          font-size: 1rem;
          opacity: 0.6;
          margin-left: 8px;
        }

        .usd-note {
          margin-left: auto;
          font-size: 0.8rem;
          opacity: 0.5;
        }

        .subscribe-btn {
          width: 100%;
          background-color: var(--btn-black);
          color: white;
          border: none;
          padding: 16px;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s ease;
          font-family: 'Manrope', sans-serif;
        }

        .subscribe-btn:hover {
          opacity: 0.9;
        }

        /* --- FEATURES SECTION --- */
        .features-wrapper {
          padding: 0 10px;
          max-width: 1000px;
          margin: 0 auto 120px auto;
        }

        .section-divider {
          text-align: center;
          margin-bottom: 60px;
        }
        
        .section-divider h3 {
            font-size: 2rem;
            font-weight: 500;
        }

        .highlight-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-bottom: 80px;
        }

        .detailed-features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 60px;
          row-gap: 50px;
        }

        .feature-item {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .feature-header {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-color);
        }

        .new-badge {
          background-color: #fff3da;
          color: #d97706;
          font-size: 0.7rem;
          padding: 4px 10px;
          border-radius: 999px;
          font-weight: 600;
          border: 1px solid #ffeebb;
          text-transform: uppercase;
        }

        .feature-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* --- TESTIMONIALS SECTION --- */
        .testimonials-container {
          display: flex;
          align-items: flex-start;
          gap: 40px;
          margin-top: 80px;
          margin-bottom: 120px;
        }

        .testimonials-title {
          font-size: 2.5rem;
          font-weight: 500;
          color: var(--text-color);
          width: 300px;
          flex-shrink: 0;
          line-height: 1.2;
          padding-top: 20px;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          flex-grow: 1;
        }

        .testi-card {
          background-color: #ffffff;
          border-radius: 20px;
          padding: 30px;
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          height: auto;
          transition: transform 0.2s ease;
        }
        
        .testi-card:nth-child(2) { margin-top: 60px; }
        .testi-card:nth-child(3) { margin-top: 0px; }

        .testi-logos {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          align-items: center;
        }

        .testi-quote {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 24px;
          flex-grow: 1;
        }

        .testi-author {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-color);
        }

        /* --- FAQ SECTION --- */
        .faq-container {
          display: grid;
          grid-template-columns: 2fr 1fr; /* Questions Left, Title Right */
          gap: 60px;
          margin-top: 100px;
          margin-bottom: 100px;
          padding-top: 60px;
          border-top: 1px solid #f0f0f0;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
        }

        .faq-item {
          border-bottom: 1px solid var(--border-color);
          padding: 24px 0;
        }
        
        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          font-size: 1.1rem;
          font-weight: 500;
          color: var(--text-color);
          line-height: 1.4;
        }

        .faq-question:hover {
          color: #000;
        }

        .plus-icon {
          font-size: 1.5rem;
          font-weight: 300;
          margin-left: 20px;
          color: var(--text-secondary);
        }

        .faq-answer {
          margin-top: 16px;
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          padding-right: 40px;
        }

        .faq-title-col {
          text-align: left;
        }

        .faq-title {
          font-size: 2.5rem;
          font-weight: 500;
          line-height: 1.2;
          color: var(--text-color);
          position: sticky;
          top: 40px;
        }

        /* --- FOOTER --- */
        .site-footer {
          width: 100%;
          border-top: 1px solid var(--border-color);
          padding: 30px 20px;
          margin-top: auto;
        }

        .footer-content {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: #888;
        }

        .footer-left {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer-link {
          color: #666;
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-link:hover {
          color: var(--text-color);
        }

        .footer-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* Icons */
        .icon-svg { width: 20px; height: 20px; }
        .icon-purple { color: #8b5cf6; }
        .icon-black { color: #1a1a1a; }
        .logo-fb { color: #1877f2; width: 32px; height: 32px; }
        .logo-amazon { width: 32px; height: 32px; fill: black; }
        .logo-bloomberg { width: 32px; height: 32px; background: black; color: white; display: flex; align-items: center; justify-content: center; border-radius: 8px; font-weight: bold; font-family: serif; font-size: 20px; }

        /* Responsive */
        @media (max-width: 900px) {
          .testimonials-container { flex-direction: column; gap: 40px; }
          .testimonials-title { width: 100%; text-align: center; padding-top: 0; }
          .testimonials-grid { grid-template-columns: 1fr; }
          .testi-card:nth-child(2) { margin-top: 0; }
          
          /* FAQ Mobile */
          .faq-container { grid-template-columns: 1fr; }
          .faq-title-col { order: -1; margin-bottom: 20px; }
          .faq-title { position: static; font-size: 2rem; }
          
          .footer-content { flex-direction: column; gap: 20px; text-align: center; }
          .footer-left { justify-content: center; }
        }

        @media (max-width: 768px) {
          .pricing-grid, .highlight-features, .detailed-features-grid { grid-template-columns: 1fr; }
          .card.yearly { transform: scale(1); margin-top: 20px; }
          .main-title { font-size: 2.2rem; }
        }
      `}</style>

      <div className="container">
        
        {/* ================= HEADER ================= */}
        <div className="section-header">
            <span className="header-tag">Pricing Plans</span>
            <h1 className="main-title">Choose the plan that's right for you</h1>
        </div>

        {/* ================= PRICING CARDS ================= */}
        <div className="pricing-grid">
          <div className="card monthly">
            <div className="header-row">
              <h2>Basic <span className="billing-text">billed monthly</span></h2>
            </div>
            <p className="description">
              Our monthly plan grants access to <strong>all premium features</strong>, the best plan for short-term subscribers.
            </p>
            <div className="price-row">
              <span className="currency">₹</span>
              <span className="amount">39</span>
              <span className="period">/mo</span>
              <span className="usd-note">Prices in Rupee</span>
            </div>
            <button className="subscribe-btn">Subscribe</button>
          </div>

          <div className="card yearly">
            <div className="header-row">
              <h2>Premium <span className="billing-text">billed yearly ($179)</span></h2>
              <div className="popular-badge">Most popular</div>
            </div>
            <p className="description">
              Our <strong>most popular</strong> plan. Previously $299, now only $14.92/month.
              Save over 62% compared to monthly.
            </p>
            <div className="price-row">
              <span className="currency">₹</span>
              <span className="amount">14.92</span>
              <span className="period">/mo</span>
              <span className="usd-note">Prices in Rupee</span>
            </div>
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>

        {/* ================= FEATURES SECTION ================= */}
        <div className="features-wrapper">
          <div className="section-divider">
             <h3>Everything you need to succeed</h3>
          </div>

          <div className="highlight-features">
            <div className="feature-item">
              <div className="feature-header">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-svg icon-purple">
                  <path d="M9.813 15.904L9 18.75L8.187 15.904C7.754 14.387 6.613 13.246 5.096 12.813L2.25 12L5.096 11.187C6.613 10.754 7.754 9.613 8.187 8.096L9 5.25L9.813 8.096C10.246 9.613 11.387 10.754 12.904 11.187L15.75 12L12.904 12.813C11.387 13.246 10.246 14.387 9.813 15.904Z" />
                  <path d="M16.5 13.5L16.828 14.475C17.038 15.105 17.395 15.462 18.025 15.672L19 16L18.025 16.328C17.395 16.538 17.038 16.895 16.828 17.525L16.5 18.5L16.172 17.525C15.962 16.895 15.605 16.538 14.975 16.328L14 16L14.975 15.672C15.605 15.462 15.962 15.105 16.172 14.475Z" />
                </svg>
                Ask Leet <span className="new-badge">New</span>
              </div>
              <p className="feature-desc">Your coding agent — brainstorm solutions, optimize code, generate test cases, and debug. Premium members get 500 extra monthly credits.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-svg icon-black">
                  <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                  <line x1="9" y1="22" x2="9" y2="22.01"></line>
                  <line x1="15" y1="22" x2="15" y2="22.01"></line>
                  <line x1="9" y1="18" x2="9" y2="18.01"></line>
                  <line x1="15" y1="18" x2="15" y2="18.01"></line>
                  <line x1="9" y1="14" x2="9" y2="14.01"></line>
                  <line x1="15" y1="14" x2="15" y2="14.01"></line>
                </svg>
                Company-Specific Questions
              </div>
              <p className="feature-desc">Practice smarter with real questions from top companies. Sort by role, time, or frequency to focus on what matters most.</p>
            </div>
          </div>

          <div className="detailed-features-grid">
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg> Lightning Judge</div>
              <p className="feature-desc">Premium gives you priority judging — up to 10× faster during peak hours.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> Access to Premium Content</div>
              <p className="feature-desc">Exclusive access to premium content, questions, Explore cards, and solutions.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg> Autocomplete</div>
              <p className="feature-desc">Smart code autocompletion based on your language and code.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><path d="M12 17c-2.76 0-5-2-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"></path><path d="M12 12v.01"></path></svg> Debugger</div>
              <p className="feature-desc">Set breakpoints and debug interactively directly in our editor.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg> Interview Simulations</div>
              <p className="feature-desc">Mock assessments. Choose a company, get a timed question, and test your skills.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg> Cloud Storage</div>
              <p className="feature-desc">Code and layouts are instantly saved to the cloud for cross-device learning.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><path d="M12 12c-2-2.5-5-3.5-7-3S2 10.5 2 13s2.5 4 5 4 5-1.5 5-5zm0 0c2 2.5 5 3.5 7 3s3-1.5 3-4-2.5-4-5-4-5 1.5-5 5z"></path></svg> Unlimited Playgrounds</div>
              <p className="feature-desc">No more limits — create unlimited Playgrounds and keep them organized.</p>
            </div>
            <div className="feature-item">
              <div className="feature-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="icon-svg icon-black"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path></svg> Additional Discounts</div>
              <p className="feature-desc">Enjoy significant discounts on select items and content.</p>
            </div>
          </div>
        </div>

        {/* ================= TESTIMONIALS SECTION ================= */}
        <div className="testimonials-container">
          <h2 className="testimonials-title">What others are saying about us?</h2>
          <div className="testimonials-grid">
            <div className="testi-card">
              <div className="testi-logos">
                <svg viewBox="0 0 36 36" className="logo-fb" fill="currentColor">
                  <path d="M20.181 35.87C29.094 34.791 36 27.202 36 18c0-9.941-8.059-18-18-18S0 8.059 0 18c0 8.442 5.811 15.526 13.652 17.471l-.226-6.114H9.686v-5.657h3.74v-4.4c0-3.741 2.28-5.814 5.614-5.814 1.597 0 3.292.291 3.292.291v3.655h-1.854c-1.83 0-2.401 1.139-2.401 2.308v3.96h4.143l-.663 5.657h-3.48v9.512z"></path>
                </svg>
              </div>
              <p className="testi-quote">“I gained all my coding skills from LeetCode, the reward is two on-site interviews with Facebook and LinkedIn. I am lucky to get Facebook’s job offer!”</p>
              <span className="testi-author">Yuanwei</span>
            </div>
            <div className="testi-card">
              <div className="testi-logos">
                <svg viewBox="0 0 36 36" className="logo-fb" fill="currentColor"><path d="M20.181 35.87C29.094 34.791 36 27.202 36 18c0-9.941-8.059-18-18-18S0 8.059 0 18c0 8.442 5.811 15.526 13.652 17.471l-.226-6.114H9.686v-5.657h3.74v-4.4c0-3.741 2.28-5.814 5.614-5.814 1.597 0 3.292.291 3.292.291v3.655h-1.854c-1.83 0-2.401 1.139-2.401 2.308v3.96h4.143l-.663 5.657h-3.48v9.512z"></path></svg>
                <div className="logo-bloomberg">B</div>
              </div>
              <p className="testi-quote">“After buckling down and studying the questions on LeetCode, the result is two internship offers from Facebook and Bloomberg.”</p>
              <span className="testi-author">Andy</span>
            </div>
            <div className="testi-card">
              <div className="testi-logos">
                <svg viewBox="0 0 24 24" className="logo-amazon"><path d="M15.53 14.86a6.11 6.11 0 0 1-1.37.15c-1.63 0-2.73-1-2.73-2.61 0-1.89 1.39-2.82 3.61-2.82.72 0 1.4.08 1.83.19v1.39c-.43-.17-1.07-.3-1.67-.3-1.12 0-1.63.47-1.63 1.37 0 .94.6 1.42 1.63 1.42.52 0 1.12-.09 1.63-.3v1.51zM18.66 15h-1.63v-1.16a2.76 2.76 0 0 1-2.23 1.25c-1.93 0-3.39-1.33-3.39-3.87 0-2.66 1.8-4.17 4.9-4.17 1 0 1.8.13 2.36.3V6.8c0-1.07-.6-1.63-2.06-1.63-.9 0-1.89.26-2.66.6L13.62 4.6c1.03-.52 2.4-.82 3.74-.82 2.7 0 3.82 1.29 3.82 3.39V15h-2.52zM21.57 16.73c-2.36 1.76-6.66 1.89-9.1.34a.61.61 0 0 0-.82.04.57.57 0 0 0 .04.82c3.01 1.93 8.07 1.72 10.82-.39a.59.59 0 0 0-.94-.81zM3.43 3.78a.6.6 0 0 0 .04.82c1.93 1.59 4.38 1.5 6.27 1.07a.59.59 0 0 0 .43-.73.6.6 0 0 0-.73-.43c-1.59.39-3.61.43-5.19-.77a.6.6 0 0 0-.82.04z" /></svg>
              </div>
              <p className="testi-quote">“Had my on-site interviews at Amazon and today the recruiter told me that I will get a job offer. Thank you to the whole LeetCode team!”</p>
              <span className="testi-author">Georg Hennerbichler</span>
            </div>
          </div>
        </div>

        {/* ================= FAQ SECTION ================= */}
        <div className="faq-container">
          <div className="faq-list">
            {faqs.map((item, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question" onClick={() => toggleFAQ(index)}>
                  {item.question}
                  <span className="plus-icon">{openIndex === index ? '−' : '+'}</span>
                </div>
                {openIndex === index && <div className="faq-answer">{item.answer}</div>}
              </div>
            ))}
          </div>
          <div className="faq-title-col">
            <h2 className="faq-title">Frequently asked questions</h2>
          </div>
        </div>

      </div>

      {/* ================= FOOTER ================= */}
      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-left">
            <span>Copyright © 2025 MKS Consultant</span>
            <a href="#" className="footer-link">Help Center</a>
            <a href="#" className="footer-link">Jobs</a>
            <a href="#" className="footer-link">Assessment</a>
            <a href="#" className="footer-link">Students</a>
            <a href="#" className="footer-link">Terms</a>
            <a href="#" className="footer-link">Privacy Policy</a>
          </div>
          <div className="footer-right">
            <span>IN</span> India
          </div>
        </div>
      </footer>

    </div>
  );
}