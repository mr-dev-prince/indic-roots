import React from "react";
import { Landmark, BookOpen, Globe, ArrowRight } from "lucide-react";
import Image from "next/image";
import HeritageProgramSections from "./components/HeritageProgramSections";
import Link from "next/link";

const HeritageHero = () => {
  return (
    <>
      <section className="relative min-h-screen bg-purple-950 flex items-center overflow-hidden pt-20 font-sans">
        {/* Background effects */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-purple-600/10 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-500/10 blur-[100px] rounded-tr-full pointer-events-none"></div>
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Text */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/80 border border-purple-700 text-purple-400 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-purple-900/40">
                <Landmark size={16} />
                <span>Explore Indian Heritage</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">
                Discover India’s <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-200 via-purple-300 to-purple-200">
                  Culture, Opportunities & Values
                </span>
              </h1>

              <p className="text-lg text-purple-200/70 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Learn about India’s traditions, monuments, art forms, festivals,
                and modern opportunities. Build curiosity, respect for
                diversity, and a strong sense of identity through engaging
                learning experiences.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href={"/curriculum/design"}
                  className="px-8 py-4 bg-linear-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-purple-900/50 flex items-center gap-3 hover:-translate-y-1 border border-purple-500/50"
                >
                  Start Exploring <ArrowRight size={20} />
                </Link>

                <Link
                  href={"/curriculum/careers"}
                  className="px-8 py-4 bg-transparent border border-purple-700 hover:border-purple-500 text-purple-400 hover:text-white text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2"
                >
                  Career Opportunities
                </Link>
              </div>

              {/* Stats */}
              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-purple-300/60">
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">100+</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Heritage Topics
                  </p>
                </div>
                <div className="w-px h-8 bg-purple-800"></div>
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">30+</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Cultural Forms
                  </p>
                </div>
                <div className="w-px h-8 bg-purple-800"></div>
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">∞</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Opportunities
                  </p>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md group">
                <div className="absolute top-4 right-4 w-full h-full bg-purple-900/40 rounded-3xl border border-purple-700 transform rotate-6 transition-transform group-hover:rotate-3"></div>
                <div className="absolute top-2 right-2 w-full h-full bg-purple-900/60 rounded-3xl border border-purple-700 transform rotate-3 transition-transform group-hover:rotate-1"></div>

                <div className="relative z-20 bg-purple-950 rounded-3xl overflow-hidden shadow-2xl border border-purple-600/50">
                  <Image
                    height={600}
                    width={600}
                    src="https://cdn11.bigcommerce.com/s-x49po/images/stencil/1500x1500/products/28864/41545/IndianCulture_na_800_1630_9449X9449_0__63868.1519388909.jpg?c=2"
                    alt="Indian Culture"
                    className="w-full h-[450px] object-cover opacity-90 hover:opacity-100 transition-all duration-500"
                  />

                  <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-purple-950 via-purple-950/80 to-transparent p-8">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                        <Globe size={20} />
                      </div>
                      <span className="text-purple-200 text-sm font-bold tracking-widest uppercase">
                        Featured Topic
                      </span>
                    </div>

                    <h3 className="text-white font-serif text-3xl leading-tight">
                      India’s Living Traditions
                    </h3>

                    <p className="text-purple-200/60 text-sm mt-2">
                      Heritage • Culture • Future Skills
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <HeritageProgramSections />
    </>
  );
};

export default HeritageHero;
