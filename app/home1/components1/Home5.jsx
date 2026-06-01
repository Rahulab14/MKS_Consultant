// import React from 'react';

// // --- SVG Icon Components ---
// const ArrowIcon = () => (
//   <svg
//     width="20"
//     height="20"
//     viewBox="0 0 24 24"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     style={{ marginLeft: '8px' }}
//   >
//     <path
//       d="M5 12H19"
//       stroke="white"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//     <path
//       d="M12 5L19 12L12 19"
//       stroke="white"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//   </svg>
// );

// const PauseIcon = () => (
//   <svg
//     width="14"
//     height="14"
//     viewBox="0 0 24 24"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     style={{ marginRight: '5px', verticalAlign: 'middle' }}
//   >
//     <path d="M10 4H6V20H10V4Z" fill="#888"></path>
//     <path d="M18 4H14V20H18V4Z" fill="#888"></path>
//   </svg>
// );

// // --- Main Home Component ---
// const Home = () => {
//   const styles = {
//     body: {
//       fontFamily: "'Inter', sans-serif",
//       backgroundColor: '#FFFFFF',
//       color: '#000000',
//       margin: 0,
//       padding: 0,
//       overflowX: 'hidden',
//     },
//     nav: {
//       display: 'flex',
//       justifyContent: 'center',
//       padding: '24px 5%',
//       marginBottom: '80px',
//     },
//     navButton: {
//       background: 'none',
//       border: '1px solid #E0E0E0',
//       borderRadius: '20px',
//       padding: '8px 16px',
//       cursor: 'pointer',
//       fontSize: '14px',
//     },
//     hero: {
//       textAlign: 'center',
//       padding: '0 20px',
//       marginBottom: '100px',
//     },
//     heroTitle: {
//       fontSize: 'clamp(36px, 5vw, 64px)',
//       fontWeight: '600',
//       margin: '0 auto 16px auto',
//       lineHeight: '1.2',
//       maxWidth: '1000px',
//     },
//     heroSubtitle: {
//       fontSize: 'clamp(16px, 2vw, 18px)',
//       color: '#555555',
//       marginBottom: '32px',
//       maxWidth: '700px',
//       margin: '0 auto 32px auto',
//     },
//     getStartedButton: {
//       backgroundColor: '#000000',
//       color: '#FFFFFF',
//       border: 'none',
//       borderRadius: '30px',
//       padding: '16px 32px',
//       fontSize: '16px',
//       cursor: 'pointer',
//       display: 'inline-flex',
//       alignItems: 'center',
//       fontWeight: '500',
//     },
//     cancelText: {
//       marginTop: '16px',
//       fontSize: '14px',
//       color: '#888888',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//     },
//     logosContainer: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       flexWrap: 'wrap',
//       gap: '40px 60px',
//       filter: 'grayscale(100%)',
//       opacity: 0.6,
//       marginBottom: '100px',
//       padding: '0 5%',
//     },
//     logo: {
//       fontSize: '24px',
//       fontWeight: 'bold',
//       color: '#333',
//     },
//     gallery: {
//       display: 'flex',
//       flexWrap: 'wrap',
//       justifyContent: 'center',
//       gap: '20px',
//       padding: '0 5%',
//       marginBottom: '100px',
//       position: 'relative',
//     },
//     galleryImage: {
//       flex: '1 1 calc(30% - 20px)',
//       borderRadius: '24px',
//       boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
//       objectFit: 'cover',
//       minHeight: '200px',
//     },
//     card: {
//       position: 'absolute',
//       backgroundColor: '#111',
//       color: 'white',
//       padding: '32px',
//       borderRadius: '20px',
//       width: '300px',
//       maxWidth: '90%',
//       top: '50%',
//       left: '50%',
//       transform: 'translate(-50%, -50%)',
//       boxSizing: 'border-box',
//       textAlign: 'center',
//       zIndex: 10,
//     },
//     cardTitle: {
//       fontSize: '22px',
//       fontWeight: '500',
//       lineHeight: '1.4',
//       margin: '0 0 24px 0',
//     },
//     supportButton: {
//       backgroundColor: '#333',
//       color: 'white',
//       border: 'none',
//       borderRadius: '8px',
//       padding: '12px 20px',
//       width: '100%',
//       textAlign: 'center',
//       fontSize: '14px',
//       cursor: 'pointer',
//     },
//   };

