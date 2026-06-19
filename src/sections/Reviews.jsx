import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Local Guide",
      rating: 5,
      date: "2 weeks ago",
      text: "Singhal Sweets is the best place in Sikandrabad for sweets. Their Kaju Katli and Motichoor Ladoo are always fresh and taste incredible. Made in pure Desi Ghee. Highly recommended!"
    },
    {
      name: "Preeti Singh",
      role: "Family Diner",
      rating: 4,
      date: "1 month ago",
      text: "We frequently visit their restaurant for family dinners. The Special North Indian Thali is massive and very delicious. Clean seating environment and prompt service."
    },
    {
      name: "Amit Chaudhary",
      role: "Regular Customer",
      rating: 5,
      date: "3 months ago",
      text: "Been buying sweets from them since childhood. They have maintained the same high quality and authentic taste for years. Their tandoori snacks and samosas are also great."
    },
    {
      name: "Deepak Teotia",
      role: "Local Resident",
      rating: 4,
      date: "2 months ago",
      text: "The best sweet shop on Dankour Road. Very hygienic preparation and polite staff. Their special festive boxes make gifting very easy and premium."
    }
  ];

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-brand-maroon text-brand-ivory relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="font-heading font-semibold text-brand-gold tracking-widest text-sm uppercase block mb-2">
            Reviews
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-wide mb-4">
            What Our Customers Say
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto" />
        </div>

        {/* Rating Overview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-brand-ivory/5 border border-brand-gold/20 rounded-2xl p-8 max-w-xl mx-auto text-center mb-16 shadow-lg backdrop-blur-sm"
        >
          <h3 className="font-heading text-5xl sm:text-6xl font-bold text-brand-gold">4.3</h3>
          <div className="flex justify-center text-brand-orange my-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="currentColor" className={i === 4 ? 'text-brand-orange/30' : ''} />
            ))}
          </div>
          <p className="font-heading text-lg sm:text-xl font-semibold tracking-wide text-brand-ivory/90">
            Based on 811 Google Reviews
          </p>
          <p className="text-xs text-brand-gold/80 mt-1 uppercase tracking-widest">
            Sikandrabad's Trusted Sweet Shop
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-brand-ivory text-brand-espresso p-6 sm:p-8 rounded-2xl border border-brand-gold/15 relative shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Quote Icon Overlay */}
              <span className="absolute top-6 right-6 text-brand-maroon/10">
                <Quote size={40} fill="currentColor" />
              </span>

              {/* Review Text */}
              <div className="space-y-4 mb-6">
                <div className="flex text-brand-orange gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < review.rating ? "currentColor" : "none"}
                      className={i < review.rating ? "text-brand-orange" : "text-brand-espresso/20"}
                    />
                  ))}
                </div>
                <p className="font-body text-sm sm:text-base leading-relaxed text-brand-espresso/80 italic">
                  "{review.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex justify-between items-center pt-4 border-t border-brand-gold/10">
                <div>
                  <h4 className="font-heading font-bold text-brand-maroon text-base">
                    {review.name}
                  </h4>
                  <p className="text-xs text-brand-espresso/60 mt-0.5">
                    {review.role}
                  </p>
                </div>
                <span className="text-xs text-brand-espresso/50">
                  {review.date}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
