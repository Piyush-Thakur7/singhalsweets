import React, { useEffect, useState, useRef } from 'react';
import { Star, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import aboutImg from '../assets/restaurant_ambiance.png';

// Simple Stat Counter Component
function StatCounter({ value, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const totalMiliseconds = duration;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) {
          clearInterval(timer);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const stats = [
    {
      id: 1,
      icon: <Star className="text-brand-orange" size={24} />,
      title: "4.3★ Rating",
      value: "43",
      suffix: "/5",
      isRating: true,
      desc: "Based on 811 Google Reviews"
    },
    {
      id: 2,
      icon: <ShieldCheck className="text-brand-gold" size={24} />,
      title: "Pure Ingredients",
      value: "100",
      suffix: "%",
      desc: "Pure Desi Ghee Sweets"
    },
    {
      id: 3,
      icon: <Heart className="text-brand-maroon" size={24} />,
      title: "Happy Customers",
      value: "811",
      suffix: "+",
      desc: "Satisfied Local reviews"
    },
    {
      id: 4,
      icon: <Sparkles className="text-brand-gold" size={24} />,
      title: "Fresh Quality",
      value: "100",
      suffix: "%",
      desc: "Prepared fresh daily"
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-brand-ivory text-brand-espresso">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="font-heading font-semibold text-brand-maroon tracking-widest text-sm uppercase block mb-2">
            Our Legacy
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-wide mb-4">
            A Trusted Name in Sikandrabad
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-brand-maroon">
              Sweetness That Speaks Tradition Since 1981
            </h3>
            <p className="font-body text-base leading-relaxed text-brand-espresso/80">
              For over four decades, <strong>Singhal Sweets and Restaurant</strong> has been a cornerstone of quality, taste, and tradition in Sikandrabad. We pride ourselves on crafting authentic Indian sweets using time-honored recipes, premium ingredients, and 100% pure Desi Ghee.
            </p>
            <p className="font-body text-base leading-relaxed text-brand-espresso/80">
              Beyond our iconic mithai boxes, we offer a full-service family restaurant. From crisp South Indian dosas and spicy starters to our signature North Indian thalis, we blend traditional spices with modern hygiene standards to create a dining experience that feels like home.
            </p>

            {/* Core Values / Features */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-brand-gold mt-2.5" />
                <div>
                  <h4 className="font-bold text-sm text-brand-espresso">Time-Honored Recipes</h4>
                  <p className="text-xs text-brand-espresso/70 mt-0.5">Passed down through generations</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-brand-gold mt-2.5" />
                <div>
                  <h4 className="font-bold text-sm text-brand-espresso">100% Pure Desi Ghee</h4>
                  <p className="text-xs text-brand-espresso/70 mt-0.5">Rich and authentic taste</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-brand-gold mt-2.5" />
                <div>
                  <h4 className="font-bold text-sm text-brand-espresso">Hygienic Preparation</h4>
                  <p className="text-xs text-brand-espresso/70 mt-0.5">Modern, clean kitchen facilities</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-brand-gold mt-2.5" />
                <div>
                  <h4 className="font-bold text-sm text-brand-espresso">Festive Gifting</h4>
                  <p className="text-xs text-brand-espresso/70 mt-0.5">Beautiful customized sweets boxes</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image & Stats Column */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Elegant Framed Image */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-brand-maroon to-brand-gold rounded-2xl opacity-30 blur-md group-hover:opacity-40 transition-opacity duration-300" />
              <div className="relative overflow-hidden rounded-xl border-2 border-brand-gold/40">
                <img
                  src={aboutImg}
                  alt="Singhal Sweets and Restaurant dining area"
                  className="w-full h-80 object-cover scale-100 transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Stat Counters Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-brand-maroon/5 hover:bg-brand-maroon/10 p-5 rounded-xl border border-brand-gold/20 flex flex-col justify-between transition-colors duration-300"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="p-2 rounded-lg bg-brand-ivory shadow-sm border border-brand-gold/10">
                      {stat.icon}
                    </span>
                    <span className="font-heading text-2xl font-bold text-brand-maroon">
                      {stat.isRating ? (
                        <>
                          <StatCounter value="4" />
                          .
                          <StatCounter value="3" />
                        </>
                      ) : (
                        <StatCounter value={stat.value} suffix={stat.suffix} />
                      )}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-brand-espresso tracking-wide text-sm sm:text-base">
                      {stat.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-brand-espresso/70 mt-1">
                      {stat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
