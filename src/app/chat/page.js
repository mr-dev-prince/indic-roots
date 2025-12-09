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
} from "lucide-react";
import { parseTextToHTML } from "@/utils/commonUtils";

const AIChatPage = () => {
  const sessionId = "demo-session-001";

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "Namaste! 🙏 I am your Virasat AI companion. I can tell you about India's ancient history, vibrant culture, or guide you through majestic monuments. What would you like to explore today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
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
  }, [messages, isTyping]);

  const streamAIResponse = async (userMessage) => {
    try {
      setIsTyping(true);

      const res = await fetch("/api/ai", {
        method: "POST",
        body: JSON.stringify({ sessionId, content: userMessage }),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.body) {
        throw new Error("ReadableStream not supported");
      }

      if (res.status === 429) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            type: "bot",
            text: "You are sending messages too fast. Please wait a few seconds.",
          },
        ]);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      let partial = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        partial += chunk;

        setMessages((prev) => {
          const lastMsg = prev[prev.length - 1];

          if (lastMsg?.type === "bot-temp") {
            return [...prev.slice(0, -1), { ...lastMsg, text: partial }];
          }

          return [
            ...prev,
            {
              id: Date.now(),
              type: "bot-temp",
              text: partial,
            },
          ];
        });
      }

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].type = "bot";
        return updated;
      });
    } catch (err) {
      console.error("Streaming error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          type: "bot",
          text: "⚠️ There was a problem fetching the response.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const text = input.trim();

    setMessages((prev) => [...prev, { id: Date.now(), type: "user", text }]);

    setInput("");

    streamAIResponse(text);
  };

  const suggestions = [
    { icon: <History size={16} />, text: "History of Red Fort" },
    { icon: <Palette size={16} />, text: "Madhubani Art" },
    { icon: <MapPin size={16} />, text: "Best time to visit Ladakh" },
    { icon: <Sparkles size={16} />, text: "Significance of Diwali" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col pt-20">
      <header className="bg-gray-900/50 backdrop-blur-md border-b border-gray-800 px-6 py-4 sticky top-0 z-20">
        <div className="container mx-auto max-w-4xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg">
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
            className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white"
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
                className={`flex gap-3 max-w-[85%] ${
                  msg.type === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    msg.type === "user"
                      ? "bg-gray-700 text-gray-300"
                      : "bg-linear-to-br from-orange-500 to-orange-700 text-white"
                  }`}
                >
                  {msg.type === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${
                    msg.type === "user"
                      ? "bg-orange-600 text-white rounded-tr-none"
                      : "bg-gray-800 border border-gray-700 text-gray-100 rounded-tl-none"
                  }`}
                  dangerouslySetInnerHTML={{
                    __html: parseTextToHTML(msg.text),
                  }}
                ></div>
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
        </div>
      </main>
      <footer className="sticky bottom-0 bg-gray-900/80 backdrop-blur-lg border-t border-gray-800 px-4 py-4">
        <div className="container mx-auto max-w-4xl">
          {messages.length < 3 && (
            <div className="flex gap-2 overflow-x-auto pb-4 mb-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setInput(s.text)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-sm"
                >
                  {s.icon} {s.text}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about monuments, history, or culture..."
              className="w-full bg-gray-950 text-white border border-gray-700 rounded-full pl-6 pr-14 py-4"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 p-2 bg-orange-600 hover:bg-orange-500 text-white rounded-full disabled:opacity-50"
            >
              <Send size={20} />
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
