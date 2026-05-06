'use client';

import { motion } from 'motion/react';
import { Calendar, Phone } from 'lucide-react';

export default function AppointmentCTA() {
  return (
    <section className="py-24 bg-warm-bg relative overflow-hidden">
        {/* Background texture or soft gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-50" />
        
        <div className="max-w-5xl mx-auto px-4 relative z-10">
            <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                className="bg-white rounded-[40px] shadow-2xl p-12 md:p-20 text-center border border-primary/5"
            >
                <h2 className="text-primary font-medium tracking-widest uppercase text-sm mb-6">Begin Your Journey</h2>
                <h3 className="text-4xl md:text-6xl font-serif text-secondary mb-8 leading-tight">
                    Start Your <span className="italic font-light">Healing</span> <br className="hidden md:block" /> Journey Today
                </h3>
                <p className="text-gray-500 text-lg mb-10 max-w-2xl mx-auto">
                    Experience authentic Ayurvedic care tailored to your unique body type. Our experts are ready to guide you back to balance.
                </p>
                <motion.a
                href="tel:+971553880900"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                    boxShadow: [
                    "0px 0px 0px rgba(45, 90, 39, 0)",
                    "0px 0px 20px rgba(45, 90, 39, 0.3)",
                    "0px 0px 0px rgba(45, 90, 39, 0)"
                    ]
                }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="btn-primary inline-flex items-center gap-3 px-10 py-5 text-lg"
                >
                <Phone className="w-5 h-5" />
                    Call To Book Appointment
                </motion.a>
                
                <div className="mt-12 flex flex-wrap justify-center gap-8 text-gray-400 text-sm font-medium">
                    <p className="flex items-center gap-2 italic">✓ Consult with experts</p>
                    <p className="flex items-center gap-2 italic">✓ Authentic Kerala heritage</p>
                    <p className="flex items-center gap-2 italic">✓ Holistic approach</p>
                </div>
            </motion.div>
        </div>
    </section>
  );
}
