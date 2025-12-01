"use client";
import React from "react";
import { categories } from "@/constants/Categories";
import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CategoriesGrid = () => {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-semibold text-center mb-8">
        Choose a Category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="shrink-0 w-72 md:w-80 snap-start bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative h-48 overflow-hidden">
              <Image
                height={600}
                width={600}
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>

              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 bg-cyan-600/90 rounded-full flex items-center justify-center text-white shadow-lg transform scale-50 group-hover:scale-100 transition-transform">
                  <Play size={20} fill="currentColor" className="ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs font-medium text-white">
                {cat.duration}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-cyan-400 transition-colors line-clamp-1">
                {cat.name}
              </h3>

              <Link
                href={"/games/riddles/" + cat.name.toLowerCase()}
                className="flex w-fit items-center gap-1 text-emerald-400 text-xs border border-emerald-500/30 px-2 py-0.5 rounded-full"
              >
                Start Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoriesGrid;
