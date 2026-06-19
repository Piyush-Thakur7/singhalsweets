import React from 'react';
import { Phone, UtensilsCrossed, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero_mithai_platter.png';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background image with parallax feel & rich overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Festive Indian Sweets Counter Platter"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Decorative Sparkles & Diyas in background */}
      <div className="absolute inset-0 z-1 pointer-events-none opacity-40">
        {/* Diya Left */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [0, 4, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute left-6 bottom-20 sm:left-20 sm:bottom-28 w-16 h-16 text-brand-gold drop-shadow-lg"
        >
          <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
            {/* Diya Flame */}
            <path
              d="M50,10 C50,10 65,30 65,45 C65,55 58,63 50,63 C42,63 35,55 35,45 C35,30 50,10 50,10 Z"
              className="text-brand-orange animate-pulse"
              fill="#F2994A"
            />
            {/* Diya Bowl */}
            <path
              d="M10,55 C10,55 20,85 50,85 C80,85 90,55 90,55 C90,55 80,75 50,75 C20,75 10,55 10,55 Z"
              fill="#D4A017"
            />
            <circle cx="50" cy="55" r="4" fill="#6B0F1A" />
          </svg>
        </motion.div>

        {/* Diya Right */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, -4, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute right-6 top-32 sm:right-24 sm:top-40 w-12 h-12 text-brand-gold drop-shadow-lg"
        >
          <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
            <path
              d="M50,10 C50,10 65,30 65,45 C65,55 58,63 50,63 C42,63 35,55 35,45 C35,30 50,10 50,10 Z"
              className="text-brand-orange animate-pulse"
              fill="#F2994A"
            />
            <path
              d="M10,55 C10,55 20,85 50,85 C80,85 90,55 90,55 C90,55 80,75 50,75 C20,75 10,55 10,55 Z"
              fill="#D4A017"
            />
          </svg>
        </motion.div>

        {/* Subtle gold dust background animations */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-brand-gold/60 animate-ping" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-brand-orange/40 animate-ping delay-1000" />
        <div className="absolute top-2/3 left-10 w-2 h-2 rounded-full bg-brand-gold/50 animate-bounce delay-700" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-brand-ivory flex flex-col items-center">
        
        {/* Animated Google Reviews Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-brand-maroon/80 backdrop-blur-md px-4 py-2 rounded-full border border-brand-gold/40 text-xs sm:text-sm font-semibold tracking-wide text-brand-gold mb-6 sm:mb-8"
        >
          <div className="flex text-brand-orange">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" className={i === 4 ? 'text-brand-orange/40' : ''} />
            ))}
          </div>
          <span className="text-brand-ivory">4.3 Rating</span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/60" />
          <span className="hover:underline cursor-pointer">811 Google Reviews</span>
        </motion.div>

        {/* Shop Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-wide text-brand-ivory leading-tight drop-shadow-md mb-4"
        >
          Singhal Sweets
          <span className="block font-accent text-brand-gold text-2xl sm:text-4xl md:text-5xl mt-2 tracking-wide font-normal">
            & Restaurant
          </span>
        </motion.h1>

        {/* Animated Line Separator */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '80px' }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-[2px] bg-gradient-to-r from-transparent via-brand-gold to-transparent my-4 sm:my-6"
        />

        {/* Tagline / Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-body text-base sm:text-xl md:text-2xl font-light tracking-wide max-w-3xl mb-8 sm:mb-12 text-brand-ivory/95"
        >
          "Sweetness That Speaks Tradition —{' '}
          <span className="font-heading font-semibold text-brand-gold italic">
            A Taste of Sikandrabad
          </span>
          "
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full max-w-sm sm:max-w-none"
        >
          <a
            href="tel:08860029707"
            className="relative overflow-hidden inline-flex items-center justify-center gap-2 bg-brand-orange text-brand-ivory hover:text-brand-maroon font-semibold px-8 py-4 rounded-full shadow-xl transition-all duration-300 hover:scale-105 group border border-brand-gold/30"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <Phone size={18} />
            <span>Call Now</span>
          </a>

          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-brand-maroon/20 text-brand-gold hover:text-brand-ivory font-semibold px-8 py-4 rounded-full border-2 border-brand-gold shadow-md transition-all duration-300 hover:scale-105"
          >
            <UtensilsCrossed size={18} />
            <span>Explore Menu</span>
          </a>
        </motion.div>
      </div>

      {/* Elegant wave bottom shape divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-10 sm:h-16 text-brand-ivory fill-current">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"></path>
        </svg>
      </div>
    </section>
  );
}
