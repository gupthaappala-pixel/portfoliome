import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { ThemeProvider } from "../../../context/ThemeContext";
import ScrollToTop from "../../common/ScrollToTop/ScrollToTop";
import ScrollToTopButton from "../../common/ScrollToTop/ScrollToTopButton";
import ScrollProgress from "../../common/ScrollProgress/ScrollProgress";
import { WhatsAppBot } from "../../common/WhatsAppBot";
import { ParticleBackground } from "../../ui/ParticleBackground";
import { CustomCursor } from "../../ui/Cursor";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/react";

export const Layout = ({ children }) => {
  return (
    <ThemeProvider>
      <div className="cosmic-bg min-h-screen flex flex-col bg-[#05070e] text-zinc-100 selection:bg-white selection:text-black transition-colors duration-300 relative">
        {/* Cosmic Space Starfield Background */}
        <ParticleBackground quantity={95} />

        {/* Elastic Magnetic Cursor (Desktop) */}
        <CustomCursor />

        {/* Top Scroll Progress Indicator Bar */}
        <ScrollProgress />

        {/* Skip to Main Content Link for Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-white focus:text-black focus:font-bold focus:rounded-xl focus:shadow-2xl focus:outline-none"
        >
          Skip to Main Content
        </a>

        {/* Header Navigation */}
        <Navbar />

        {/* Main Content Landmark */}
        <main id="main-content" tabIndex="-1" className="flex-1 focus:outline-none relative z-10">
          {children}
        </main>

        {/* Footer Landmark */}
        <Footer />

        {/* Floating WhatsApp Quick Bot Widget */}
        <WhatsAppBot />

        {/* Floating Back To Top Button */}
        <ScrollToTopButton />

        {/* Route Scroll Reset & Notifications */}
        <ScrollToTop />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: '#0b0e18',
              color: '#f8fafc',
              border: '1px solid rgba(255,255,255,0.12)',
              fontFamily: 'Space Grotesk, sans-serif',
            },
          }}
        />
        <Analytics />
      </div>
    </ThemeProvider>
  );
};

export default Layout;
