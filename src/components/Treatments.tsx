"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Droplet,
  Flower2,
  Waves,
  Wind,
  Timer,
  UserCheck,
  Accessibility,
  Sparkle,
  Heart,
  X,
  CheckCircle,
  Star,
  Shield,
  Clock,
  ThumbsUp,
} from "lucide-react";

const treatments = [
  {
    name: "Kizhi",
    icon: Flower2,
    desc: "Bolas treatment for muscle pain & joint issues.",
    fullDesc:
      "Kizhi is a traditional Ayurvedic therapy involving heated herbal poultices applied to affected areas. The boluses are filled with medicinal herbs, rice, or sand, then warmed in medicated oil and gently massaged into the body. This deep tissue treatment penetrates muscles, relieves chronic pain, reduces inflammation, and improves blood circulation.",
    benefits: [
      "Relieves chronic muscle pain",
      "Reduces joint inflammation",
      "Improves blood circulation",
      "Detoxifies deep tissues",
      "Enhances mobility",
    ],
    whyForYou:
      "If you're suffering from chronic back pain, arthritis, or sports injuries that haven't responded to常规 treatments, Kizhi provides deep, targeted relief without side effects.",
    idealFor: [
      "Chronic back pain",
      "Arthritis",
      "Sports injuries",
      "Muscle stiffness",
      "Post-workout recovery",
    ],
    duration: "45-60 mins",
    image: "/treatment-6.jpeg",
  },
  {
    name: "Thakradhara",
    icon: Waves,
    desc: "Cooling stream of medicated buttermilk on the forehead.",
    fullDesc:
      "Thakradhara is a unique therapy where medicated buttermilk is poured in a continuous stream over the forehead. The buttermilk is prepared with specific herbs that have cooling and soothing properties. This treatment is excellent for stress relief, insomnia, and skin conditions while calming the nervous system.",
    benefits: [
      "Reduces stress and anxiety",
      "Improves sleep quality",
      "Treats skin conditions",
      "Cools pitta dosha",
      "Enhances mental clarity",
    ],
    whyForYou:
      "Perfect if you're dealing with stress-related insomnia, scalp psoriasis, or frequent headaches - this cooling therapy brings instant relief and mental calm.",
    idealFor: [
      "Stress and anxiety",
      "Insomnia",
      "Scalp psoriasis",
      "Migraines",
      "Burnout recovery",
    ],
    duration: "50-70 mins",
    image: "/treatment-5.jpeg",
  },
  {
    name: "Njavara Kizhi",
    icon: Sparkle,
    desc: "Rice-based therapy for strength and skin glow.",
    fullDesc:
      "Njavara Kizhi uses special red rice (Njavara) cooked in medicated milk and herbal decoctions, tied into boluses, and applied to the body. This rejuvenating therapy strengthens muscles, nourishes skin, improves complexion, and is particularly beneficial for sports injuries, muscle wasting, and neurological disorders.",
    benefits: [
      "Strengthens muscles and nerves",
      "Improves skin texture and glow",
      "Treats sports injuries",
      "Rejuvenates aging tissues",
      "Boosts stamina",
    ],
    whyForYou:
      "Ideal for athletes recovering from injuries, new mothers needing rejuvenation, or anyone experiencing muscle weakness and dull skin.",
    idealFor: [
      "Sports recovery",
      "Post-natal care",
      "Muscle weakness",
      "Dull skin",
      "Aging concerns",
    ],
    duration: "55-70 mins",
    image: "/treatment-6.jpeg",
  },
  {
    name: "Sirodhara",
    icon: Droplet,
    desc: "Rhythmic pouring of medicated oil for mental peace.",
    fullDesc:
      "Sirodhara involves a gentle, continuous stream of warm medicated oil poured onto the forehead. This deeply relaxing treatment induces a meditative state, balances the mind, and alleviates mental and emotional disorders. It's highly effective for insomnia, anxiety, migraines, and hypertension.",
    benefits: [
      "Deep mental relaxation",
      "Treats insomnia and migraines",
      "Reduces anxiety and stress",
      "Balances nervous system",
      "Improves memory and focus",
    ],
    whyForYou:
      "Best for high-stress professionals, students during exam season, or anyone whose mind never seems to 'switch off' at night.",
    idealFor: [
      "Anxiety disorders",
      "Chronic migraines",
      "High blood pressure",
      "Mental fatigue",
      "Memory issues",
    ],
    duration: "40-60 mins",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Pizhichil",
    icon: Wind,
    desc: "Luxurious oil bath for revitalization & neuro-disorders.",
    fullDesc:
      "Pizhichil combines heat therapy and oleation where warm medicated oil is poured rhythmically over the body followed by gentle massage. This royal treatment is highly effective for neurological disorders, arthritis, sports injuries, and overall rejuvenation. It promotes deep relaxation and cellular regeneration.",
    benefits: [
      "Treats neurological disorders",
      "Relieves arthritis and joint pain",
      "Promotes deep relaxation",
      "Improves blood circulation",
      "Rejuvenates entire body",
    ],
    whyForYou:
      "Recommended for those with neurological conditions like sciatica, Parkinson's, or anyone seeking a royal rejuvenation experience.",
    idealFor: [
      "Sciatica",
      "Rheumatoid arthritis",
      "Neurological disorders",
      "Luxury wellness",
      "Deep rejuvenation",
    ],
    duration: "60-75 mins",
    image: "/treatment-8.jpeg",
  },
  {
    name: "Abhayangam",
    icon: Heart,
    desc: "Traditional full-body massage with medicated oils.",
    fullDesc:
      "Abhyangam is a synchronized full-body massage performed by two therapists using warm medicated oils. This treatment improves circulation, removes toxins, reduces stress, and promotes longevity. The rhythmic strokes penetrate deep tissues, releasing tension and balancing all three doshas.",
    benefits: [
      "Improves blood circulation",
      "Removes toxins from body",
      "Reduces muscle tension",
      "Improves skin texture",
      "Promotes sound sleep",
    ],
    whyForYou:
      "Your go-to treatment for overall wellness - whether you're tired after travel, sitting at a desk all day, or just need a reset button.",
    idealFor: [
      "Overall wellness",
      "Travel fatigue",
      "Desk job recovery",
      "Toxin removal",
      "Sleep improvement",
    ],
    duration: "45-60 mins",
    image:
      "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Parental Care",
    icon: UserCheck,
    desc: "Specialized Ayurvedic care for new mothers and elders.",
    fullDesc:
      "Our specialized parental care program offers customized Ayurvedic treatments for new mothers (post-natal care) and elderly individuals. It includes gentle massages, dietary guidance, herbal supplements, and lifestyle advice to restore strength, boost immunity, and maintain vitality at different life stages.",
    benefits: [
      "Post-natal recovery support",
      "Boosts immunity in elderly",
      "Improves bone health",
      "Enhances mental well-being",
      "Personalized care plans",
    ],
    whyForYou:
      "Designed for new mothers needing post-partum recovery, or elderly parents who need gentle, loving care for age-related issues.",
    idealFor: [
      "Post-natal recovery",
      "Elderly parents",
      "Low immunity",
      "Bone health",
      "Gentle care",
    ],
    duration: "50-70 mins",
    image:
      "https://images.unsplash.com/photo-1535571393765-ea44927160be?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Herbal Face Care",
    icon: Sparkle,
    desc: "Fruit & herb based therapy for natural radiance.",
    fullDesc:
      "Herbal Face Care uses natural ingredients like fruits, herbs, and Ayurvedic formulations to cleanse, exfoliate, and nourish the skin. This chemical-free treatment addresses acne, pigmentation, aging signs, and dullness, leaving your skin naturally radiant and healthy without any side effects.",
    benefits: [
      "Natural chemical-free treatment",
      "Reduces acne and pigmentation",
      "Anti-aging benefits",
      "Improves skin elasticity",
      "Enhances natural glow",
    ],
    whyForYou:
      "Choose this if you're tired of chemical facials that irritate your skin or if you want a natural, lasting glow without side effects.",
    idealFor: [
      "Acne-prone skin",
      "Pigmentation",
      "Aging skin",
      "Chemical-sensitive skin",
      "Natural glow seekers",
    ],
    duration: "35-50 mins",
    image: "/treatment-4.jpeg",
  },
  {
    name: "Shiro Vasti",
    icon: Timer,
    desc: "Holding medicated oil on head for chronic ailments.",
    fullDesc:
      "Shiro Vasti involves retaining warm medicated oil on the head using a specially designed leather cap. This intensive treatment targets chronic headaches, sinusitis, facial paralysis, insomnia, and stress-related disorders. The oil is maintained at therapeutic temperature for up to 60 minutes for deep penetration.",
    benefits: [
      "Treats chronic headaches",
      "Relieves sinusitis",
      "Helps with facial paralysis",
      "Deeply nourishes scalp",
      "Balances prana vata",
    ],
    whyForYou:
      "Specifically for those suffering from chronic sinus issues, migraine that medication can't fix, or scalp dryness with hair fall.",
    idealFor: [
      "Chronic sinusitis",
      "Migraine",
      "Scalp dryness",
      "Hair fall",
      "Facial paralysis recovery",
    ],
    duration: "50-60 mins",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000",
  },
];

