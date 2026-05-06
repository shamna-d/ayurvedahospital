'use client';

import { motion } from 'motion/react';
import { ArrowRight, Leaf } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient & Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-warm-bg to-secondary/5" />
        <div className="absolute top-20 right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              <span>Ancient Wisdom for Modern Life</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-secondary leading-[1.1] mb-6">
              Healing <span className="italic font-light text-primary font-cormorant">Naturally</span>, <br />
              Living Holistically
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              Experience the transformative power of authentic Ayurvedic therapies combined with modern care for a life of complete wellness and balance.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="tel:+971553880900"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary group inline-flex items-center"
              >
                Call to Book Appointment
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline inline-block"
                href="#treatments"
              >
                Explore Treatments
              </motion.a>
            </div>

            <div className="mt-12 flex gap-8 border-t border-gray-200 pt-8">
              <div>
                <p className="text-3xl font-serif text-secondary font-bold">25+</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-secondary font-bold">10k+</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">Happy Patients</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-secondary font-bold">15+</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">Specialists</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-[12px] border-white/50 backdrop-blur-sm mb-16">
              <img 
                src="https://images.pexels.com/photos/6187848/pexels-photo-6187848.jpeg?auto=format&fit=crop&q=80&w=1000" 
                alt="Ayurvedic Treatment" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Soft Ornaments */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl z-0" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 rounded-full blur-2xl z-0" />
            
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 glass-card p-6 rounded-2xl shadow-xl z-20 hidden md:block"
            >
              <div className="flex flex-col gap-2 text-center">
                {/* Decorative Rating / Trust Dots */}
                <div className="flex justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-3 h-3 bg-yellow-400 rounded-full" />
                  ))}
                </div>

                {/* Arabic */}
                <p dir="rtl" className="text-lg font-semibold text-secondary font-arabic">
                  رعاية أيورفيدية أصيلة
                </p>

                {/* English */}
                <p className="text-sm font-medium text-gray-700">
                  Authentic Ayurvedic Care
                </p>

                {/* Supporting Subtitle */}
                <p dir="rtl" className="text-xs text-gray-500 font-arabic">
                  ممارسون تقليديون معتمدون
                </p>

                <p className="text-xs text-gray-400">
                  Certified Traditional Practitioners
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
