'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

// List of insurance companies with their logo paths and names
// Note: You'll need to add actual logo image files to your public folder
// For now, we use placeholder images with company names
const insuranceCompanies = [
  { name: 'ALMBUHAIRA', logo: '/images/insurance/albuhaira.svg', fallbackColor: '#0033A0' },
  { name: 'AXA', logo: '/images/insurance/axa.png', fallbackColor: '#0033A0' },
  { name: 'GlobeMed', logo: '/images/insurance/globemed.jpg', fallbackColor: '#0033A0' },
  { name: 'Almadallah', logo: '/images/insurance/almadallah.png', fallbackColor: '#0033A0' },
  { name: 'ADNIC', logo: '/images/insurance/adnic.png', fallbackColor: '#0033A0' },
  { name: 'Bupa', logo: '/images/insurance/bupa.svg', fallbackColor: '#00A3E0' },
  { name: 'Inayah', logo: '/images/insurance/inayah.jpg', fallbackColor: '#00A3E0' },
  { name: 'NAS', logo: '/images/insurance/nas.png', fallbackColor: '#6C3B2A' },
  { name: 'Daman', logo: '/images/insurance/daman.svg', fallbackColor: '#009639' },
  { name: 'Neuron Group', logo: '/images/insurance/neuron.png', fallbackColor: '#5C2D91' },
  { name: 'Nextcare', logo: '/images/insurance/nextcare.png', fallbackColor: '#00AEEF' },
  { name: 'SAICOHEALTH', logo: '/images/insurance/saicohealth.png', fallbackColor: '#2E8B57' },
  { name: 'NOW Health International', logo: '/images/insurance/now-health.png', fallbackColor: '#FF6B35' },
  { name: 'MetLife', logo: '/images/insurance/metlife.png', fallbackColor: '#003D6B' },
  { name: 'Aetna', logo: '/images/insurance/aetna.png', fallbackColor: '#C8102E' },
  { name: 'FMC Network Line', logo: '/images/insurance/fmc.png', fallbackColor: '#7C7C7C' },
  { name: 'Sukoon Insurance', logo: '/images/insurance/sukoon.png', fallbackColor: '#00B5E2' },
  { name: 'NGI', logo: '/images/insurance/ngi.png', fallbackColor: '#00B5E2' },
  { name: 'ALLIANZ', logo: '/images/insurance/allianz.png', fallbackColor: '#00B5E2' },
  { name: 'Mednet', logo: '/images/insurance/mednet.png', fallbackColor: '#00B5E2' },
];

// Duplicate the array for seamless infinite scrolling
const duplicatedCompanies = [...insuranceCompanies, ...insuranceCompanies];

interface InsuranceMarqueeProps {
  direction?: 'left' | 'right';
  speed?: number; // seconds per scroll cycle
}

function MarqueeRow({ companies, direction = 'left', speed = 20 }: InsuranceMarqueeProps & { companies: typeof insuranceCompanies }) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    let animationId: number;
    let startTime: number | null = null;
    let paused = false;

    const animate = (timestamp: number) => {
      if (paused) {
        startTime = null;
        animationId = requestAnimationFrame(animate);
        return;
      }
      if (startTime === null) {
        startTime = timestamp;
        animationId = requestAnimationFrame(animate);
        return;
      }

      const elapsed = timestamp - startTime;
      const duration = speed * 1000;
      const progress = (elapsed % duration) / duration;
      
      // Calculate translation percentage
      // For seamless loop, we translate from 0% to -50% of the container width
      let translatePercent = progress * 50;
      if (direction === 'right') {
        translatePercent = -translatePercent + 50;
      }
      
      row.style.transform = `translateX(-${translatePercent}%)`;
      
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Pause animation on hover
    const handleMouseEnter = () => { paused = true; };
    const handleMouseLeave = () => { paused = false; startTime = null; };
    
    row.addEventListener('mouseenter', handleMouseEnter);
    row.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      row.removeEventListener('mouseenter', handleMouseEnter);
      row.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [direction, speed]);

  return (
    <div className="marquee-container overflow-hidden w-full py-4 bg-white/50 backdrop-blur-sm">
      <div
        ref={rowRef}
        className="marquee-track flex items-center gap-8 md:gap-12 whitespace-nowrap will-change-transform"
        style={{ width: 'fit-content' }}
      >
        {companies.map((company, idx) => (
          <div
            key={`${company.name}-${idx}`}
            className="flex-shrink-0 w-32 md:w-40 h-20 md:h-24 bg-white rounded-xl shadow-md flex items-center justify-center p-3 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Attempt to load actual image, fallback to colored div with text */}
              <div 
                className="w-full h-full flex items-center justify-center rounded-lg"
                style={{ backgroundColor: company.fallbackColor + '10' }}
              >
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="max-w-full max-h-full object-contain opacity-90 hover:opacity-100 transition-opacity"
                  onError={(e) => {
                    // Fallback: show company initial or name
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('.fallback-text')) {
                      const fallback = document.createElement('span');
                      fallback.className = 'fallback-text text-xs md:text-sm font-semibold text-center px-1';
                      const shortName = company.name.split(' ')[0];
                      fallback.textContent = shortName;
                      fallback.style.color = company.fallbackColor;
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InsuranceMarquee() {
  // Split companies into two rows for varied display
  const midPoint = Math.ceil(insuranceCompanies.length / 2);
  const row1Companies = [...insuranceCompanies.slice(0, midPoint), ...insuranceCompanies.slice(0, midPoint)];
  const row2Companies = [...insuranceCompanies.slice(midPoint), ...insuranceCompanies.slice(midPoint)];

  return (
    <section className="insurance-marquee w-full py-8 bg-gradient-to-r from-warm-bg via-white to-warm-bg">
      <div className="container mx-auto px-4 mb-6 text-center">
        <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-2">
          We Accept All Major Insurances
        </h2>
        <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full"></div>
      </div>
      
      <div className="space-y-6">
        {/* Row 1 - moving left */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-warm-bg to-transparent pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-warm-bg to-transparent pointer-events-none"></div>
          <MarqueeRow companies={row1Companies} direction="left" speed={25} />
        </div>
        
        {/* Row 2 - moving right (opposite direction for visual interest) */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
          <MarqueeRow companies={row2Companies} direction="right" speed={30} />
        </div>
      </div>

    </section>
  );
}