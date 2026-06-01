import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MKS Consultant Madurai",
  description: "MKS Consultant is a premier architectural and civil engineering firm in Madurai. We specialize in innovative structural design, expert consultancy, and Vastu-compliant planning to turn your ideas into landmarks.",
  // ADDED: Icons configuration for your logo
  icons: {
    icon: '/mkslogo.png', // Default browser tab icon
    shortcut: '/mkslogo.png', // Shortcut icon
    apple: '/mkslogo.png', // Icon for Apple devices (saving to home screen)
  },
};





export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
// import Navbar from "./components/Navbar";

// export const metadata = {
//   title: "MKS Consultant | Turning Ideas into Landmarks",
//   description: "Premier civil engineering and architectural consulting firm specializing in Vastu-compliant planning and structural design.",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Importing the professional fonts used in the HOUSEN and AUREO designs */}
//         <link
//           rel="stylesheet"
//           href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap"
//         />
//       </head>
//       <body style={{ margin: 0, padding: 0, backgroundColor: "#FFFFFF" }}>
//         {/* The Navbar remains at the top level to stay consistent with 
//             the 'Exceptional Living Starts Here' hero section. 
//         */}
//         <Navbar />
        
//         <main>{children}</main>

//         {/* The MKS Footer with the large gradient 'MKS' watermark 
//             should be placed here to appear on every page.
//         */}
        
//       </body>
//     </html>
//   );
// }
