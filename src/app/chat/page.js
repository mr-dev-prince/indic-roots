"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  Sparkles,
  MapPin,
  History,
  Palette,
  RefreshCw,
  X,
} from "lucide-react";

const AIChatPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "Namaste! 🙏 I am your Virasat AI companion. I can tell you about India's ancient history, vibrant culture, or guide you through majestic monuments. What would you like to explore today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // 1. Add User Message
    const userMsg = { id: "ababad", type: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // 2. Simulate AI Delay & Response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: "bot",
        text: generateMockResponse(input),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateMockResponse = (query) => {
    const lowerQ = query.toLowerCase();
    if (lowerQ.includes("taj mahal"))
      return "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.";
    if (lowerQ.includes("yoga"))
      return "Yoga originated in ancient India over 5,000 years ago. The word 'Yoga' comes from the Sanskrit word 'Yuj', meaning to join or unite, symbolizing the union of body and consciousness.";
    if (lowerQ.includes("kerala"))
      return "Kerala, known as 'God's Own Country', is famous for its backwaters, Ayurvedic treatments, and spices. It has a rich tradition of performing arts like Kathakali and Mohiniyattam.";
    if (lowerQ.includes("food") || lowerQ.includes("cuisine"))
      return "Indian cuisine is as diverse as its culture! From the rich gravies of the North to the fermented rice dishes of the South, every region has unique spices. Did you know India is the 'Spice Bowl of the World'?";
    return "That is a fascinating topic! India's heritage is vast. Could you be more specific? I can tell you about specific monuments, festivals, art forms, or historical periods.";
  };

  const suggestions = [
    { icon: <History size={16} />, text: "History of Red Fort" },
    { icon: <Palette size={16} />, text: "Madhubani Art" },
    { icon: <MapPin size={16} />, text: "Best time to visit Ladakh" },
    { icon: <Sparkles size={16} />, text: "Significance of Diwali" },
  ];
  // TODO: Break into components - make it work better
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans flex flex-col pt-20">
      <header className="bg-gray-900/50 backdrop-blur-md border-b border-gray-800 px-6 py-4 sticky top-0 z-20">
        <div className="container mx-auto max-w-4xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-900/20">
              <Bot size={24} className="text-white" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl tracking-wide text-white">
                Indic Roots
              </h1>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                Online • Heritage Expert
              </p>
            </div>
          </div>
          <button
            onClick={() =>
              setMessages([
                {
                  id: 1,
                  type: "bot",
                  text: "Namaste! 🙏 How can I help you explore India today?",
                },
              ])
            }
            className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors"
            title="Clear Chat"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </header>
      <main
        ref={chatContainerRef}
        className="flex-1 container mx-auto max-w-4xl px-4 py-6 overflow-y-auto"
      >
        <div className="space-y-6 pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.type === "user" ? "justify-end" : "justify-start"
              } animate-in fade-in slide-in-from-bottom-2 duration-300`}
            >
              <div
                className={`flex gap-3 max-w-[85%] md:max-w-[75%] ${
                  msg.type === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-1 ${
                    msg.type === "user"
                      ? "bg-gray-700 text-gray-300"
                      : "bg-linear-to-br from-orange-500 to-orange-700 text-white shadow-md"
                  }`}
                >
                  {msg.type === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div
                  className={`p-4 rounded-2xl text-sm md:text-base leading-relaxed shadow-sm ${
                    msg.type === "user"
                      ? "bg-orange-600 text-white rounded-tr-none"
                      : "bg-gray-800 border border-gray-700 text-gray-100 rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start animate-pulse">
              <div className="flex gap-3 max-w-[75%]">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-orange-500 to-orange-700 text-white flex items-center justify-center mt-1">
                  <Bot size={16} />
                </div>
                <div className="bg-gray-800 border border-gray-700 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>
      <footer className="sticky bottom-0 bg-gray-900/80 backdrop-blur-lg border-t border-gray-800 px-4 py-4">
        <div className="container mx-auto max-w-4xl">
          {messages.length < 3 && (
            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar mb-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setInput(s.text)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-full text-xs md:text-sm text-gray-300 hover:text-white whitespace-nowrap transition-all"
                >
                  {s.icon} {s.text}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={handleSend}
            className="relative flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about monuments, history, or culture..."
              className="w-full bg-gray-950 text-white placeholder-gray-500 border border-gray-700 rounded-full pl-6 pr-14 py-4 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all shadow-inner"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 p-2 bg-orange-600 hover:bg-orange-500 text-white rounded-full disabled:opacity-50 disabled:hover:bg-orange-600 transition-colors shadow-lg"
            >
              <Send size={20} className={input.trim() ? "ml-0.5" : ""} />
            </button>
          </form>

          <p className="text-center text-xs text-gray-600 mt-3">
            AI can make mistakes. Verify important historical facts.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AIChatPage;
