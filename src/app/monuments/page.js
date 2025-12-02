"use client";

import React, { useState } from "react";
import {
  Landmark,
  MapPin,
  Calendar,
  ArrowRight,
  Compass,
  Camera,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import { stateMonuments } from "@/constants/StateMonuments";

const MonumentsLanding = () => {
  const [activeState, setActiveState] = useState("Delhi");

  const famousFacts = [
    {
      id: 1,
      name: "Konark Sun Temple",
      location: "Odisha",
      fact: "Designed as a colossal chariot on 24 wheels, pulled by 7 horses. The wheels actually function as sundials to tell time accurately.",
      img: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Kailasa Temple",
      location: "Maharashtra",
      fact: "The largest monolithic structure in the world, carved vertically top-down from a single rock. No stones were added; only removed.",
      img: "https://images.unsplash.com/photo-1609151745346-c624e507baa2?w=900&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Hawa Mahal",
      location: "Rajasthan",
      fact: "Built with 953 small windows (Jharokhas) to allow royal ladies to observe street festivals without being seen, while keeping the palace cool.",
      img: "https://images.unsplash.com/photo-1695395550316-8995ae9d35ff?w=900&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Brihadeeswarar Temple",
      location: "Tamil Nadu",
      fact: "The temple's shadow never falls on the ground at noon. Its 80-ton capstone was lifted to the top using a 6km long ramp.",
      img: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?q=80&w=600&auto=format&fit=crop",
    },
  ];

  return (
    <div className="font-sans bg-stone-50 min-h-screen text-gray-800">
      {/* ==================================================================
          1. HERO SECTION (Full Screen, Stone & Gold Theme)
         ================================================================== */}
      <section className="relative min-h-screen bg-stone-950 flex items-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-amber-600/10 blur-[120px] rounded-l-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-stone-700/30 blur-[100px] rounded-tr-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* --- Left Content --- */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900/80 border border-amber-800 text-amber-500 text-sm font-semibold uppercase tracking-wider shadow-lg">
                <Landmark size={18} className="animate-pulse" />
                <span>Timeless Architecture</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
                Echoes of <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 via-stone-200 to-amber-400">
                  Stone & Glory
                </span>
              </h1>

              <p className="text-lg text-stone-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                From the intricate carvings of Khajuraho to the towering
                minarets of Delhi. Witness the silent storytellers of India`s
                magnificent past.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-amber-900/50 flex items-center gap-3 hover:-translate-y-1">
                  Start Journey <Compass size={20} />
                </button>
                <button className="px-8 py-4 bg-transparent border border-stone-600 hover:border-amber-500 text-stone-400 hover:text-amber-500 text-lg font-medium rounded-full transition-all duration-300">
                  Virtual Tour
                </button>
              </div>

              {/* Stats */}
              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-stone-400">
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">40</h4>
                  <p className="text-xs uppercase tracking-wide">
                    UNESCO Sites
                  </p>
                </div>
                <div className="w-px h-8 bg-stone-700"></div>
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">3600+</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Protected Monuments
                  </p>
                </div>
              </div>
            </div>

            {/* --- Right Content: Stacked Card Visual --- */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md group">
                {/* Decorative Stack Effect */}
                <div className="absolute top-4 right-4 w-full h-full bg-stone-800 rounded-3xl border border-stone-700 transform rotate-6 z-0 transition-transform group-hover:rotate-3"></div>
                <div className="absolute top-2 right-2 w-full h-full bg-stone-800/50 rounded-3xl border border-stone-700 transform rotate-3 z-10 transition-transform group-hover:rotate-1"></div>

                {/* Main Image Card */}
                <div className="relative z-20 bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-600">
                  <Image
                    height={600}
                    width={600}
                    src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop"
                    alt="Taj Mahal"
                    className="w-full h-[400px] object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-black via-black/60 to-transparent p-6">
                    <h3 className="text-white font-serif text-2xl">
                      The Taj Mahal
                    </h3>
                    <div className="flex items-center gap-2 text-amber-400 text-sm mt-1">
                      <MapPin size={14} />
                      <span>Agra, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-amber-600 font-bold tracking-widest uppercase text-sm mb-3">
              Architectural Marvels
            </h2>
            <h3 className="text-4xl font-serif font-bold text-gray-900">
              Did You Know?
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {famousFacts.map((item) => (
              <div
                key={item.id}
                className="group bg-stone-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100"
              >
                <div className="h-48 overflow-hidden relative">
                  <Image
                    height={600}
                    width={600}
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <MapPin size={10} /> {item.location}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.fact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          3. STATE EXPLORER (Tab & List Layout)
         ================================================================== */}
      <section className="py-20 bg-stone-100 border-t border-stone-200">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* --- Left: State Selector --- */}
            <div className="lg:w-1/4">
              <div className="sticky top-24">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Compass className="text-amber-600" /> Explore Region
                </h3>
                <div className="space-y-2">
                  {Object.keys(stateMonuments).map((state) => (
                    <button
                      key={state}
                      onClick={() => setActiveState(state)}
                      className={`w-full text-left px-5 py-4 rounded-xl transition-all duration-300 flex justify-between items-center group ${
                        activeState === state
                          ? "bg-stone-900 text-white shadow-lg"
                          : "bg-white text-gray-600 hover:bg-amber-50 hover:text-amber-700"
                      }`}
                    >
                      <span className="font-semibold">{state}</span>
                      {activeState === state && (
                        <ChevronRight size={16} className="text-amber-500" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Tip Card */}
                <div className="mt-8 p-6 bg-amber-100/50 rounded-2xl border border-amber-100">
                  <h4 className="text-amber-800 font-bold text-sm mb-2 flex items-center gap-2">
                    <Camera size={14} /> Travel Tip
                  </h4>
                  <p className="text-xs text-amber-900/70 leading-relaxed">
                    Most monuments in {activeState} offer discounted entry
                    tickets if booked online via the ASI website.
                  </p>
                </div>
              </div>
            </div>

            {/* --- Right: Monuments List --- */}
            <div className="lg:w-3/4">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-gray-900">
                    {activeState}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Home to {stateMonuments[activeState].length} major
                    historical sites
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {stateMonuments[activeState].map((monument, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-4 md:p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row gap-6 border border-stone-100 group animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    {/* Image + Built in year */}
                    <div className="flex flex-col items-start w-full md:w-48 shrink-0">
                      <div className="w-full h-48 md:h-40 rounded-xl overflow-hidden">
                        <Image
                          height={600}
                          width={600}
                          src={monument.img}
                          alt={monument.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-amber-600 font-bold uppercase text-xs tracking-wider">
                        <Calendar size={12} /> Built in {monument.year}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-700 transition-colors">
                        {monument.name}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-2">
                        {monument.history}
                      </p>

                      {/* Travel Details */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-1">
                        <b>Nearest Airport:</b> {monument.nearest_airport}
                      </p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-1">
                        <b>Nearest Railway Station:</b>{" "}
                        {monument.nearest_railway_station}
                      </p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-2">
                        <b>How to reach:</b> {monument.how_to_reach}
                      </p>

                      <button className="self-start text-sm font-semibold text-stone-900 hover:text-amber-600 flex items-center gap-1 transition-colors border-b-2 border-transparent hover:border-amber-600 pb-0.5">
                        Read Full History <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MonumentsLanding;
