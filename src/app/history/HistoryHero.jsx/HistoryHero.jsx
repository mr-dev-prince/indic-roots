import React from "react";
import { Hourglass, Scroll, ArrowRight } from "lucide-react";
import Image from "next/image";

const HistoryHero = () => {
  return (
    <section className="relative min-h-screen bg-amber-950 flex items-center overflow-hidden pt-20 font-sans">
      <div className="absolute top-0 right-0 w-2/3 h-full bg-orange-600/10 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-yellow-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-900/80 border border-amber-700 text-amber-400 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-amber-900/40">
              <Hourglass size={16} className="animate-spin-slow" />
              <span>The Chronicles of Bharat</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">
              Walk Through <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-orange-300 to-amber-200">
                The Sands of Time
              </span>
            </h1>
            <p className="text-lg text-amber-200/70 leading-relaxed max-w-xl mx-auto lg:mx-0">
              From the sophisticated urban planning of the Indus Valley to the
              Golden Age of the Guptas. Unravel 5,000 years of wisdom, war, and
              resilience.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="px-8 py-4 bg-linear-to-r from-amber-600 to-orange-700 hover:from-amber-500 hover:to-orange-600 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-amber-900/50 flex items-center gap-3 hover:-translate-y-1 border border-amber-500/50">
                Start Timeline <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-transparent border border-amber-700 hover:border-amber-500 text-amber-400 hover:text-white text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                Watch Documentary
              </button>
            </div>
            <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-amber-300/60">
              <div className="text-center lg:text-left">
                <h4 className="text-2xl font-bold text-white">5000+</h4>
                <p className="text-xs uppercase tracking-wide">Years</p>
              </div>
              <div className="w-px h-8 bg-amber-800"></div>
              <div className="text-center lg:text-left">
                <h4 className="text-2xl font-bold text-white">12</h4>
                <p className="text-xs uppercase tracking-wide">Major Eras</p>
              </div>
              <div className="w-px h-8 bg-amber-800"></div>
              <div className="text-center lg:text-left">
                <h4 className="text-2xl font-bold text-white">∞</h4>
                <p className="text-xs uppercase tracking-wide">Legacies</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
            <div className="relative w-full max-w-md group">
              <div className="absolute top-4 right-4 w-full h-full bg-amber-800/40 rounded-3xl border border-amber-700 transform rotate-6 z-0 transition-transform group-hover:rotate-3"></div>
              <div className="absolute top-2 right-2 w-full h-full bg-amber-800/60 rounded-3xl border border-amber-700 transform rotate-3 z-10 transition-transform group-hover:rotate-1"></div>
              <div className="relative z-20 bg-amber-950 rounded-3xl overflow-hidden shadow-2xl border border-amber-600/50">
                <Image
                  height={600}
                  width={600}
                  src="https://images.unsplash.com/photo-1608717310359-3a1e90a53504?w=900&auto=format&fit=crop"
                  alt="Ancient History"
                  className="w-full h-[450px] object-cover opacity-90 hover:opacity-100 hover:sepia-[.2] transition-all duration-500"
                />
                <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-amber-950 via-amber-950/80 to-transparent p-8">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
                      <Scroll size={20} />
                    </div>
                    <span className="text-amber-200 text-sm font-bold tracking-widest uppercase">
                      Featured Era
                    </span>
                  </div>
                  <h3 className="text-white font-serif text-3xl leading-tight">
                    The Indus Valley Civilization
                  </h3>
                  <p className="text-amber-200/60 text-sm mt-2">
                    3300 BCE – 1300 BCE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryHero;
