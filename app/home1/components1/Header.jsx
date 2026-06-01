import React from 'react';
import Link from "next/link";  
import { useRouter } from "next/navigation";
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
    const router = useRouter();
    // The CSS is embedded here using a <style> tag for a single-file solution.
    const styles = `
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

        body, html {
            font-family: 'Poppins', sans-serif;
            margin: 0;
            padding: 0;
            background-color: #000;
        }

        .sunrise-container {
    position: absolute;
    width: 100%;
    min-height: 100vh; /* allow container to grow if content overflows */
    color: white;
    font-family: 'Poppins', sans-serif;
    overflow-x: hidden;  /* prevent right-side scroll */
    overflow-y: hidden;  /* optional: if you want no vertical scroll */
    /* Remove flex centering */
}


        .background-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            
        }

        .background-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.45);
           
        }

        .header {
            position: absolute;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            width: 95%;
            max-width: 1400px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-sizing: border-box;
            z-index: 10;
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
        }

        .nav {
            display: flex;
            align-items: center;
            gap: 30px;
            background-color: rgba(0,0,0,0.2);
            padding: 5px 30px;
            border-radius: 50px;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .nav-links {
          display: flex;
          gap: 30px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
            color: #eee;
            text-decoration: none;
            font-size: 14px;
            transition: color 0.3s;
        }
        
        .nav-links a:hover {
            color: white;
        }

        .header-right {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .app-links {
          display: flex;
          align-items: center;
          gap: 15px;
          color: #eee;
        }
        
        .app-links span {
          font-size: 14px;
        }
        
        .header-search-icon {
            padding: 8px;
            background: rgba(0,0,0,0.2);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }

        .search-container {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .book-now-btn {
            background-color: white;
            color: black;
            border: none;
            padding: 12px 24px;
            border-radius: 50px;
            font-weight: 500;
            cursor: pointer;
            font-size: 14px;
            transition: background-color 0.3s;
        }
        
        .book-now-btn:hover {
            background-color: #f0f0f0;
        }
        
        .hero-content {
    position: relative;       /* needed for z-index to work */
    text-align: center;
    max-width: 800px;
    margin: 120px auto 40px auto; /* offset for header */
    padding: 20px;
    z-index: 2;               /* higher than overlay/background */
    color: #fff;              /* ensure text is visible */
}

.hero-content h1 {
    font-size: clamp(32px, 5vw, 56px);
    font-weight: 400;
    margin-bottom: 20px;
    line-height: 1.2;
}

.hero-content p {
    font-size: 16px;
    max-width: 600px;
    margin: 0 auto 40px auto;
    line-height: 1.6;
    color: #eee;
}


        .search-form-container {
            position: absolute;
            bottom: 50px;
            left: 50%;
            transform: translateX(-50%);
            width: 80%;
            max-width: 950px;
            z-index: 5;
        }

        .search-form {
            background-color: white;
            color: black;
            padding: 20px;
            border-radius: 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            gap: 10px;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex: 1;
            padding: 0 20px;
        }
        
        .form-group:not(:last-of-type) {
          border-right: 1px solid #e0e0e0;
        }

        .form-group label {
            font-size: 14px;
            font-weight: 500;
            color: #555;
        }

        .input-wrapper {
            display: flex;
            align-items: center;
            gap: 10px;
            position: relative;
        }

        .input-wrapper select {
            width: 100%;
            border: none;
            background: transparent;
            outline: none;
            font-size: 16px;
            font-weight: 500;
            color: #333;
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            cursor: pointer;
        }
        
        .dropdown-icon {
            position: absolute;
            right: 0;
            pointer-events: none;
        }

        .search-btn {
            background-color: black;
            color: white;
            border: none;
            padding: 20px 40px;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            margin-left: 10px;
            transition: background-color 0.3s;
        }
        
        .search-btn:hover {
            background-color: #333;
        }
    `;

    return (
         <>
            <style>{styles}</style>

            <div className="sunrise-container">

                <img 
                    src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=2070" 
                    className="background-image"
                    alt="Modern Hotel"
                />

                <div className="background-overlay"></div>

                {/* HEADER WITH ROUTING FIXED */}
                <header className="header">
                    <div className="logo">Sunrise</div>

                    <nav className="nav">
                        <ul className="nav-links">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/services">Services</Link></li>
                            <li><Link href="/facilities">Facilities</Link></li>
                            <li><Link href="/membership">Membership</Link></li>
                        </ul>
                    </nav>

                    <div className="header-right">
                        <div className="app-links">
                            <span>Get the app</span>
                            <AppStoreIcon />
                            <GooglePlayIcon />
                        </div>

                        <div className="header-search-icon">
                            <SearchIcon />
                        </div>

                        {/* BOOK NOW ROUTING */}
                        <button 
                            className="book-now-btn"
                            onClick={() => router.push("/booking")}
                        >
                            Book Now
                        </button>
                    </div>
                </header>

                {/* HERO SECTION */}
                <main className="hero-content">
                    <h1>Discover Top Hotels, Compare Deals, and Book Your Perfect Stay</h1>
                    <p>
                        Search trusted hotels for unforgettable stays and hassle-free bookings.
                        Find the best hotels near you in seconds with ease and confidence!
                    </p>
                </main>

                {/* SEARCH FORM */}
                <div className="search-form-container">
                    <form className="search-form">

                        {/* Location */}
                        <div className="form-group">
                            <label>Location</label>
                            <div className="input-wrapper">
                                <LocationIcon />
                                <select>
                                    <option>Dubai</option>
                                    <option>New York</option>
                                    <option>London</option>
                                </select>
                                <div className="dropdown-icon"><DropdownArrowIcon /></div>
                            </div>
                        </div>

                        {/* Type */}
                        <div className="form-group">
                            <label>Type</label>
                            <div className="input-wrapper">
                                <HotelIcon />
                                <select>
                                    <option>Luxury Hotel</option>
                                    <option>Boutique Hotel</option>
                                    <option>Resort</option>
                                </select>
                                <div className="dropdown-icon"><DropdownArrowIcon /></div>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="form-group">
                            <label>Price</label>
                            <div className="input-wrapper">
                                <PriceIcon />
                                <select>
                                    <option>3,000 - 5,000</option>
                                    <option>5,000 - 8,000</option>
                                    <option>8,000 - 12,000</option>
                                </select>
                                <div className="dropdown-icon"><DropdownArrowIcon /></div>
                            </div>
                        </div>

                        {/* SEARCH HOTEL BUTTON ROUTING */}
                        <button 
                            type="button"
                            className="search-btn"
                            onClick={() => router.push("/search")}
                        >
                            Search Hotel
                        </button>

                    </form>
                </div>

            </div>
        </>
    );
}

export default HomePage;