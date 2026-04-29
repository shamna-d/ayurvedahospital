'use client';

import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

const highlights = [
  { icon: ShieldCheck, title: "Authentic Methods", text: "Rooted in ancient Kerala traditions." },
  { icon: HeartPulse, title: "Personalized Care", text: "Treatments tailored to your Prakriti." },
  { icon: CheckCircle2, title: "Natural Approach", text: "100% herbal & chemical-free healing." },
  { icon: Sparkles, title: "Relaxing Vibe", text: "Peaceful environment for mental solace." }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.6 }}
                className="pt-12"
              >
                <img 
                  src="https://images.unsplash.com/photo-1523459178261-028135da2714?auto=format&fit=crop&q=80&w=600" 
                  alt="Ayurvedic Herbs" 
                  className="rounded-2xl shadow-lg aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=600" 
                  alt="Spa Therapy" 
                  className="rounded-2xl shadow-lg aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary p-8 rounded-full border-8 border-white shadow-xl hidden md:block">
              <span className="text-white text-xl font-serif text-center block">EST.<br/>1998</span>
            </div>
          </div>

          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-primary font-medium tracking-widest uppercase text-sm mb-4">About Elaaj Ayurvedic</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-secondary mb-6 leading-tight">
              Where Ancient <span className="italic font-light">Heritage</span> Meets Modern <span className="italic font-light">Excellence</span>
            </h3>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              At Elaaj Ayurvedic, we believe that true healing happens when the body, mind, and spirit are in perfect harmony. Our hospital combines centuries-old Ayurvedic wisdom with professional clinical standards to provide a sanctuary of health.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-secondary">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <motion.div 
              whileHover={{ x: 10 }}
              className="mt-10 inline-flex items-center gap-2 text-primary font-medium cursor-pointer group"
            >
              <span>Learn more about our philosophy</span>
              <div className="w-8 h-[1px] bg-primary transition-all group-hover:w-12" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
