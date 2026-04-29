'use client';

import { motion } from 'motion/react';
import { Droplets, Wind, Sparkles, Shield } from 'lucide-react';

export default function HospitalGallery() {
  const images = [
    "/elaaj-6.jpg",
    "/elaaj-4.jpg",
    "/elaaj-2.jpg",
    "/elaaj-3.jpg",
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Pure & Sacred Space</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-serif text-secondary mb-6">
              The Need for <span className="text-primary">Cleanliness</span> & Serene Lounge
            </h3>
            
            <p className="text-gray-600 leading-relaxed mb-4">
              In Ayurveda, cleanliness is not just about hygiene—it's a sacred practice that purifies the mind, body, and spirit. Our hospital maintains the highest standards of purity, ensuring every treatment space, lounge area, and consultation room resonates with positive energy and healing vibrations.
            </p>
            
            <p className="text-gray-600 leading-relaxed mb-6">
              Step into our tranquil lounge where natural light meets traditional architecture, creating a sanctuary for deep relaxation and recovery. Every corner is designed to promote healing through serenity.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-secondary text-sm">Sterile Environment</p>
                  <p className="text-xs text-gray-500">UV sanitized spaces</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Wind className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-secondary text-sm">Air Purified</p>
                  <p className="text-xs text-gray-500">HEPA filtration system</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-secondary text-sm">Aromatherapy</p>
                  <p className="text-xs text-gray-500">Essential oil diffusers</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-secondary text-sm">24/7 Sterilization</p>
                  <p className="text-xs text-gray-500">Medical grade protocols</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Rotating Image Gallery */}
          <div className="relative">
            {/* Main Rotating Images - Eclipse style border */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20"
              style={{ width: "100%", height: "100%" }}
            />
            
            <div className="relative grid grid-cols-2 gap-4">
              {images.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? -2 : 2 }}
                  className="relative group"
                  style={{
                    transform: `rotate(${idx % 2 === 0 ? '-3deg' : '3deg'})`
                  }}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                    <img 
                      src={img} 
                      alt={`Hospital interior ${idx + 1}`}
                      className="w-full aspect-square object-cover"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  {/* Curved Border Effect */}
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/20 via-transparent to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-sm" />
                </motion.div>
              ))}
            </div>

            {/* Eclipse-style decorative ring */}
            <motion.div
              animate={{ rotate: [0, -360] }}
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
              className="absolute -top-8 -right-8 w-32 h-32 rounded-full border border-primary/10"
            />
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full border border-primary/15"
            />

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg z-10"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">Certified Clean Facility</span>
              </div>
            </motion.div>

            {/* Arabic Ornamental Touch */}
            <div className="absolute -top-6 -left-6 text-4xl opacity-10">
              ☪
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}