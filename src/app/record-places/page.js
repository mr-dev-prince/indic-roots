"use client";

import React, { useState } from "react";
import {
  Globe,
  MapPin,
  ArrowRight,
  Compass,
  Camera,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import { recordPlaces } from "@/constants/RecordPlaces";

const RecordPlacesLanding = () => {
  const [activeCategory, setActiveCategory] = useState("Festival / Cultural");

  const categories = [...new Set(recordPlaces.map((place) => place.category))];

  return (
    <div className="font-sans bg-[#0F111A] min-h-screen text-white">
      {/* =================== HERO =================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Ambient Gradients */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FF6B6B]/20 blur-3xl rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#4ECDC4]/20 blur-3xl rounded-tr-full pointer-events-none"></div>

        {/* Moving accents */}
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-[#FF6B6B] rounded-full animate-ping"></div>
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-[#4ECDC4] rounded-full animate-pulse"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1F2B]/70 border border-[#FF6B6B] text-[#FF6B6B] text-sm font-semibold uppercase tracking-wider shadow-lg shadow-black/30">
                <Globe size={16} />
                <span>Record-Breaking Places</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
                Incredible <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF6B6B] via-white to-[#4ECDC4]">
                  India
                </span>
              </h1>

              <p className="text-lg text-[#4ECDC4] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Explore India’s extraordinary locations — from the wettest
                villages to the largest deserts, tallest temples, and longest
                lakes.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="px-8 py-4 bg-[#FF6B6B] hover:bg-[#FF4C4C] text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-[#FF6B6B]/40 flex items-center gap-3 hover:-translate-y-1">
                  Start Journey <Compass size={20} />
                </button>

                <button className="px-8 py-4 bg-transparent border border-[#FF6B6B] hover:border-[#4ECDC4] text-[#4ECDC4] hover:text-white text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                  <Camera size={20} /> Virtual Tour
                </button>
              </div>
            </div>

            {/* Right Stack Card (Landing Preview) */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md group">
                <div className="absolute top-4 right-4 w-full h-full bg-[#1A1F2B]/80 rounded-3xl border border-[#4ECDC4] transform rotate-6 z-0 transition-transform group-hover:rotate-3"></div>
                <div className="absolute top-2 right-2 w-full h-full bg-[#1A1F2B]/50 rounded-3xl border border-[#4ECDC4] transform rotate-3 z-10 transition-transform group-hover:rotate-1"></div>

                <div className="relative z-20 bg-[#1A1F2B]/95 rounded-3xl overflow-hidden shadow-2xl border border-[#4ECDC4]">
                  <Image
                    height={600}
                    width={600}
                    src="https://st4.depositphotos.com/24655854/25656/i/1600/depositphotos_256568460-stock-photo-statue-unity-height-182-metre.jpg"
                    alt="Statue of Unity"
                    className="w-full h-[400px] object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-black via-black/60 to-transparent p-6">
                    <h3 className="text-white font-serif text-2xl">
                      Statue of Unity
                    </h3>
                    <div className="flex items-center gap-2 text-[#4ECDC4] text-sm mt-1">
                      <MapPin size={14} />
                      <span>Gujarat, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================== RECORD PLACES GRID =================== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-[#FF9F1C] font-bold tracking-widest uppercase text-sm mb-3">
              Extraordinary India
            </h2>
            <h3 className="text-4xl font-serif font-bold text-black">
              Did You Know?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recordPlaces.slice(0, 5).map((place) => (
              <div
                key={place.name}
                className="group bg-[#141821]/80 rounded-3xl overflow-hidden shadow-xl border border-[#FF9F1C]/30 transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                {/* Image */}
                <div className="h-48 overflow-hidden relative rounded-t-3xl">
                  <Image
                    height={600}
                    width={600}
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm text-[#FF9F1C] text-xs px-2 py-1 rounded flex items-center gap-1">
                    <MapPin size={10} /> {place.location}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-4">
                  <h4 className="text-xl font-serif font-bold text-white group-hover:text-[#FF9F1C] transition-colors">
                    {place.name}
                  </h4>
                  <p className="text-[#A0AEC0] text-sm leading-relaxed">
                    {place.description}
                  </p>

                  {/* Record Held Minimal */}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="w-6 h-0.5 bg-[#FF9F1C]/70 rounded-full"></span>
                    <p className="text-[#FF9F1C] text-sm font-medium">
                      {place.record}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div className="text-black text-center font-semibold text-lg self-center">
              And many more...
            </div>
          </div>
        </div>
      </section>

      {/* =================== CATEGORY EXPLORER =================== */}
      <section className="py-24 bg-[#0D0F14] border-t border-[#FF9F1C]/30">
        <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-14">
          {/* Left: Category Sidebar */}
          <aside className="lg:w-1/4">
            <div className="sticky top-24 space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-white flex items-center gap-2">
                <Compass className="text-[#FF9F1C]" /> Browse
              </h3>

              <nav className="space-y-3">
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left px-5 py-4 rounded-xl backdrop-blur-sm transition-all duration-300 flex justify-between items-center border
                ${
                  active
                    ? "bg-[#FF9F1C]/15 text-[#FF9F1C] border-[#FF9F1C]/60 shadow-md scale-[1.02]"
                    : "bg-[#1A1D27]/70 text-[#8994A8] border-transparent hover:bg-[#1A1D27]/90 hover:border-[#FF9F1C]/30 hover:text-white"
                }`}
                    >
                      <span className="font-medium">{cat}</span>
                      {active && (
                        <ChevronRight size={16} className="text-[#FF9F1C]" />
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-10 p-6 bg-[#1A1D27]/70 border border-[#FF9F1C]/30 rounded-xl text-sm">
                <h4 className="text-[#FF9F1C] font-semibold mb-1 flex gap-2 items-center">
                  <Camera size={14} /> Tip
                </h4>
                <p className="text-[#9CA3B5] leading-relaxed">
                  Check entry rules and timings before planning your travel.
                </p>
              </div>
            </div>
          </aside>

          {/* Right: Content Cards */}
          <main className="pt-16 grid grid-cols-1 ">
            {recordPlaces
              .filter((place) => place.category === activeCategory)
              .map((place, idx) => (
                <div
                  key={idx}
                  className="group flex bg-[#161B22] rounded-2xl border border-[#242C39] hover:border-[#FF9F1C]/60
                   transition-shadow duration-300 shadow-lg hover:shadow-[0_0_20px_-4px_#FF9F1C40]
                  h-56 "
                  style={{
                    animation: "fadeUp 0.5s ease forwards",
                    animationDelay: `${idx * 80}ms`,
                  }}
                >
                  {/* Image (fixed size, no growth) */}
                  <div className="relative w-48 h-full shrink-0 overflow-hidden rounded-l-2xl">
                    <Image
                      width={600}
                      height={600}
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 bg-black/60 text-[#FF9F1C] text-[10px] px-2 py-1 rounded">
                      {place.location}
                    </span>
                  </div>

                  {/* Text Content (fixed height, no overflow jump) */}
                  <div className="flex-1 flex flex-col justify-between p-5 min-w-0">
                    <div className="min-h-20">
                      <span className="block uppercase text-[10px] tracking-wider text-[#FF9F1C]/70 font-bold">
                        {place.category}
                      </span>

                      <h3 className="text-base font-bold text-white mt-1 line-clamp-1 group-hover:text-[#FF9F1C] transition-colors">
                        {place.name}
                      </h3>

                      <p className="text-[13px] text-[#A0AEC0]/90 leading-snug mt-1 line-clamp-2">
                        {place.description}
                      </p>

                      <p className="text-[12px] text-[#FF9F1C] font-medium mt-2">
                        {place.record}
                      </p>
                    </div>

                    <button
                      className="text-xs font-semibold text-[#FF9F1C] border border-[#FF9F1C]/40 
                             px-3 py-1.5 rounded-lg hover:bg-[#FF9F1C] hover:text-black 
                             transition-colors self-start"
                    >
                      Explore
                    </button>
                  </div>
                </div>
              ))}
          </main>

  
        </div>

        {/* Animations */}
        <style>
          {`
      @keyframes fadeUp {
        0% { opacity: 0; transform: translateY(10px); }
        100% { opacity: 1; transform: translateY(0); }
      }
    `}
        </style>
      </section>
    </div>
  );
};

export default RecordPlacesLanding;
