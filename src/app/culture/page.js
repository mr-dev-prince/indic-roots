"use client";

import React, { useState } from "react";
import {
  Palette,
  Music,
  Globe,
  Utensils,
  Shirt,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Feather,
  Heart,
} from "lucide-react";
import Image from "next/image";

const CultureLanding = () => {
  const [activeState, setActiveState] = useState("Rajasthan");

  // --- Data: State Culture Details ---
  const stateCulture = {
    Rajasthan: {
      tagline: "The Land of Kings",
      description:
        "A realm of desert dunes, majestic forts, and vibrant turbans. Rajasthan is the epitome of royal India.",
      dance: {
        name: "Ghoomar",
        img: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=600&auto=format&fit=crop",
      },
      food: {
        name: "Dal Baati Churma",
        img: "https://images.unsplash.com/photo-1606471191009-63994c53433b?q=80&w=600&auto=format&fit=crop",
      },
      festival: {
        name: "Pushkar Camel Fair",
        img: "https://images.unsplash.com/photo-1590669063856-0d4282955476?q=80&w=600&auto=format&fit=crop",
      },
      attire: {
        name: "Ghagra Choli & Bandhani",
        img: "https://images.unsplash.com/photo-1610189012906-47e601b84394?q=80&w=600&auto=format&fit=crop",
      },
    },
    Kerala: {
      tagline: "God's Own Country",
      description:
        "Where green backwaters meet the Arabian Sea. A land of Ayurveda, coconuts, and classical arts.",
      dance: {
        name: "Kathakali",
        img: "https://images.unsplash.com/photo-1628083594880-5412658ba8d6?q=80&w=600&auto=format&fit=crop",
      },
      food: {
        name: "Sadya (Banana Leaf Feast)",
        img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=600&auto=format&fit=crop",
      },
      festival: {
        name: "Onam",
        img: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=600&auto=format&fit=crop",
      },
      attire: {
        name: "Kasavu Mundu",
        img: "https://images.unsplash.com/photo-1609766531926-66567025b0d8?q=80&w=600&auto=format&fit=crop",
      },
    },
    Punjab: {
      tagline: "The Land of Five Rivers",
      description:
        "The heart of India's agriculture and zest for life. Known for its hearty food, loud music, and warm hospitality.",
      dance: {
        name: "Bhangra",
        img: "https://images.unsplash.com/photo-1550826548-bd9243b90d42?q=80&w=600&auto=format&fit=crop",
      },
      food: {
        name: "Makki Di Roti & Sarson Saag",
        img: "https://images.unsplash.com/photo-1632186372907-e20c54414b98?q=80&w=600&auto=format&fit=crop",
      },
      festival: {
        name: "Baisakhi",
        img: "https://images.unsplash.com/photo-1585049664179-3c92b493b401?q=80&w=600&auto=format&fit=crop",
      },
      attire: {
        name: "Phulkari Suit & Turban",
        img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=600&auto=format&fit=crop",
      },
    },
    "West Bengal": {
      tagline: "The Cultural Capital",
      description:
        "A hub of literature, art, and sweet delicacies. The home of Nobel laureates and grand festivities.",
      dance: {
        name: "Chhau Dance",
        img: "https://images.unsplash.com/photo-1644592582629-0279c3a24617?q=80&w=600&auto=format&fit=crop",
      },
      food: {
        name: "Macher Jhol (Fish Curry)",
        img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop",
      },
      festival: {
        name: "Durga Puja",
        img: "https://images.unsplash.com/photo-1570108328531-5650ce0f9e5d?q=80&w=600&auto=format&fit=crop",
      },
      attire: {
        name: "Tant Saree (Red Border)",
        img: "https://images.unsplash.com/photo-1589821826532-48454408551c?q=80&w=600&auto=format&fit=crop",
      },
    },
  };

  const currentData = stateCulture[activeState];

  return (
    <div className="font-sans bg-rose-50 min-h-screen text-gray-800">
      {/* ==================================================================
          1. HERO SECTION (Full Screen Height, Rose/Gold Theme)
         ================================================================== */}
      <section className="relative min-h-screen bg-rose-950 flex items-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-rose-600/20 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-amber-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>

        {/* Mandala-ish Spinning Pattern */}
        <div className="absolute -left-20 top-1/3 w-96 h-96 border-2 border-white/5 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none"></div>
        <div className="absolute -left-20 top-1/3 w-80 h-80 border-2 border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse] pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* --- Left Content --- */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-900/80 border border-rose-700 text-rose-300 text-sm font-semibold uppercase tracking-wider shadow-lg">
                <Palette size={16} className="text-amber-400" />
                <span>Unity in Diversity</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
                The Colors of <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-rose-300 to-amber-200">
                  Indian Soul
                </span>
              </h1>

              <p className="text-lg text-rose-100/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                India is not just a country; it is a living, breathing
                kaleidoscope. Explore the rhythms, flavors, and fabrics that
                weave this nation together.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-rose-900/50 flex items-center gap-3 hover:-translate-y-1 border border-rose-500">
                  Explore Traditions <ArrowRight size={20} />
                </button>
              </div>

              {/* Quick Stats */}
              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-rose-200/60">
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">22</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Major Languages
                  </p>
                </div>
                <div className="w-px h-8 bg-rose-800"></div>
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">8</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Classical Dances
                  </p>
                </div>
                <div className="w-px h-8 bg-rose-800"></div>
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">∞</h4>
                  <p className="text-xs uppercase tracking-wide">Stories</p>
                </div>
              </div>
            </div>

            {/* --- Right Content: Culture Card Collage --- */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md">
                {/* Main Image */}
                <div className="relative z-20 rounded-3xl overflow-hidden shadow-2xl border-4 border-rose-900/50 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <Image
                    height={600}
                    width={600}
                    src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=600&auto=format&fit=crop"
                    alt="Indian Culture"
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-black/80 to-transparent p-6">
                    <p className="text-amber-400 font-serif text-xl italic">
                      Atithi Devo Bhava
                    </p>
                    <p className="text-white text-sm">
                      The guest is equivalent to God.
                    </p>
                  </div>
                </div>

                {/* Decorative Back Card */}
                <div className="absolute top-4 -left-4 w-full h-full bg-amber-500/20 rounded-3xl z-10 transform -rotate-3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          2. CULTURAL TRIVIA SECTION
         ================================================================== */}
      <section className="py-20 bg-rose-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-rose-600 font-bold tracking-widest uppercase text-sm mb-3">
              Cultural Tapestry
            </h2>
            <h3 className="text-4xl font-serif font-bold text-gray-900">
              Did You Know?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Globe className="text-blue-500" />,
                title: "Linguistic Miracle",
                desc: "India has 122 major languages and 1599 other languages. There is no single national language.",
              },
              {
                icon: <Utensils className="text-orange-500" />,
                title: "Spice Capital",
                desc: "India produces about 70% of the world's spices. Black pepper is native to the Malabar Coast.",
              },
              {
                icon: <Shirt className="text-pink-500" />,
                title: "Saree Saga",
                desc: "The Saree is considered the world's oldest surviving unstitched garment, dating back to the Indus Valley Civilization.",
              },
              {
                icon: <Music className="text-purple-500" />,
                title: "Musical Roots",
                desc: "The 7 notes of the musical scale (Sa, Re, Ga...) in Indian classical music are said to be inspired by sounds of animals.",
              },
            ].map((fact, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-b-4 border-transparent hover:border-rose-500 group"
              >
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {fact.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {fact.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {fact.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          3. STATE EXPLORER SECTION (Interactive Tab)
         ================================================================== */}
      <section className="py-20 bg-white border-t border-rose-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* --- Left: State List / Selector --- */}
            <div className="lg:w-1/3">
              <h3 className="text-3xl font-serif font-bold text-gray-900 mb-8">
                Explore by Region
              </h3>
              <div className="space-y-2">
                {Object.keys(stateCulture).map((state) => (
                  <button
                    key={state}
                    onClick={() => setActiveState(state)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 group ${
                      activeState === state
                        ? "bg-rose-600 text-white shadow-lg shadow-rose-600/20"
                        : "bg-gray-50 text-gray-600 hover:bg-rose-50 hover:text-rose-600"
                    }`}
                  >
                    <span className="font-semibold text-lg">{state}</span>
                    <ChevronRight
                      size={20}
                      className={`transform transition-transform ${
                        activeState === state ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="flex items-start gap-3">
                  <Feather className="text-amber-600 mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-bold text-amber-800">Cultural Tip</h4>
                    <p className="text-sm text-amber-700/80 mt-1">
                      Every region in India has a unique greeting style. In{" "}
                      {activeState}, the hospitality is legendary!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* --- Right: Dynamic Content Display --- */}
            <div className="lg:w-2/3">
              <div className="bg-gray-50 rounded-3xl p-8 md:p-10 min-h-[600px] relative overflow-hidden transition-all duration-500">
                {/* Header for Selected State */}
                <div className="relative z-10 mb-10">
                  <h2
                    className="text-4xl md:text-5xl font-serif font-bold text-rose-900 mb-2 animate-in fade-in slide-in-from-bottom-4 duration-500"
                    key={activeState}
                  >
                    {activeState}
                  </h2>
                  <p
                    className="text-rose-600 font-medium tracking-wide uppercase text-sm mb-4 animate-in fade-in slide-in-from-bottom-5 duration-500 delay-100"
                    key={activeState + "tag"}
                  >
                    {currentData.tagline}
                  </p>
                  <p
                    className="text-gray-600 text-lg leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom-6 duration-500 delay-200"
                    key={activeState + "desc"}
                  >
                    {currentData.description}
                  </p>
                </div>

                {/* Grid of Aspects */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                  {[
                    {
                      label: "Art Form",
                      data: currentData.dance,
                      icon: <Music size={18} />,
                    },
                    {
                      label: "Cuisine",
                      data: currentData.food,
                      icon: <Utensils size={18} />,
                    },
                    {
                      label: "Festival",
                      data: currentData.festival,
                      icon: <Sparkles size={18} />,
                    },
                    {
                      label: "Attire",
                      data: currentData.attire,
                      icon: <Shirt size={18} />,
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="group bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all duration-500 flex items-center gap-4 animate-in zoom-in-95 "
                      style={{ animationDelay: `${300 + idx * 100}ms` }}
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                        <Image
                          height={600}
                          width={600}
                          src={item.data.img}
                          alt={item.data.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1 text-xs font-bold text-rose-400 uppercase mb-1">
                          {item.icon} {item.label}
                        </div>
                        <h4 className="text-gray-900 font-bold leading-tight group-hover:text-rose-600 transition-colors">
                          {item.data.name}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Background Watermark */}
                <div className="absolute -bottom-20 -right-20 opacity-5 pointer-events-none">
                  <Globe size={400} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CultureLanding;
