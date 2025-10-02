import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Testimonials from './components/Testimonial.jsx';
import Footer from './components/Footer.jsx';
import Resources from './components/Resources.jsx';

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Routes>
        {/* ✅ Home Page Route */}
        <Route  path="/" element={
            <>
              <Hero />
              <Features />
              <Testimonials />
              <Footer />
            </>
          }
        />
        {/* ✅ Resources Page Route */}
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </div>
  );
}

export default App;
