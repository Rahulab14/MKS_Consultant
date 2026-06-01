import React from 'react';

// SVG Icons as React Components for easier use
const HeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const ArrowRightIcon = ({ className }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const ArrowLeftIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
);


// Hotel Data
const hotelData = [
  {
    name: 'Crystal View Hotel',
    location: 'Hotel in Dubai',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1925&q=80',
  },
  {
    name: 'The Grand Terrace',
    location: 'Hotel in Dubai',
    image: 'https://images.unsplash.com/photo-1568495248636-6432b97bd949?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
  },
  {
    name: 'Serenity Bay Inn',
    location: 'Hotel in Dubai',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&id=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  },
  {
    name: 'Golden Sands Resort',
    location: 'Hotel in Dubai',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  },
];

const Home = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');

        :root {
          --background-color: #f8f9fa;
          --container-bg: #ffffff;
          --text-primary: #1a1a1a;
          --text-secondary: #6c757d;
          --accent-color: #000000;
          --card-overlay: rgba(255, 255, 255, 0.4);
          --border-radius-lg: 24px;
          --border-radius-md: 16px;
        }

        body {
          margin: 0;
          font-family: 'Manrope', sans-serif;
          background-color: var(--background-color);
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          color: var(--text-primary);
        }

        .hotel-app-container {
          width: 100%;
          max-width: 1400px;
          background-color: var(--container-bg);
          border-radius: var(--border-radius-lg);
          padding: 2rem;
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
          box-sizing: border-box;
        }

        /* Header */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .header-left {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }
        
        .facilities-tag {
            background-color: #f1f1f1;
            padding: 0.5rem 1rem;
            border-radius: 99px;
            font-size: 0.9rem;
            font-weight: 500;
        }

        .header-title {
          font-size: 2rem;
          font-weight: 700;
          margin: 0;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .search-bar {
          position: relative;
        }

        .search-bar input {
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          padding: 0.75rem 1rem 0.75rem 2.5rem;
          width: 250px;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }
        
        .search-bar input:focus {
            border-color: #999;
        }

        .search-bar svg {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-secondary);
        }

        .view-all-btn {
          background-color: var(--accent-color);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: background-color 0.2s;
        }

        .view-all-btn:hover {
            background-color: #333;
        }

        /* Hotel Listings */
        .hotel-listings {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .hotel-card {
          position: relative;
          border-radius: var(--border-radius-md);
          overflow: hidden;
          color: white;
          height: 450px;
          cursor: pointer;
        }

        .hotel-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 50%);
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease-out;
        }
        
        .hotel-card:hover .card-image {
            transform: scale(1.05);
        }

        .favorite-btn {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background-color: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(5px);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .favorite-btn svg {
            stroke: white;
            fill: rgba(255,255,255,0.3);
        }

        .price-tag {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background-color: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(5px);
          padding: 0.5rem 1rem;
          border-radius: 99px;
          font-size: 0.9rem;
          font-weight: 500;
          z-index: 2;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .card-info {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
          right: 1rem;
          z-index: 2;
          background: var(--card-overlay);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px); /* For Safari */
          border-radius: var(--border-radius-md);
          padding: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: var(--text-primary);
        }
        
        .card-details h3 {
            margin: 0 0 0.25rem 0;
            font-size: 1.2rem;
            font-weight: 600;
        }
        
        .card-details p {
            margin: 0;
            font-size: 0.9rem;
            color: #333;
        }

        .arrow-btn {
          background-color: var(--accent-color);
          color: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-shrink: 0;
        }

        /* Footer */
        .footer {
          margin-top: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-buttons {
          display: flex;
          gap: 0.75rem;
        }

        .nav-btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 1px solid #e0e0e0;
          background-color: transparent;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          transition: background-color 0.2s, color 0.2s;
        }

        .nav-btn.dark {
          background-color: var(--accent-color);
          color: white;
          border-color: var(--accent-color);
        }

        .nav-btn:not(.dark):hover {
            background-color: #f1f1f1;
        }

        .description {
          max-width: 450px;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `}</style>
      
      <div className="hotel-app-container">
        <header className="header">
          <div className="header-left">
            <span className="facilities-tag">Facilities</span>
            <h1 className="header-title">Explore Best Hotel</h1>
          </div>
          <div className="header-right">
            <div className="search-bar">
              <SearchIcon />
              <input type="text" placeholder="Search here..." />
            </div>
            <button className="view-all-btn">
              View All <ArrowRightIcon className="inline-icon" />
            </button>
          </div>
        </header>

        <main className="hotel-listings">
          {hotelData.map((hotel, index) => (
            <div className="hotel-card" key={index}>
              <img src={hotel.image} alt={hotel.name} className="card-image" />
              <div className="favorite-btn">
                <HeartIcon />
              </div>
              <div className="price-tag">$2500/Per day</div>
              <div className="card-info">
                <div className="card-details">
                  <h3>{hotel.name}</h3>
                  <p>{hotel.location}</p>
                </div>
                <div className="arrow-btn">
                  <ArrowRightIcon />
                </div>
              </div>
            </div>
          ))}
        </main>

        <footer className="footer">
          <div className="nav-buttons">
            <button className="nav-btn"><ArrowLeftIcon /></button>
            <button className="nav-btn dark"><ArrowRightIcon /></button>
          </div>
          <p className="description">
            Book your stay for personalized experiences, luxurious amenities, or a relaxing getaway, and take a step towards unforgettable memories.
          </p>
        </footer>
      </div>
    </>
  );
};

export default Home;