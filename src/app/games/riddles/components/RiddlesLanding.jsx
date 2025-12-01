"use client";
import React from "react";
import {
  Book,
  HelpCircle,
  Scroll,
  Play,
  Sparkles,
  Award,
  KeyRound,
} from "lucide-react";
import LeaderBoard from "./LeaderBoard";
import CategoriesGrid from "./Categories";
import Link from "next/link";

const RiddlesLandingHero = () => {
  return (
    <>
      <section className="relative min-h-screen bg-[#1B1A17] flex items-center overflow-hidden pt-20 font-sans">
        {/* Ambient Gradients */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-800/20 blur-3xl rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-brown-900/20 blur-3xl rounded-tr-full pointer-events-none"></div>

        {/* Moving accents */}
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-yellow-200 rounded-full animate-pulse"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Text */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900/70 border border-yellow-800 text-yellow-300 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-black/30">
                <Scroll size={16} />
                <span>Ancient Quest</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
                The Lost Manuscript
              </h1>

              <p className="text-lg text-yellow-100 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A journey through riddles hidden in the ruins of Nalanda.
                Decipher clues, recover scrolls and unlock the forgotten wisdom
                of the Vedas.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                href={"/games/riddles/festivals"}
                  className="px-8 py-4 bg-yellow-700 hover:bg-yellow-800 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-yellow-700/40 flex items-center gap-3 hover:-translate-y-1"
                >
                  Begin Adventure <Play size={20} fill="currentColor" />
                </Link>

                <button className="px-8 py-4 bg-transparent border border-yellow-700 hover:border-yellow-400 text-yellow-200 hover:text-yellow-300 text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                  <HelpCircle size={20} /> How It Works
                </button>
              </div>

              {/* Stats */}
              <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-sm text-yellow-200">
                <div className="flex items-center gap-3 bg-stone-900/70 px-4 py-2 rounded-lg border border-yellow-900">
                  <div className="p-2 bg-yellow-900 rounded-full text-yellow-300">
                    <Award size={18} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xl font-bold text-white">
                      Top Riddle Score
                    </span>
                    <span className="text-xs uppercase tracking-wide">
                      Sage Mode
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-stone-900/70 px-4 py-2 rounded-lg border border-yellow-900">
                  <div className="p-2 bg-yellow-900 rounded-full text-green-300">
                    <KeyRound size={18} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xl font-bold text-white">84%</span>
                    <span className="text-xs uppercase tracking-wide">
                      Clue Success Rate
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right UI Preview */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                <div className="absolute top-4 -right-4 w-full h-full bg-stone-900/20 rounded-3xl border border-yellow-900/50 transform rotate-3"></div>

                <div className="relative w-full bg-[#2A2622]/95 backdrop-blur-xl border border-yellow-900 rounded-3xl shadow-2xl overflow-hidden">
                  <div className="p-6 border-b border-yellow-900 flex items-center justify-between bg-[#1E1C18]">
                    <div className="flex items-center gap-2 text-yellow-300 font-bold">
                      <Book size={18} />
                      <span>Scroll 1</span>
                    </div>
                    <div className="text-xs font-semibold text-yellow-200 bg-yellow-900 px-3 py-1 rounded-full">
                      1 of 10
                    </div>
                  </div>

                  <div className="p-8 space-y-5">
                    <h3 className="text-lg font-serif text-white">
                      Solve the riddle to reveal the hidden manuscript.
                    </h3>

                    <div className="p-4 rounded-xl bg-[#3A352F]/60 border border-yellow-900 text-yellow-200">
                      I have a face that never smiles, I have hands but no arms.
                      Who am I?
                    </div>

                    {/* Hint */}
                    <div className="text-xs text-yellow-300 underline cursor-pointer">
                      Reveal Hint
                    </div>
                  </div>

                  <div className="px-6 py-3 bg-[#1E1C18] border-t border-yellow-900 flex justify-between items-center">
                    <span className="text-xs text-yellow-300">
                      +40 Knowledge
                    </span>
                    <Sparkles size={16} className="text-yellow-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CategoriesGrid/>
      <LeaderBoard />
    </>
  );
};

export default RiddlesLandingHero;
