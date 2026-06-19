import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

// Import images
import img1 from '../assets/hero_mithai_platter.png';
import img2 from '../assets/restaurant_ambiance.png';
import img3 from '../assets/premium_mithai_box.png';
import img4 from '../assets/deluxe_thali.png';
import img5 from '../assets/gulab_jamun_close_up.png';
import img6 from '../assets/samosa_chaat_close_up.png';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryItems = [
    { src: img1, title: "Our Sweets Display", category: "Sweets" },
    { src: img2, title: "Elegant Dining Ambiance", category: "Restaurant" },
    { src: img3, title: "Premium Sweets Gift Boxes", category: "Gifting" },
    { src: img4, title: "Traditional Indian Thali", category: "Dining" },
    { src: img5, title: "Freshly Made Gulab Jamun", category: "Sweets" },
    { src: img6, title: "Crispy Samosa Platter", category: "Snacks" }
  ];

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FFF6E9] border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="font-heading font-semibold text-brand-maroon tracking-widest text-sm uppercase block mb-2">
            Visual feast
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-wide mb-4">
            Our Gallery & Ambiance
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-brand-gold/20 bg-brand-espresso aspect-[4/3] shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-brand-maroon/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                
                <div className="flex justify-end">
                  <span className="p-2 rounded-full bg-brand-ivory/20 text-brand-ivory border border-brand-ivory/20 shadow-md">
                    <Maximize2 size={16} />
                  </span>
                </div>

                <div>
                  <span className="font-heading text-[10px] sm:text-xs text-brand-gold uppercase tracking-wider font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-brand-ivory mt-1">
                    {item.title}
                  </h3>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-[100] bg-brand-espresso/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 text-brand-ivory/80 hover:text-brand-gold p-2 bg-brand-ivory/10 hover:bg-brand-ivory/20 rounded-full border border-brand-ivory/20 transition-all duration-200 z-50"
                aria-label="Close Lightbox"
              >
                <X size={24} />
              </button>

              {/* Navigation Left */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 text-brand-ivory/80 hover:text-brand-gold p-3 bg-brand-ivory/10 hover:bg-brand-ivory/20 rounded-full border border-brand-ivory/20 transition-all duration-200"
                aria-label="Previous Image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Image Frame */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[80vh] w-full h-full flex flex-col justify-center items-center"
              >
                <img
                  src={galleryItems[lightboxIndex].src}
                  alt={galleryItems[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl border border-brand-gold/30 shadow-2xl"
                />
                
                {/* Meta details at bottom of lightbox */}
                <div className="text-center mt-4">
                  <span className="text-brand-gold text-xs sm:text-sm font-semibold tracking-widest uppercase">
                    {galleryItems[lightboxIndex].category}
                  </span>
                  <h4 className="font-heading text-lg sm:text-2xl font-bold text-brand-ivory mt-1">
                    {galleryItems[lightboxIndex].title}
                  </h4>
                </div>
              </motion.div>

              {/* Navigation Right */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 text-brand-ivory/80 hover:text-brand-gold p-3 bg-brand-ivory/10 hover:bg-brand-ivory/20 rounded-full border border-brand-ivory/20 transition-all duration-200"
                aria-label="Next Image"
              >
                <ChevronRight size={24} />
              </button>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
