import { Leaf, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-24 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-full lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
            <div className="rounded-lg flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Elaaj Ayurvedic Logo"
                width={36}
                height={36}
                className="rounded"
              />
            </div>
              <span className="text-2xl font-serif font-bold tracking-tight">
                Elaaj <span className="text-primary italic font-light font-cormorant">Ayurvedic</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Reviving the ancient traditions of Ayurvedic healing to provide comprehensive wellness for the modern world. Dedicated to your health since 1998.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-8">Treatments</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Panchakarma Detox</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Stress Management</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pain Relief Therapy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Skin & Hair Care</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Immunity Boosting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-8">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#about" className="hover:text-primary transition-colors">Our Story</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Featured Services</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Practitioners</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Career</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-8">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6">Receive wellness tips and updates directly in your inbox.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <button 
                type="submit" 
                className="absolute right-2 top-2 bottom-2 bg-primary px-4 rounded-full text-xs font-bold hover:bg-white hover:text-secondary transition-all"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs text-center">
          <p>© 2026 Elaaj Ayurvedic hospital. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
