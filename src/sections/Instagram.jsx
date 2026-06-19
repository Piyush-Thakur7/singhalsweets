import React from 'react';
import { motion } from 'framer-motion';
import { Instagram as InstaIcon, Heart, MessageCircle } from 'lucide-react';

// Import local images to serve as the feed placeholders
import post1 from '../assets/hero_mithai_platter.png';
import post2 from '../assets/restaurant_ambiance.png';
import post3 from '../assets/premium_mithai_box.png';
import post4 from '../assets/deluxe_thali.png';
import post5 from '../assets/gulab_jamun_close_up.png';
import post6 from '../assets/samosa_chaat_close_up.png';

export default function Instagram() {
  const posts = [
    { src: post1, likes: "245", comments: "18" },
    { src: post5, likes: "389", comments: "42" },
    { src: post3, likes: "512", comments: "56" },
    { src: post4, likes: "198", comments: "12" },
    { src: post6, likes: "310", comments: "27" },
    { src: post2, likes: "267", comments: "21" }
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FFF6E9] border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="font-heading font-semibold text-brand-maroon tracking-widest text-sm uppercase block mb-2">
            Social Feed
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-wide mb-4">
            Follow Us On Instagram
          </h2>
          <a
            href="https://instagram.com/singhalsweetsofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-brand-gold hover:text-brand-maroon text-base sm:text-lg font-semibold tracking-wide transition-colors duration-200"
          >
            @singhalsweetsofficial
          </a>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mt-4" />
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {posts.map((post, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com/singhalsweetsofficial"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-brand-gold/15 bg-brand-espresso shadow-sm"
            >
              <img
                src={post.src}
                alt="Instagram post thumbnail"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover overlay showing likes & comments */}
              <div className="absolute inset-0 bg-brand-maroon/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 text-brand-ivory font-semibold text-sm">
                <span className="flex items-center gap-1">
                  <Heart size={16} fill="currentColor" /> {post.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={16} fill="currentColor" /> {post.comments}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <a
            href="https://instagram.com/singhalsweetsofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden inline-flex items-center gap-2 bg-brand-maroon hover:bg-brand-espresso text-brand-ivory font-semibold px-8 py-3.5 rounded-full border border-brand-gold/30 shadow-lg transition-all duration-300 hover:scale-105 group glow-gold-hover"
          >
            <InstaIcon size={18} />
            <span>Visit Instagram Profile</span>
          </a>
        </div>

      </div>
    </section>
  );
}
