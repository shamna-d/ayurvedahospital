"use client";

import { motion } from "motion/react";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN - Contact Info */}
          <div dir="ltr">
            {/* Section Header - More compact */}
            <div className="text-center md:text-left">
              <h2 className="text-primary font-semibold tracking-widest uppercase text-sm mb-2">
                Get in touch
              </h2>
              <h3 className="text-3xl md:text-4xl font-serif text-secondary mb-8 leading-tight">
                Ready to Start Your{" "}
                <span className="italic font-light text-primary/80">Healing Journey?</span>
              </h3>
            </div>

            {/* Contact Items - Reduced spacing */}
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-10 h-10 bg-warm-bg rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-base font-serif font-bold text-secondary mb-1">Our Location</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Al Jaber Building, M Floor<br />
                    Sheikh Hamad Bin Abdullah Street<br />
                    Fujairah, UAE
                  </p>
                  <p className="text-gray-400 text-xs leading-relaxed mt-2 pt-1 border-t border-gray-100" dir="rtl">
                    بناية الجابر، الطابق الميزانين<br />
                    شارع الشيخ حمد بن عبد الله<br />
                    الفجيرة، الإمارات العربية المتحدة
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-10 h-10 bg-warm-bg rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-base font-serif font-bold text-secondary mb-1">Call or WhatsApp</h4>
                  <div className="space-y-0.5 text-gray-600 text-sm">
                    <a href="tel:+971553880900" className="hover:text-primary transition block">+971 553 880 900</a>
                    <a href="tel:095010740" className="hover:text-primary transition block">095 010 740</a>
                  </div>
                  <p className="text-gray-400 text-xs mt-2 pt-1 border-t border-gray-100" dir="rtl">
                    +٩٧١ ٥٥٣ ٨٨٠ ٩٠٠<br />
                    ٠٩٥ ٠١٠ ٧٤٠
                  </p>
                </div>
              </div>

              {/* Email & Website */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-10 h-10 bg-warm-bg rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-base font-serif font-bold text-secondary mb-1">Email & Website</h4>
                  <div className="space-y-0.5 text-gray-600 text-sm">
                    <a href="mailto:elaajayurcare@gmail.com" className="hover:text-primary transition break-all block">
                      elaajayurcare@gmail.com
                    </a>
                    <a href="https://www.elaajayurcare.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition block">
                      www.elaajayurcare.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Card - Compact */}
            <div className="mt-8 p-5 bg-gradient-to-br from-primary/5 to-transparent rounded-xl border border-primary/15">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="text-primary w-4 h-4" />
                <h4 className="font-serif font-bold text-secondary">Expert Consultation</h4>
              </div>
              <p className="text-gray-600 text-xs italic mb-3 leading-relaxed">
                “Not sure which treatment is right for you? Our Ayurvedic specialists are available to guide your healing journey.”
              </p>
              <p className="text-gray-400 text-[11px] italic mb-3 border-r-2 border-primary/20 pr-2" dir="rtl">
                “لست متأكداً من العلاج المناسب لك؟ أخصائيو الأيورفيدا لدينا جاهزون لإرشادك في رحلة الشفاء.”
              </p>
              <button className="text-primary font-semibold text-sm hover:gap-2 inline-flex items-center gap-1 transition-all group">
                Book Appointment 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN - Map (Matches height naturally) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-warm-bg rounded-[40px] p-1 shadow-inner overflow-hidden h-full"
          >
            <div className="w-full aspect-[4/3] md:aspect-square rounded-[36px] overflow-hidden relative">
              {/* Real Google Map (Exact Place) */}
              <iframe
                src="https://www.google.com/maps?q=Elaaj+Ayur+Care+Ayurvedic+treatment+center+Fujairah+25.1212908,56.3534682&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              ></iframe>

              {/* Overlay Card - More compact */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md rounded-xl p-3 shadow-lg max-w-[220px]">
                <h4 className="font-serif font-bold text-secondary text-sm mb-0.5">
                  Elaaj Ayur Care
                </h4>
                <p className="text-xs text-gray-500 mb-1">Fujairah, UAE</p>
                <p className="text-[11px] text-gray-400 mb-2">
                  Sheikh Hamad Bin Abdullah St
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=25.1212908,56.3534682"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary text-white px-3 py-1.5 rounded-full text-xs font-medium shadow hover:shadow-md transition"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}