//   const logos = [
//     'Dropbox', 'Creativs', 'Deliveroo', 'Amazon', 'Asana', 'Spotify'
//   ];

//   const galleryImages = [
//     'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
//     'https://images.unsplash.com/photo-1542314831-068cd1dbb5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
//     'https://images.unsplash.com/photo-156450100f9412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80',
//     'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
//     'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
//   ];

//   return (
//     <div style={styles.body}>
//       {/* --- Navigation --- */}
//       <nav style={styles.nav}>
//         <button style={styles.navButton}>Explore Hospital</button>
//       </nav>

//       {/* --- Hero Section --- */}
//       <header style={styles.hero}>
//         <h1 style={styles.heroTitle}>
//           Trusted Stays, Seamless Booking — <br /> Explore Now!
//         </h1>
//         <p style={styles.heroSubtitle}>
//           Discover top hotels near you with just a tap — effortless booking, ultimate comfort.
//         </p>
//         <button style={styles.getStartedButton}>
//           Get started <ArrowIcon />
//         </button>
//         <p style={styles.cancelText}>
//           <PauseIcon /> Pause or cancel service anytime.
//         </p>
//       </header>

//       {/* --- Logos Section --- */}
//       <section style={styles.logosContainer}>
//         {logos.map((logo, index) => (
//           <div key={index} style={styles.logo}>{logo}</div>
//         ))}
//       </section>

//       {/* --- Image Gallery Section --- */}
//       <main style={styles.gallery}>
//         {galleryImages.map((img, idx) => (
//           <img key={idx} src={img} alt={`Gallery ${idx}`} style={styles.galleryImage} />
//         ))}
//         <div style={styles.card}>
//           <h3 style={styles.cardTitle}>Join our community of travelers and experience unforgettable stays</h3>
//           <button style={styles.supportButton}>support@sunrise.com</button>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Home;

//home5
import React from 'react';

// --- SVG Icon Components ---
const ArrowIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginLeft: '8px' }}
  >
    <path
      d="M5 12H19"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 5L19 12L12 19"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PauseIcon = () => (
    <svg 
        width="14" 
        height="14" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ marginRight: '5px', verticalAlign: 'middle' }}
    >
        <path d="M10 4H6V20H10V4Z" fill="#888"></path>
        <path d="M18 4H14V20H18V4Z" fill="#888"></path>
    </svg>
);


