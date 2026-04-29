'use client';

import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-primary font-medium tracking-widest uppercase text-sm mb-4">Get in touch</h2>
            <h3 className="text-4xl font-serif text-secondary mb-8">Ready to Start Your <span className="italic font-light">Healing Journey?</span></h3>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-warm-bg rounded-2xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-secondary">Our Sanctuary</h4>
                  <p className="text-gray-500">123 Healing Path, Ayurvedic Enclave, <br />Kerala, India - 682001</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-warm-bg rounded-2xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-secondary">Call or WhatsApp</h4>
                  <p className="text-gray-500">+91 9876 543 210</p>
                  <p className="text-gray-500">+91 0484 2345 678</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-warm-bg rounded-2xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-secondary">Email Us</h4>
                  <p className="text-gray-500">hello@elaajayurvedic.com</p>
                  <p className="text-gray-500">support@elaajayurvedic.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-primary/5 rounded-3xl border border-primary/10">
              <div className="flex items-center gap-4 mb-4">
                <MessageSquare className="text-primary" />
                <h4 className="font-serif font-bold text-secondary">Expert Consultation</h4>
              </div>
              <p className="text-sm text-gray-600 mb-6 italic">"Not sure which treatment is right for you? Our practitioners are available for a free 15-minute introductory call."</p>
              <button className="text-primary font-bold hover:underline">Schedule Free Call →</button>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-warm-bg rounded-[40px] p-1 shadow-inner overflow-hidden min-h-[400px]"
          >
            {/* Map Placeholder */}
            <div className="w-full h-full bg-gray-100 flex items-center justify-center relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                alt="Map Background" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="relative z-10 text-center p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <MapPin className="text-white" />
                </div>
                <h4 className="font-serif font-bold text-secondary text-xl mb-2">Elaaj Ayurvedic Hospital</h4>
                <p className="text-sm text-gray-500 mb-6">Open Mon - Sat | 8:00 AM - 8:00 PM</p>
                <button className="bg-white text-secondary px-6 py-2 rounded-full font-medium shadow-md hover:shadow-lg transition-all">Get Directions</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
