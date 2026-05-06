import { Leaf, Instagram, Facebook, Twitter, Youtube, Quote } from 'lucide-react';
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

          {/* Arabic Wisdom Quote Section */}
          <div className="relative">
            <div className="absolute top-0 right-0 opacity-10">
              <Quote className="w-16 h-16 text-primary" />
            </div>
            <h4 className="font-serif text-lg mb-8">حكمة العصر</h4>
            <div className="relative z-10">
              <div className="mb-6 p-6 bg-white/5 rounded-2xl border-r-4 border-primary">
                <Quote className="w-6 h-6 text-primary mb-3 opacity-60" />
                <p className="text-xl font-arabic leading-relaxed mb-4 text-right" dir="rtl">
                  "الشفاء الحقيقي لا يأتي من الدواء فقط، بل من السلام الداخلي والتوازن بين الجسد والروح"
                </p>
                <p className="text-xs text-gray-400 text-right italic" dir="rtl">
                  — الحكمة الأيورفيدية
                </p>
              </div>
              
              <div className="mt-4 p-4 bg-primary/10 rounded-xl text-center">
                <p className="text-xs text-white/70 mb-2" dir="rtl">
                طب الأيورفيدا
              </p>
              <p className="text-xs font-arabic text-white/90 leading-relaxed" dir="rtl">
                الصحة ليست مجرد غياب المرض، بل هي حالة من الرفاهية الكاملة
              </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider with Arabic touch */}
        <div className="relative pt-8 border-t border-white/5">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-secondary px-4">
            <div className="w-1 h-1 bg-primary rounded-full" />
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs text-center">
            <p>© 2026 Elaaj Ayurvedic hospital. All rights reserved.</p>
            
            {/* Arabic calligraphy separator */}
            <div className="hidden md:block text-primary/30 text-sm" dir="rtl">
              ﷽
            </div>
            
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
          
          {/* Arabic footer text */}
          <div className="mt-6 text-center">
            <p className="text-[10px] text-gray-600" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}