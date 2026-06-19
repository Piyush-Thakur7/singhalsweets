import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit Indian phone number';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message cannot be empty';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      setIsSubmitted(true);
      // Save to local storage as mock submission
      const submissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      submissions.push({ ...formData, date: new Date().toISOString() });
      localStorage.setItem('contact_submissions', JSON.stringify(submissions));
      // Reset form
      setFormData({ name: '', phone: '', message: '' });
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-brand-ivory text-brand-espresso border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="font-heading font-semibold text-brand-maroon tracking-widest text-sm uppercase block mb-2">
            Reach us
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-wide mb-4">
            Contact & Location
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-brand-maroon text-brand-ivory p-6 sm:p-8 rounded-2xl border border-brand-gold/30 shadow-md">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-gold mb-6 tracking-wide">
                Get In Touch
              </h3>

              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <span className="p-2.5 rounded-lg bg-brand-ivory/10 text-brand-gold border border-brand-gold/20">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-sm tracking-wide text-brand-gold">Address</h4>
                    <p className="text-sm text-brand-ivory/85 mt-1 leading-relaxed">
                      Dankour Rd, opp. Agrasen Inter College, Heera Colony, Sikandrabad, Uttar Pradesh 203205
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <span className="p-2.5 rounded-lg bg-brand-ivory/10 text-brand-gold border border-brand-gold/20">
                    <Phone size={20} />
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-sm tracking-wide text-brand-gold">Phone</h4>
                    <a
                      href="tel:08860029707"
                      className="block text-sm text-brand-ivory/85 hover:text-brand-gold transition-colors duration-200 mt-1"
                    >
                      08860029707 (Click to Call)
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <span className="p-2.5 rounded-lg bg-brand-ivory/10 text-brand-gold border border-brand-gold/20">
                    <Clock size={20} />
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-sm tracking-wide text-brand-gold">Hours of Operation</h4>
                    <p className="text-sm text-brand-ivory/85 mt-1 leading-relaxed">
                      Monday – Sunday<br />
                      8:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Google Map Iframe */}
            <div className="rounded-2xl overflow-hidden border-2 border-brand-gold/30 shadow-md h-80">
              <iframe
                title="Singhal Sweets Location Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.3082536830573!2d77.6938923761755!3d28.455171792138137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c95029315d18d%3A0xe54d90938f38d3ab!2sSinghal%20Sweets!5e0!3m2!1sen!2sin!4v1718790000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-brand-maroon/5 border border-brand-gold/20 p-6 sm:p-8 rounded-2xl shadow-sm">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-maroon mb-6 tracking-wide">
              Send Us a Message
            </h3>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-brand-maroon text-brand-ivory p-6 rounded-xl border border-brand-gold/30 flex flex-col items-center text-center space-y-3"
              >
                <CheckCircle2 size={48} className="text-brand-gold animate-bounce" />
                <h4 className="font-heading text-lg font-bold">Message Sent Successfully!</h4>
                <p className="text-sm text-brand-ivory/80 max-w-sm">
                  Thank you for reaching out. We will get back to you shortly regarding your request.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 text-xs font-bold text-brand-gold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name field */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-brand-espresso mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full bg-brand-ivory border ${
                      errors.name ? 'border-red-500' : 'border-brand-gold/40'
                    } rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold text-brand-espresso`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Phone field */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-brand-espresso mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full bg-brand-ivory border ${
                      errors.phone ? 'border-red-500' : 'border-brand-gold/40'
                    } rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold text-brand-espresso`}
                    placeholder="e.g. 9876543210"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-brand-espresso mb-1">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full bg-brand-ivory border ${
                      errors.message ? 'border-red-500' : 'border-brand-gold/40'
                    } rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold text-brand-espresso resize-none`}
                    placeholder="Tell us what you would like to order or ask"
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-brand-orange hover:bg-brand-gold text-brand-ivory hover:text-brand-espresso font-bold py-3.5 rounded-full border border-brand-gold/30 shadow-md transition-colors duration-200"
                >
                  Send Message
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
