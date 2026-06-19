import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../assets/logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-maroon/95 backdrop-blur-md py-3 shadow-lg border-b border-brand-gold/30'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <img
                src={logoImg}
                alt="Singhal Sweets Logo"
                className="h-14 w-auto rounded-full border border-brand-gold/50 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-heading text-xl sm:text-2xl font-bold text-brand-ivory tracking-wide leading-none">
                  Singhal Sweets
                </span>
                <span className="font-heading text-[11px] sm:text-xs text-brand-gold tracking-[0.15em] font-semibold mt-1">
                  & RESTAURANT
                  <span className="block h-[1px] w-0 bg-brand-gold group-hover:w-full transition-all duration-300 mt-[2px]" />
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-brand-ivory/90 hover:text-brand-gold font-medium text-sm tracking-wide transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Call Now Button */}
            <div className="hidden md:block">
              <a
                href="tel:08860029707"
                className="relative overflow-hidden inline-flex items-center gap-2 bg-brand-orange text-brand-ivory hover:text-brand-maroon font-semibold px-5 py-2.5 rounded-full shadow-md transition-all duration-300 hover:scale-105 group border border-brand-gold/20"
              >
                {/* Shimmer sweep effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                <Phone size={16} className="animate-pulse" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
                className="text-brand-ivory hover:text-brand-gold focus:outline-none p-1.5 rounded-lg border border-brand-ivory/20"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-72 bg-brand-espresso z-50 shadow-2xl flex flex-col justify-between p-6 border-l border-brand-gold/30"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-brand-gold/20">
                <div className="flex items-center gap-2">
                  <img src={logoImg} alt="Logo" className="h-10 w-auto rounded-full" />
                  <span className="font-heading text-lg font-bold text-brand-ivory">
                    Singhal Sweets
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-brand-ivory hover:text-brand-gold p-1"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Menu Links */}
              <div className="mt-8 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-brand-ivory/80 hover:text-brand-gold text-lg font-medium transition-colors duration-200 py-1"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Call Now Mobile CTA */}
            <div className="mt-auto pb-6">
              <a
                href="tel:08860029707"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-brand-orange text-brand-ivory font-bold py-3.5 rounded-full shadow-lg border border-brand-gold/30 hover:bg-brand-gold transition-colors duration-300"
              >
                <Phone size={18} />
                <span>Call Now (08860029707)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for mobile drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
