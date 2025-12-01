"use client";

import React, { useState } from "react";
import {
  Image,
  FileText,
  Video,
  Plus,
  Upload,
  Camera,
  PenTool,
} from "lucide-react";
import { useUser } from "@clerk/nextjs";

const UserSpace = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const { isSignedIn, user, isLoaded } = useUser();

  console.log("isLoaded--> ", isLoaded);

  const userMemories = [
    {
      id: 1,
      type: "image",
      title: "Sunrise at Taj",
      date: "12 Oct, 2023",
      src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 2,
      type: "note",
      title: "Travel Diary: Jaipur",
      date: "15 Oct, 2023",
      content:
        "The pink city is mesmerizing. The winds at Hawa Mahal truly whisper history...",
      color: "bg-amber-100 text-amber-900",
    },
    {
      id: 3,
      type: "image",
      title: "Kerala Boat Ride",
      date: "02 Nov, 2023",
      src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 4,
      type: "video",
      title: "Ganga Aarti Clip",
      date: "10 Dec, 2023",
      src: "https://images.unsplash.com/photo-1561361058-c24cecef13b1?q=80&w=600&auto=format&fit=crop",
      duration: "0:45",
    },
    {
      id: 5,
      type: "image",
      title: "Hampi Ruins",
      date: "14 Jan, 2024",
      src: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 6,
      type: "note",
      title: "Recipe: Rogan Josh",
      date: "20 Feb, 2024",
      content:
        "Learned the authentic secret today: use Ratan Jot for the color, not tomatoes!",
      color: "bg-rose-100 text-rose-900",
    },
  ];

  const filteredMemories =
    activeFilter === "All"
      ? userMemories
      : userMemories.filter(
          (m) =>
            m.type.toLowerCase() === activeFilter.toLowerCase().slice(0, -1)
        );

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return;
  }

  return (
    <div>
      <section className="min-h-screen bg-linear-180 from-sky-600 pt-24 pb-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex bg-[#CA3500] flex-col md:flex-row justify-between items-end mb-12 gap-6 p-4 rounded-xl text-white">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
                {user?.fullName}
              </h2>
              <p className="mt-2">
                Welcome back,{" "}
                <span className="text-indigo-600 font-semibold">
                  {user?.firstName}
                </span>
                . You have 12 new memories.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 text-sm font-medium  hover:text-red-500 transition-colors"
              >
                Logout
              </button>
              <button className="px-6 py-3 bg-slate-900 text-white rounded-full hover:bg-slate-800 shadow-lg flex items-center gap-2 transition-transform hover:-translate-y-1">
                <Plus size={18} /> Add Memory
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 pb-4">
            {["All", "Images", "Notes", "Videos"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            <div className="break-inside-avoid bg-white border-2 border-dashed border-slate-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-colors group h-64">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-500 transition-colors mb-4">
                <Upload size={28} />
              </div>
              <h3 className="font-semibold text-slate-700">Upload New</h3>
              <p className="text-xs text-slate-400 mt-1">
                Drag & drop photos or videos here
              </p>
            </div>
            {filteredMemories.map((memory) => (
              <div
                key={memory.id}
                className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group border border-slate-100 relative"
              >
                <div className="absolute top-3 right-3 z-10">
                  <span className="bg-white/90 backdrop-blur p-2 rounded-full shadow-sm flex items-center text-slate-700">
                    {memory.type === "image" && <Camera size={14} />}
                    {memory.type === "note" && <PenTool size={14} />}
                    {memory.type === "video" && <Video size={14} />}
                  </span>
                </div>
                {memory.type === "image" && (
                  <div className="relative overflow-hidden">
                    <Image
                      height={600}
                      width={600}
                      src={memory.src}
                      alt={memory.title}
                      className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                {memory.type === "video" && (
                  <div className="relative overflow-hidden">
                    <Image
                      height={600}
                      width={600}
                      src={memory.src}
                      alt={memory.title}
                      className="w-full h-auto filter brightness-75"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white border border-white/40">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                      {memory.duration}
                    </span>
                  </div>
                )}
                {memory.type === "note" && (
                  <div
                    className={`p-8 ${memory.color} min-h-[200px] flex flex-col justify-between`}
                  >
                    <FileText size={24} className="opacity-20 mb-2" />
                    <p className="font-serif text-lg italic leading-relaxed">
                      {memory.content}
                    </p>
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">
                    {memory.title}
                  </h3>
                  <p className="text-xs text-slate-400">{memory.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default UserSpace;
