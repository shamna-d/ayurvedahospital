'use client';

import { motion } from 'motion/react';
import { Leaf, Phone, Calendar, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-warm-bg/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
          <div className="rounded-lg flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="Elaaj Ayurvedic Logo"
              width={36}
              height={36}
              className="rounded"
            />
          </div>
            <span className="text-2xl font-serif font-bold text-secondary tracking-tight">
              Elaaj <span className="text-primary italic font-light font-cormorant">Ayurvedic</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-secondary">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#treatments" className="hover:text-primary transition-colors">Treatments</a>
            <a href="#benefits" className="hover:text-primary transition-colors">Benefits</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2 text-sm px-6 py-2"
            >
              <Calendar className="w-4 h-4" />
              Book Now
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-secondary p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-warm-bg border-b border-gray-100 absolute w-full px-4 py-6 shadow-xl"
        >
          <div className="flex flex-col gap-4 text-center">
            <a href="#about" onClick={() => setIsOpen(false)} className="py-2 text-secondary hover:text-primary">About</a>
            <a href="#treatments" onClick={() => setIsOpen(false)} className="py-2 text-secondary hover:text-primary">Treatments</a>
            <a href="#benefits" onClick={() => setIsOpen(false)} className="py-2 text-secondary hover:text-primary">Benefits</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="py-2 text-secondary hover:text-primary">Contact</a>
            <button className="btn-primary w-full mt-2">Book Appointment</button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
