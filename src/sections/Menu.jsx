import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Flame, Eye } from 'lucide-react';

// Import local images for menu representations
import mithaiBoxImg from '../assets/premium_mithai_box.png';
import thaliImg from '../assets/deluxe_thali.png';
import sweetsPlatterImg from '../assets/hero_mithai_platter.png';

export default function Menu() {
  const [activeTab, setActiveTab] = useState('sweets');

  const sweetsItems = [
    {
      name: "Pure Ghee Kaju Katli",
      image: sweetsPlatterImg,
      price: "₹950 / kg",
      badge: "Best Seller",
      desc: "Delicate diamond-shaped cashew sweets prepared with premium cashew paste and sugar syrup, finished with silver leaf."
    },
    {
      name: "Special Gulab Jamun",
      image: sweetsPlatterImg,
      price: "₹360 / kg",
      badge: "Popular",
      desc: "Soft, golden-fried dumplings made of khoya/mawa, soaked in sweet saffron and cardamom cardamom infused syrup."
    },
    {
      name: "Spongy Rasgulla",
      image: sweetsPlatterImg,
      price: "₹320 / kg",
      desc: "Traditional, light and spongy chenna dumplings squeezed and soaked in a clear sweet sugar syrup."
    },
    {
      name: "Kesar Peda",
      image: sweetsPlatterImg,
      price: "₹440 / kg",
      desc: "Authentic milk peda flavored with rich Kashmiri saffron (Kesar) and freshly ground green cardamom."
    },
    {
      name: "Motichoor Ladoo",
      image: sweetsPlatterImg,
      price: "₹380 / kg",
      badge: "Festive Fav",
      desc: "Tiny gram flour boondi droplets cooked in pure desi ghee, pressed into delicious traditional round ladoos."
    },
    {
      name: "Premium Soan Papdi",
      image: sweetsPlatterImg,
      price: "₹340 / kg",
      desc: "Crispy, flaky and multi-layered traditional sweet made of gram flour, ghee, and roasted pistachios."
    },
    {
      name: "Premium Assorted Mithai Box",
      image: mithaiBoxImg,
      price: "₹650 / Box (500g)",
      badge: "Gifting",
      desc: "A handpicked assortment of Kaju Katli, Kesar Peda, Mewa Ladoo, and Dry Fruit Barfi in a festive gold-foil box."
    },
    {
      name: "Traditional Bhaji Gift Box",
      image: mithaiBoxImg,
      price: "Custom Price",
      badge: "Wedding Special",
      desc: "Beautifully designed custom bhaji boxes containing premium sweets and savory snacks for weddings and special occasions."
    }
  ];

  const restaurantItems = [
    {
      name: "Singhal Special Deluxe Thali",
      image: thaliImg,
      price: "₹280",
      badge: "Must Try",
      desc: "A royal meal featuring Paneer Butter Masala, Dal Makhani, Mix Veg, Basmati Rice, Raita, Butter Naan, Salad, and Gulab Jamun."
    },
    {
      name: "Tandoori Paneer Tikka",
      image: thaliImg,
      price: "₹210",
      desc: "Fresh cottage cheese cubes marinated in yogurt and traditional spices, skewered and grilled in a clay tandoor."
    },
    {
      name: "Special Chole Bhature",
      image: thaliImg,
      price: "₹140",
      badge: "Chef Special",
      desc: "Spiced chickpeas served with two large, fluffy, golden-fried leavened breads, pickles, and raw onions."
    },
    {
      name: "Paneer Masala Dosa",
      image: thaliImg,
      price: "₹160",
      desc: "Crispy rice and lentil crepe stuffed with a spiced potato mash and grated paneer, served with coconut chutney and sambar."
    },
    {
      name: "Kesar Mango Lassi",
      image: thaliImg,
      price: "₹90",
      desc: "Thick, creamy yogurt drink blended with sweet Alphonso mango pulp, saffron strands, and crushed pistachios."
    },
    {
      name: "Samosa Chaat Platter",
      image: thaliImg,
      price: "₹110",
      desc: "Crushed potato samosas topped with warm spiced chickpeas, sweet tamarind chutney, spicy mint chutney, and fresh sev."
    }
  ];

  const currentItems = activeTab === 'sweets' ? sweetsItems : restaurantItems;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FFF6E9] border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="font-heading font-semibold text-brand-maroon tracking-widest text-sm uppercase block mb-2">
            A taste of legacy
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-wide mb-4">
            Our Menu & Mithai
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto" />
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <div className="inline-flex bg-brand-espresso p-1.5 rounded-full shadow-lg border border-brand-gold/30">
            <button
              onClick={() => setActiveTab('sweets')}
              className={`px-6 sm:px-8 py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                activeTab === 'sweets'
                  ? 'bg-brand-maroon text-brand-ivory border border-brand-gold/40'
                  : 'text-brand-ivory/70 hover:text-brand-gold'
              }`}
            >
              Sweets (Mithai)
            </button>
            <button
              onClick={() => setActiveTab('restaurant')}
              className={`px-6 sm:px-8 py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                activeTab === 'restaurant'
                  ? 'bg-brand-maroon text-brand-ivory border border-brand-gold/40'
                  : 'text-brand-ivory/70 hover:text-brand-gold'
              }`}
            >
              Restaurant Menu
            </button>
          </div>
        </div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
          >
            {currentItems.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative bg-brand-ivory rounded-2xl border border-brand-gold/20 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 glow-gold-hover flex flex-col justify-between"
              >
                
                {/* Image Container with Hover zoom */}
                <div className="relative h-48 overflow-hidden bg-brand-espresso/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-brand-gold text-xs font-semibold flex items-center gap-1">
                      <Eye size={12} /> View Details
                    </span>
                  </div>

                  {/* Badge */}
                  {item.badge && (
                    <span className="absolute top-3 left-3 bg-brand-maroon text-brand-gold border border-brand-gold/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                      {item.badge === "Best Seller" && <Star size={10} fill="currentColor" />}
                      {item.badge === "Chef Special" && <Flame size={10} />}
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div className="space-y-2 mb-4">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-brand-maroon tracking-wide">
                      {item.name}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-brand-espresso/70 leading-relaxed line-clamp-3">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-brand-gold/10 mt-auto">
                    <span className="font-heading text-base sm:text-lg font-bold text-brand-gold">
                      {item.price}
                    </span>
                    <a
                      href="tel:08860029707"
                      className="text-xs font-semibold bg-brand-maroon hover:bg-brand-orange text-brand-ivory px-3.5 py-2 rounded-full border border-brand-gold/20 shadow-sm transition-colors duration-200"
                    >
                      Order Now
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