// Quick Match Component - helps users find their treatment
function TreatmentMatcher({ onSelect }) {
  const concerns = [
    "Chronic Pain",
    "Stress & Anxiety",
    "Skin Issues",
    "Post-natal Care",
    "Neurological",
    "Sports Recovery",
    "Anti-aging",
  ];

  return (
    <div className="mb-12 bg-gradient-to-r from-primary/5 to-warm-bg/30 rounded-2xl p-6 border border-primary/10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
            <ThumbsUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-secondary">
              Not sure where to start?
            </h4>
            <p className="text-sm text-gray-500">
              Tell us your concern & get matched instantly
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {concerns.map((concern, idx) => (
            <button
              key={idx}
              onClick={() => {
                const matched = treatments.find((t) =>
                  t.idealFor.some((i) =>
                    i.toLowerCase().includes(concern.toLowerCase()),
                  ),
                );
                if (matched) onSelect(matched);
              }}
              className="px-4 py-1.5 bg-white rounded-full text-xs font-medium text-secondary hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              {concern}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Treatments() {
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  return (
    <>
      <section
        id="treatments"
        className="py-24 bg-warm-bg relative overflow-hidden"
      >
        {/* Decorative background line — weaves behind the grid */}
        {/* <div className="absolute inset-0 pointer-events-none">
          <svg
            className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-7xl h-full text-green-300"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0,60 C180,10 320,160 500,90 C680,20 820,140 1000,70
                 C830,280 680,380 500,320 C320,260 170,360 0,320
                 C180,520 330,650 500,580 C670,510 820,630 1000,560
                 C830,780 680,860 500,810 C320,760 170,880 0,850"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 14"
            />
          </svg>
        </div> */}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              Holistic Therapies
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif text-secondary mb-4">
              Our Signature Treatments
            </h3>
            <p className="text-gray-600">
              Discover time-tested Ayurvedic therapies meticulously performed to
              rejuvenate your soul and heal your body.
            </p>
          </div>

          <TreatmentMatcher onSelect={setSelectedTreatment} />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
              >
                {/* Curved corner image */}
                {/* Flush Edge-to-Edge Corner Fit */}
                <div className="absolute top-0 right-0 w-45 h-45 rounded-tr-3xl rounded-bl-full rounded-tl-sm rounded-br-sm overflow-hidden shadow-sm group-hover:scale-105 transition-all duration-500 z-10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-80"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom left, black 40%, transparent 90%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom left, black 40%, transparent 90%)",
                    }}
                  />
                </div>

                <div className="w-7 h-7 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                  <item.icon className="w-3 h-3 text-primary group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-serif font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                  <span className="block pr-28">
                    {item.name.split(" ").slice(0, 2).join(" ")}
                  </span>
                  {item.name.split(" ").length > 2 && (
                    <span className="block">
                      {item.name.split(" ").slice(2).join(" ")}
                    </span>
                  )}
                </h4>

                <p className="text-gray-500 text-sm leading-relaxed mb-3">
                  <span className="block pr-16">
                    {item.desc.split(" ").slice(0, 2).join(" ")}
                  </span>
                  {item.desc.split(" ").length > 2 && (
                    <span className="block">
                      {item.desc.split(" ").slice(2).join(" ")}
                    </span>
                  )}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.idealFor.slice(0, 3).map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-[10px] bg-primary/5 text-primary px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {item.idealFor.length > 3 && (
                    <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                      +{item.idealFor.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 mb-4">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-400">{item.duration}</span>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
                  <button
                    onClick={() => setSelectedTreatment(item)}
                    className="text-xs font-semibold text-primary uppercase tracking-tighter hover:underline transition-all cursor-pointer flex items-center gap-1"
                  >
                    Learn More
                    <span className="text-primary group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Card - Details View */}
      <AnimatePresence>
        {selectedTreatment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTreatment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedTreatment(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <X className="w-5 h-5 text-secondary" />
              </button>

              <div className="grid md:grid-cols-2 h-full">
                {/* Image Section */}
                <div className="relative h-64 md:h-full">
                  <img
                    src={selectedTreatment.image}
                    alt={selectedTreatment.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r" />

                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                        Certified Authentic
                      </span>
                    </div>
                  </motion.div>

                  {/* Duration on image */}
                  <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <Clock className="w-3 h-3 text-white inline mr-1" />
                    <span className="text-xs text-white">
                      {selectedTreatment.duration}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8 overflow-y-auto">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <selectedTreatment.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-secondary">
                      {selectedTreatment.name}
                    </h3>
                  </div>

                  {/* "Why This Treatment For You" Section */}
                  <div className="mb-6 p-4 bg-gradient-to-r from-primary/10 to-warm-bg/30 rounded-xl border-l-4 border-primary">
                    <div className="flex items-start gap-2">
                      <Star className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-1">
                          ✨ Why This Treatment For You?
                        </h4>
                        <p className="text-secondary font-medium text-sm leading-relaxed">
                          {selectedTreatment.whyForYou}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                      What is this treatment?
                    </h4>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {selectedTreatment.fullDesc}
                    </p>
                  </div>

                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                      Key Benefits
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {selectedTreatment.benefits.map((benefit, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-2 text-gray-600 text-sm"
                        >
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{benefit}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Ideal For Section */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                      🎯 Perfect For
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedTreatment.idealFor.map((item, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-primary text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
                      >
                        Book Appointment
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 border border-primary/30 text-primary px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/5 transition-colors"
                      >
                        Ask an Expert
                      </motion.button>
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <p className="text-xs text-gray-400">
                      الشفاء الطبيعي يبدأ من هنا
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
