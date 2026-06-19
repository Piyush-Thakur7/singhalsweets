import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Menu from './sections/Menu';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import Instagram from './sections/Instagram';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#FFF6E9] min-h-screen text-[#2E1A12] selection:bg-[#6B0F1A] selection:text-[#FFF6E9]">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Reviews />
      <Instagram />
      <Contact />
      <Footer />
    </div>
  );
}
