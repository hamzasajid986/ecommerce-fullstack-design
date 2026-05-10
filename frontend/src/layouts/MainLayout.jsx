import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    if (!hash) {
      window.scrollTo(0, 0);
    } 
    // Scroll to specific element if hash is present
    else {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // Small timeout to ensure DOM is rendered before scrolling
    }
  }, [pathname, hash]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        {/* pt-16 is to offset the fixed navbar height */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