// --- Main Home Component ---
const Home = () => {
  // --- Inline CSS Styles ---
  const styles = {
    body: {
      fontFamily: "'Inter', sans-serif",
      backgroundColor: '#FFFFFF',
      color: '#000000',
      margin: 0,
      padding: '20px 40px',
      overflowX: 'hidden',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    nav: {
      display: 'flex',
      justifyContent: 'center',
      padding: '16px 0',
      marginBottom: '60px',
    },
    navButton: {
      background: 'none',
      border: '1px solid #E0E0E0',
      borderRadius: '20px',
      padding: '8px 16px',
      cursor: 'pointer',
      fontSize: '14px',
    },
    hero: {
      textAlign: 'center',
      marginBottom: '80px',
    },
    heroTitle: {
      fontSize: '56px',
      fontWeight: '600',
      margin: '0 0 16px 0',
      lineHeight: '1.2',
    },
    heroSubtitle: {
      fontSize: '18px',
      color: '#555555',
      marginBottom: '32px',
    },
    getStartedButton: {
      backgroundColor: '#000000',
      color: '#FFFFFF',
      border: 'none',
      borderRadius: '30px',
      padding: '16px 32px',
      fontSize: '16px',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      fontWeight: '500',
    },
    cancelText: {
      marginTop: '16px',
      fontSize: '14px',
      color: '#888888',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    logos: {
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      filter: 'grayscale(100%)',
      opacity: 0.6,
      marginBottom: '80px',
      flexWrap: 'wrap',
    },
    logo: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#333',
      margin: '10px 20px',
    },
    gallery: {
      position: 'relative',
      height: '600px',
      width: '100%',
    },
    galleryImage: {
      position: 'absolute',
      objectFit: 'cover',
      borderRadius: '20px',
      boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
    },
    img1: {
      width: '30%',
      height: '65%',
      top: '0',
      left: '0',
    },
    img2: {
      width: '20%',
      height: '45%',
      top: '0',
      left: '32%',
    },
    img3: {
      width: '28%',
      height: '80%',
      top: '5%',
      left: '54%',
    },
    img4: {
      width: '25%',
      height: '40%',
      top: '50%',
      left: '32%',
    },
    img5: {
      width: '22%',
      height: '50%',
      top: '48%',
      left: '84%',
      zIndex: 2,
    },
    card: {
      position: 'absolute',
      backgroundColor: '#111',
      color: 'white',
      padding: '30px',
      borderRadius: '20px',
      width: '25%',
      top: '50%',
      left: '56%',
      transform: 'translateY(-50%)',
      zIndex: 1,
      boxSizing: 'border-box',
    },
    cardTitle: {
      fontSize: '22px',
      fontWeight: '500',
      lineHeight: '1.4',
      margin: '0 0 20px 0',
    },
    supportButton: {
      backgroundColor: '#333',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      padding: '12px 20px',
      width: '100%',
      textAlign: 'left',
      fontSize: '14px',
      cursor: 'pointer',
    },
  };

  const logos = [
    'dropbox', 'Creativs', 'deliveroo', 'amazon', 'asana', 'amazon', 'Spotify', 'amazon',
  ];

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        {/* --- Navigation --- */}
        <nav style={styles.nav}>
          <button style={styles.navButton}>Explore Hospital</button>
        </nav>

        {/* --- Hero Section --- */}
        <header style={styles.hero}>
          <h1 style={styles.heroTitle}>
            Trusted Stays, Seamless Booking — <br /> Explore Now!
          </h1>
          <p style={styles.heroSubtitle}>
            Discover top hotels near you with just a tap — effortless booking, ultimate comfort.
          </p>
          <button style={styles.getStartedButton}>
            Get started <ArrowIcon />
          </button>
          <p style={styles.cancelText}>
            <PauseIcon /> Pause or cancel service anytime.
          </p>
        </header>

        {/* --- Logos Section --- */}
        <section style={styles.logos}>
          {logos.map((logo, index) => (
            <div key={index} style={styles.logo}>{logo}</div>
          ))}
        </section>

        {/* --- Image Gallery Section --- */}
        <main style={styles.gallery}>
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="Hotel bedroom"
            style={{ ...styles.galleryImage, ...styles.img1 }}
          />
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbb5eb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="Hotel exterior"
            style={{ ...styles.galleryImage, ...styles.img2 }}
          />
          <img
            src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80"
            alt="Hotel lobby"
            style={{ ...styles.galleryImage, ...styles.img3 }}
          />
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Join our community of travelers and experience unforgettable stays</h3>
            <button style={styles.supportButton}>support@sunrise.com</button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="Modern bedroom interior"
            style={{ ...styles.galleryImage, ...styles.img4 }}
          />
           <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="Hotel bar area"
            style={{ ...styles.galleryImage, ...styles.img5 }}
          />
        </main>
      </div>
    </div>
  );
};

export default Home;