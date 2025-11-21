import React from "react";
import {
  Clock,
  Trophy,
  Zap,
  Play,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";

const QuizLandingHero = () => {
  return (
    <section className="relative min-h-screen bg-indigo-950 flex items-center overflow-hidden pt-20 font-sans">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-purple-600/20 blur-3xl rounded-l-full pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-pink-600/10 blur-3xl rounded-tr-full pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
      <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/80 border border-indigo-700 text-purple-300 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-purple-900/20">
              <Zap size={16} className="text-yellow-400 fill-current" />
              <span>Daily Brain Teaser</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
              Unleash Your <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-purple-400">
                Inner Scholar
              </span>
            </h1>
            <p className="text-lg text-indigo-200 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Step into the arena of wisdom. Challenge yourself with curated
              quizzes on Indian history, mythology, and art. How far can your
              knowledge take you?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-purple-600/40 flex items-center gap-3 hover:-translate-y-1 border border-purple-500">
                Start Quiz <Play size={20} fill="currentColor" />
              </button>
              <button className="px-8 py-4 bg-transparent border border-indigo-600 hover:border-indigo-400 text-indigo-300 hover:text-white text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                <HelpCircle size={20} /> How to Play
              </button>
            </div>
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-sm text-indigo-300">
              <div className="flex items-center gap-3 bg-indigo-900/50 px-4 py-2 rounded-lg border border-indigo-800">
                <div className="p-2 bg-indigo-800 rounded-full text-yellow-400">
                  <Trophy size={18} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xl font-bold text-white">#1</span>
                  <span className="text-xs uppercase tracking-wide">Rank</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-indigo-900/50 px-4 py-2 rounded-lg border border-indigo-800">
                <div className="p-2 bg-indigo-800 rounded-full text-green-400">
                  <CheckCircle2 size={18} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xl font-bold text-white">94%</span>
                  <span className="text-xs uppercase tracking-wide">
                    Accuracy
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000">
            <div className="relative w-full max-w-md">
              <div className="absolute top-4 -right-4 w-full h-full bg-indigo-800/30 rounded-3xl border border-indigo-700/50 transform rotate-3"></div>
              <div className="relative w-full bg-indigo-900/90 backdrop-blur-xl border border-indigo-700 rounded-3xl shadow-2xl overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
                <div className="p-6 border-b border-indigo-800 flex items-center justify-between bg-indigo-950/50">
                  <div className="flex items-center gap-2 text-pink-400 font-bold animate-pulse">
                    <Clock size={18} />
                    <span>00:14</span>
                  </div>
                  <div className="text-xs font-semibold text-indigo-300 bg-indigo-800 px-3 py-1 rounded-full">
                    Question 5/10
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl md:text-2xl font-serif font-semibold text-white mb-6 leading-snug">
                    Which Mughal Emperor commissioned the construction of the{" "}
                    <span className="text-yellow-400">Red Fort</span>?
                  </h3>
                  <div className="space-y-3">
                    <div className="w-full p-4 rounded-xl border border-indigo-700 bg-indigo-800/50 text-indigo-200 hover:bg-indigo-800 cursor-pointer transition-all flex items-center justify-between group">
                      <span>A. Akbar</span>
                      <div className="w-5 h-5 rounded-full border-2 border-indigo-600 group-hover:border-purple-500"></div>
                    </div>
                    <div className="w-full p-4 rounded-xl border border-green-500/50 bg-green-500/10 text-white cursor-pointer transition-all flex items-center justify-between shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                      <span className="font-medium">B. Shah Jahan</span>
                      <CheckCircle2
                        size={20}
                        className="text-green-400 fill-green-900"
                      />
                    </div>
                    <div className="w-full p-4 rounded-xl border border-indigo-700 bg-indigo-800/50 text-indigo-200 hover:bg-indigo-800 cursor-pointer transition-all flex items-center justify-between group">
                      <span>C. Aurangzeb</span>
                      <div className="w-5 h-5 rounded-full border-2 border-indigo-600 group-hover:border-purple-500"></div>
                    </div>
                    <div className="w-full p-4 rounded-xl border border-indigo-700 bg-indigo-800/50 text-indigo-200 hover:bg-indigo-800 cursor-pointer transition-all flex items-center justify-between group">
                      <span>D. Jahangir</span>
                      <div className="w-5 h-5 rounded-full border-2 border-indigo-600 group-hover:border-purple-500"></div>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-3 bg-indigo-950/80 border-t border-indigo-800 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                    </div>
                    <span className="text-xs text-green-400 font-bold uppercase ml-1">
                      Streak x4
                    </span>
                  </div>
                  <span className="text-xs text-indigo-400">+200 Points</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuizLandingHero;
