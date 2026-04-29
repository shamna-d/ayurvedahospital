'use client';

import { motion } from 'motion/react';
import { Zap, Shield, Moon, Sun, Brain } from 'lucide-react';

const benefits = [
  { icon: Shield, title: "Detoxifies Naturally", desc: "Purifies the blood and eliminates toxins via Panchakarma." },
  { icon: Moon, title: "Stress Relief", desc: "Balances cortisol levels and improves sleep quality." },
  { icon: Zap, title: "Boosts Immunity", desc: "Strengthens your body's natural defense mechanism." },
  { icon: Brain, title: "Mental Clarity", desc: "Enhances focus and balances emotional well-being." },
  { icon: Sun, title: "Radiant Skin", desc: "Deeply nourishes tissues for natural, healthy glow." }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-secondary overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-primary/80 font-medium tracking-widest uppercase text-xs mb-4">Why Ayurveda?</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              Reclaim Your <span className="italic text-primary">Vitality</span> <br />
              Through Nature’s Plan
            </h3>
            <p className="text-gray-400 mb-10 text-lg">
              Ayurveda doesn't just treat symptoms; it addresses the root cause of ailments by balancing your unique Doshas (Vata, Pitta, Kapha).
            </p>
            <div className="space-y-8">
              {benefits.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-primary/20 group-hover:border-primary transition-all">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-serif text-white group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative bg-white/5 p-4 rounded-[40px] border border-white/10">
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1000" 
              alt="Meditation" 
              className="rounded-[32px] w-full shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 glass-card p-8 rounded-3xl hidden md:block max-w-[240px]">
              <p className="text-primary font-bold text-4xl mb-1 italic">98%</p>
              <p className="text-secondary text-sm font-medium">Success rate in chronic pain management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
