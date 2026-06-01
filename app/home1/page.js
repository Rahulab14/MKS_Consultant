
"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "./components1/Header";
import Home2 from "./components1/Home2";
import Home3 from "./components1/Home3";
import Award from "./components1/Award";
import Home4 from "./components1/Home4";
import Home5 from "./components1/Home5";
 import Footer from "./components1/Footer";
import Testimonials from "./components1/Testimonials";


// your icons...
// your component...



// For a self-contained file, SVG icons are defined as simple components here.
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const AppStoreIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M19.333 15.428c-1.238.01-2.42.53-3.233 1.341-.812.813-1.332 1.995-1.341 3.233H9.24c.01-1.238-.53-2.42-1.341-3.233-.813-.812-1.995-1.332-3.233-1.341V9.24c1.238-.01 2.42-.53 3.233-1.341C8.713 7.087 9.232 5.905 9.24 4.667h5.52c-.01 1.238.53 2.42 1.341 3.233.812.812 1.995 1.332 3.233 1.341v6.188zM12 14.41a2.41 2.41 0 100-4.82 2.41 2.41 0 000 4.82zM21.998 12A10 10 0 1112 2a10 10 0 019.998 10z"></path></svg>
);
const GooglePlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M19.023 12.285l-6.85-6.85c-.39-.39-1.023-.39-1.414 0L3.89 12.285c-.39.39-.39 1.023 0 1.414l6.868 6.868c.39.39 1.023.39 1.414 0l6.85-6.85c.39-.39.39-1.023 0-1.414zM12 15.586l-4.59-4.59 4.59-4.59 4.59 4.59-4.59 4.59z"></path></svg>
);
const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);
const HotelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);
const PriceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);
const DropdownArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
);


function HomePage() {
    // The CSS is embedded here using a <style> tag for a single-file solution.
    const router = useRouter(); // 
    const styles = `
        .sunrise-container {
            position: relative;
        }
    `;  

    return (
        <>
            <style>{styles}</style>

            <div className="sunrise-container">
{/* 
                <img 
                    src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=2070" 
                    className="background-image"
                /> */}

                <div className="background-overlay"></div>
                
              <Home2/>
                <Home3/>
                <Home4/>
                <Home5/>
               <Footer/>

            </div>
        </>
    );
}

export default HomePage;