import React from "react";
import {
  Music,
  Headphones,
  Play,
  HelpCircle,
  Volume2,
  User,
  Award,
} from "lucide-react";

const RagaRhythmLandingHero = ({ start }) => {
  const leaderboardData = [
    { name: "Aarav Sharma", score: 480, title: "Grand Maestro" },
    { name: "Meera Nair", score: 450, title: "Maestro" },
    { name: "Rahul Desai", score: 420, title: "Virtuoso" },
    { name: "Sana Kapoor", score: 390, title: "Prodigy" },
    { name: "Ali Rizvi", score: 360, title: "Rhythm Expert" },
    { name: "Devika Rana", score: 350, title: "Tune Specialist" },
    { name: "Kabir Joshi", score: 330, title: "Pitch Master" },
    { name: "Simran Mehta", score: 310, title: "Melody Ace" },
    { name: "Rohan Singh", score: 300, title: "Harmony Player" },
    { name: "Tara D'Souza", score: 290, title: "Sound Explorer" },
  ];
  return (
    <>
      <section className="relative min-h-screen bg-[#002B36] flex  items-center overflow-hidden pt-20 font-sans">
        {/* Ambient Gradients */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-700/30 blur-3xl rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-amber-700/20 blur-3xl rounded-tr-full pointer-events-none"></div>

        {/* Moving accents */}
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-amber-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-teal-300 rounded-full animate-pulse"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#073642]/80 border border-teal-800 text-teal-300 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-black/30">
                <Music size={16} className="text-amber-300 fill-current" />
                <span>Instrument Recognition</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
                Raga and Rhythm
              </h1>

              <p className="text-lg text-teal-100 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Listen carefully to each clip and identify the classical
                instrument and its maestro. A challenge for true music lovers.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-teal-600/40 flex items-center gap-3 hover:-translate-y-1 border border-teal-500">
                  Play Now <Play size={20} fill="currentColor" />
                </button>
                <button className="px-8 py-4 bg-transparent border border-teal-800 hover:border-amber-400 text-teal-200 hover:text-amber-300 text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                  <HelpCircle size={20} /> How it Works
                </button>
              </div>

              {/* Stats */}
              <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-sm text-teal-200">
                <div className="flex items-center gap-3 bg-[#073642]/70 px-4 py-2 rounded-lg border border-teal-900">
                  <div className="p-2 bg-[#004147] rounded-full text-amber-300">
                    <Award size={18} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xl font-bold text-white">
                      Top Score
                    </span>
                    <span className="text-xs uppercase tracking-wide">
                      Maestro Mode
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-[#073642]/70 px-4 py-2 rounded-lg border border-teal-900">
                  <div className="p-2 bg-[#004147] rounded-full text-green-300">
                    <Volume2 size={18} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xl font-bold text-white">90%</span>
                    <span className="text-xs uppercase tracking-wide">
                      Match Rate
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000">
              <div className="relative w-full max-w-md">
                <div className="absolute top-4 -right-4 w-full h-full bg-[#0b3641]/30 rounded-3xl border border-teal-700/50 transform rotate-3"></div>

                <div className="relative w-full bg-[#003541]/90 backdrop-blur-xl border border-teal-700 rounded-3xl shadow-2xl overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
                  <div className="p-6 border-b border-teal-800 flex items-center justify-between bg-[#002A32]/80">
                    <div className="flex items-center gap-2 text-amber-300 font-bold">
                      <Headphones size={18} />
                      <span>Clip Playing</span>
                    </div>
                    <div className="text-xs font-semibold text-teal-200 bg-teal-900 px-3 py-1 rounded-full">
                      1 of 5
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-xl md:text-2xl font-serif font-semibold text-white mb-6 leading-snug">
                      Which instrument is this?
                    </h3>

                    <div className="space-y-3">
                      {["Sitar", "Tabla", "Bansuri", "Sarangi"].map(
                        (opt, i) => (
                          <div
                            key={i}
                            className="w-full p-4 rounded-xl border border-teal-700 bg-[#004147]/40 text-teal-100 hover:bg-[#004147]/70 cursor-pointer transition-all flex items-center justify-between group"
                          >
                            <span>{opt}</span>
                            <div className="w-5 h-5 rounded-full border-2 border-teal-500 group-hover:border-amber-300"></div>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-3 bg-[#002A32]/90 border-t border-teal-900 flex justify-between items-center">
                    <span className="text-xs text-amber-300">+50 Points</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white min-h-screen w-full flex flex-col items-center pt-24 font-sans text-gray-900">
        <div className="container px-6 md:px-12">
          {/* Start Game Section */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              Match the instrument. Score higher by answering quickly and
              correctly.
            </p>

            <button
              onClick={start}
              className="px-10 py-4 bg-black hover:bg-gray-800 text-white text-xl font-semibold rounded-full transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Start Game
              <Play size={22} fill="currentColor" />
            </button>
          </div>

          {/* Leaderboard Section */}
          <div className="bg-gray-100 border border-gray-300 rounded-3xl shadow-lg max-w-3xl mx-auto p-8">
            <div className="flex items-center gap-3 mb-6">
              <Award size={22} className="text-yellow-600" />
              <h2 className="text-2xl font-serif font-semibold">
                Top Performers
              </h2>
            </div>

            {/* Scrollable list */}
            <ul className="space-y-4 max-h-64 overflow-y-auto pr-2">
              {leaderboardData.map((player, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200 hover:border-gray-400 transition-all"
                >
                  {/* Left section */}
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 font-medium">
                        <User size={18} className="text-gray-700" />
                        {player.name}
                      </div>
                      <p className="text-xs text-gray-500">{player.title}</p>
                    </div>
                  </div>

                  {/* Score */}
                  <span className="font-bold text-gray-700">
                    {player.score}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-gray-500 mt-4 text-center">
              More players joining soon
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default RagaRhythmLandingHero;
