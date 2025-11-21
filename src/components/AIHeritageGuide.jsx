"use client";

import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  Send,
  Sparkles,
  Bot,
  User,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

const AIHeritageGuide = () => {
  // Simple animation for the chat bubbles
  const [showReply, setShowReply] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowReply(true);
    }, 1500); // Delay the bot response for a realistic effect
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-24 bg-gray-900 overflow-hidden relative w-full px-6 md:px-16 ">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-600/10 blur-3xl rounded-l-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-blue-600/10 blur-3xl rounded-tr-full pointer-events-none"></div>
      <div className="px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-900/50 border border-orange-700 text-orange-400 text-sm font-semibold uppercase tracking-wider animate-pulse">
              <Sparkles size={16} />
              <span>New Feature</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
              Your Personal <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-orange-600">
                Heritage Guide
              </span>
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Curious about the intricate carvings of Konark? Or the secret
              spices of Chettinad?
              <br className="hidden md:block" />
              Our AI companion is here to tell you the untold stories of India.
              Ask anything, anytime.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-orange-600/40 flex items-center gap-3 hover:-translate-y-1">
                Start Chatting <MessageSquare size={20} />
              </button>
              <button className="px-8 py-4 bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white text-lg font-medium rounded-full transition-all duration-300">
                Learn How it Works
              </button>
            </div>
            <div className="pt-4 text-sm text-gray-500 flex items-center justify-center lg:justify-start gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gray-700 border-2 border-gray-900"
                  ></div>
                ))}
              </div>
              <span>Join 10,000+ explorers today</span>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000">
            <div className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-3xl shadow-2xl overflow-hidden transform transition-transform hover:scale-[1.02] duration-500">
              <div className="bg-gray-900/50 p-4 border-b border-gray-700 flex items-center justify-between backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white">
                    <Bot size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Virasat AI</h4>
                    <p className="text-xs text-green-400 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>{" "}
                      Online
                    </p>
                  </div>
                </div>
                <div className="text-gray-500">
                  <Sparkles size={20} />
                </div>
              </div>
              <div className="p-6 h-[400px] bg-linear-to-b from-gray-800 to-gray-900 overflow-y-auto space-y-6 relative">
                <div className="flex items-end justify-end gap-3">
                  <div className="bg-orange-600 text-white px-5 py-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-md">
                    <p className="text-sm">
                      Tell me about the culture of Rajasthan. 🐪
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-gray-300 shrink-0">
                    <User size={16} />
                  </div>
                </div>
                <div
                  className={`flex items-end gap-3 transition-all duration-500 ${
                    showReply
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-linear-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white shrink-0 shadow-lg">
                    <Bot size={16} />
                  </div>
                  <div className="bg-gray-700 border border-gray-600 text-gray-100 px-5 py-4 rounded-2xl rounded-tl-none max-w-[90%] shadow-md">
                    <p className="text-sm leading-relaxed mb-3">
                      <strong className="text-orange-400">Rajasthan</strong> is
                      the land of kings! 🏰
                    </p>
                    <p className="text-sm leading-relaxed text-gray-300">
                      It is famous for its vibrant folk music like{" "}
                      <span className="italic text-white">Ghoomar</span>,
                      intricate architecture in forts like Amber & Mehrangarh,
                      and spicy cuisine like{" "}
                      <span className="italic text-white">
                        Dal Baati Churma
                      </span>
                      .
                    </p>
                    <div className="mt-3 rounded-lg overflow-hidden h-32 w-full bg-gray-800 relative group cursor-pointer">
                      <Image
                        src="https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=600&auto=format&fit=crop"
                        alt="Rajasthan"
                        width={600}
                        height={600}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                      <div className="absolute bottom-2 left-2 text-xs text-white font-medium bg-black/50 px-2 py-1 rounded">
                        Tap to explore more
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mock Input Area */}
              <div className="p-4 bg-gray-900 border-t border-gray-700">
                <div className="flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2 border border-gray-600 focus-within:border-orange-500 transition-colors">
                  <input
                    type="text"
                    placeholder="Ask about Kerala..."
                    className="bg-transparent text-white text-sm w-full focus:outline-none placeholder-gray-500"
                    disabled
                  />
                  <button className="p-2 bg-orange-600 rounded-full text-white hover:bg-orange-700 transition-colors">
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIHeritageGuide;
