import React from 'react';
import { Instagram, Phone, MapPin, Clock } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-brand-espresso text-brand-ivory border-t border-brand-gold/30">
      
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        
        {/* Brand Information Column */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="Singhal Sweets Logo"
              className="h-12 w-auto rounded-full border border-brand-gold/30"
            />
            <div>
              <span className="font-heading text-xl font-bold tracking-wide text-brand-ivory block leading-none">
                Singhal Sweets
              </span>
              <span className="font-heading text-[10px] text-brand-gold tracking-[0.15em] font-semibold mt-1 block">
                & RESTAURANT
              </span>
            </div>
          </div>
          <p className="text-sm text-brand-ivory/70 leading-relaxed max-w-sm">
            Serving authentic Indian sweets, pure ghee delicacies, and delicious family restaurant meals in Sikandrabad since 1981.
          </p>
          <div className="flex space-x-4">
            <a
              href="https://instagram.com/singhalsweetsofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-brand-ivory/10 hover:bg-brand-maroon border border-brand-gold/20 hover:border-brand-gold rounded-full text-brand-gold hover:text-brand-ivory transition-all duration-300"
              aria-label="Instagram Link"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-heading text-lg font-bold text-brand-gold tracking-wide border-b border-brand-gold/20 pb-2">
            Quick Links
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm text-brand-ivory/85 hover:text-brand-gold transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Address and Contact Repeated Column */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-heading text-lg font-bold text-brand-gold tracking-wide border-b border-brand-gold/20 pb-2">
            Contact Info
          </h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-brand-ivory/80 leading-relaxed">
              <MapPin size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
              <span>Dankour Rd, opp. Agrasen Inter College, Heera Colony, Sikandrabad, UP 203205</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-brand-ivory/80">
              <Phone size={16} className="text-brand-gold flex-shrink-0" />
              <a href="tel:08860029707" className="hover:text-brand-gold transition-colors">
                08860029707
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-brand-ivory/80">
              <Clock size={16} className="text-brand-gold flex-shrink-0" />
              <span>Mon – Sun: 8:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom copyright section */}
      <div className="border-t border-brand-gold/10 bg-brand-espresso/90 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-xs text-brand-ivory/55 gap-3 text-center sm:text-left">
          <span>
            © 2026 Singhal Sweets and Restaurant. All rights reserved.
          </span>
          <span className="flex items-center gap-1">
            Made with tradition in <span className="text-brand-gold font-semibold">Sikandrabad</span>
          </span>
        </div>
      </div>

    </footer>
  );
}
