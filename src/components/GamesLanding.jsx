import React from "react";
import {
  Gamepad2,
  Trophy,
  Star,
  ArrowRight,
  Sparkles,
  Play,
} from "lucide-react";
import { games } from "@/constants/Games";
import Image from "next/image";
import Link from "next/link";

const GamesLanding = () => {
  return (
    <div id="games" className="font-sans">
      <section className="relative min-h-screen bg-gray-900 flex items-center overflow-hidden pt-20">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/10 blur-3xl rounded-l-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-blue-600/10 blur-3xl rounded-tr-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-900/50 border border-orange-700 text-orange-400 text-sm font-semibold uppercase tracking-wider animate-pulse">
                <Gamepad2 size={16} />
                <span>Gamified Learning</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
                Play, Explore & <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-orange-600">
                  Rediscover Roots
                </span>
              </h1>

              <p className="text-lg text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Dive into immersive games designed to make history fun. Earn
                badges, climb the leaderboard, and become a Heritage
                Grandmaster.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-orange-600/40 flex items-center gap-3 hover:-translate-y-1">
                  Start Playing <Play size={20} fill="currentColor" />
                </button>
                <button className="px-8 py-4 bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                  <Trophy size={20} /> View Leaderboard
                </button>
              </div>
              <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-500">
                <div className="flex flex-col items-center lg:items-start">
                  <span className="text-2xl font-bold text-white">50+</span>
                  <span>Levels</span>
                </div>
                <div className="w-px h-8 bg-gray-700"></div>
                <div className="flex flex-col items-center lg:items-start">
                  <span className="text-2xl font-bold text-white">10k+</span>
                  <span>Active Players</span>
                </div>
                <div className="w-px h-8 bg-gray-700"></div>
                <div className="flex flex-col items-center lg:items-start">
                  <span className="text-2xl font-bold text-white">4.8</span>
                  <span>Rating</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000">
              <div className="w-full max-w-md bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-3xl shadow-2xl overflow-hidden transform transition-transform hover:scale-[1.02] duration-500">
                <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-500/20 rounded-lg">
                      <Trophy size={24} className="text-yellow-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">
                        Top Explorers
                      </h3>
                      <p className="text-xs text-gray-400">
                        Weekly Championship
                      </p>
                    </div>
                  </div>
                  <div className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Season 4
                  </div>
                </div>
                <div className="p-6 space-y-4">
                    {/* TODO: MOVE THIS TYPE OF CONSTANTS IN CONSTANT FOLDER OR AT THE TOP OR BOTTOM OF COMPONENT/PAGE*/}
                  {[
                    {
                      name: "Aarav P.",
                      points: "2,450 XP",
                      rank: 1,
                      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
                    },
                    {
                      name: "Isha K.",
                      points: "2,100 XP",
                      rank: 2,
                      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
                    },
                    {
                      name: "Rohan S.",
                      points: "1,890 XP",
                      rank: 3,
                      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
                    },
                    {
                      name: "Meera V.",
                      points: "1,650 XP",
                      rank: 4,
                      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lila",
                    },
                  ].map((user) => (
                    <div
                      key={user.rank}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                        user.rank === 1
                          ? "bg-yellow-500/10 border-yellow-500/30"
                          : "bg-gray-700/30 border-transparent hover:bg-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-6 h-6 flex items-center justify-center rounded-full font-bold text-xs ${
                            user.rank === 1
                              ? "bg-yellow-500 text-gray-900"
                              : "bg-gray-600 text-gray-300"
                          }`}
                        >
                          {user.rank}
                        </div>
                        <div className="flex items-center gap-3">
                          <Image
                            height={600}
                            width={600}
                            src={user.img}
                            alt={user.name}
                            className="w-8 h-8 rounded-full bg-gray-600"
                          />
                          <span
                            className={`font-medium ${
                              user.rank === 1
                                ? "text-yellow-500"
                                : "text-gray-200"
                            }`}
                          >
                            {user.name}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles size={12} className="text-orange-500" />
                        <span className="text-orange-400 font-bold text-sm">
                          {user.points}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-4 bg-gray-900/50 border-t border-gray-700 text-center">
                  <button className="text-sm text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2 w-full">
                    View Full Leaderboard <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between mb-12">
            {/* TODO: CHANGE GAMES DETAILS AND ADJUST ACCORDING TO NEED */}
            <h2 className="text-3xl font-serif font-bold text-gray-900">
              Featured Challenges
            </h2>
            <div className="flex gap-2">
              {["All", "Trivia", "Puzzle", "Arcade"].map((filter) => (
                <button
                  key={filter}
                  className="px-4 py-2 rounded-full text-sm border border-gray-200 hover:border-orange-500 hover:text-orange-600 transition-colors bg-white"
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {games.map((game) => (
              <div
                key={game.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    height={600}
                    width={600}
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                    {game.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl ${game.color}`}>
                      {game.icon}
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold bg-yellow-50 px-2 py-1 rounded">
                      <Star size={12} fill="currentColor" /> {game.difficulty}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors font-serif">
                    {game.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-6 leading-relaxed flex-1">
                    {game.description}
                  </p>

                  <div className="mt-auto">
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                      <span>{game.players}</span>
                      <span>Win +500 XP</span>
                    </div>

                    <Link
                      href={game.link}
                      className="w-full py-3 rounded-xl bg-gray-900 text-white font-semibold text-sm hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-orange-500/30"
                    >
                      {game.cta} <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GamesLanding;
