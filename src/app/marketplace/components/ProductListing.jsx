"use client";

import { useState } from "react";
import Image from "next/image";
import { Filter, Heart, Plus, Search, ShoppingCart, Star } from "lucide-react";
import { products } from "@/constants/Marketplace";

const categories = ["All", "Textiles", "Decor", "Artifacts", "Spices", "Art"];

const formatPrice = (p) => {
  const num = parseInt(p.replace(/[^\d]/g, ""));
  return { price: `₹${num}`, old: `₹${Math.round(num * 1.2)}` };
};

export default function ProductListing() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(2);

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section className="min-h-screen bg-linear-to-br from-emerald-800 to-stone-100 pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Heading */}
        <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-serif font-bold text-stone-900 tracking-tight">
              Marketplace
            </h2>
            <p className="text-stone-600 mt-2 text-sm md:text-base">
              Discover handcrafted heritage pieces curated from artisans.
            </p>
          </div>

          {/* Search + Cart */}
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search artifacts..."
                className="pl-10 pr-4 py-2.5 rounded-full bg-white/90 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm w-64 shadow-sm"
              />
              <Search
                size={16}
                className="absolute left-3 top-3 text-stone-400"
              />
            </div>

            <button className="relative p-3 bg-white rounded-full text-stone-700 hover:text-emerald-600 shadow-sm border border-stone-200 transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-3 mb-12 pb-4 border-b border-stone-300/40">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-200/60 transition-colors border border-stone-200">
            <Filter size={16} /> Filters
          </button>

          <span className="h-6 w-px bg-stone-300"></span>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-emerald-700 text-white shadow-md"
                  : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((product) => {
            const price = formatPrice(product.price);

            return (
              <article
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 transition-all duration-300 flex flex-col"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <Image
                    width={600}
                    height={600}
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Favorite */}
                  <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-stone-500 hover:text-red-500 shadow-md transition">
                    <Heart size={18} />
                  </button>

                  {/* Tag */}
                  <span className="absolute top-3 left-3 bg-emerald-700/90 text-white text-[10px] font-semibold px-2 py-1 rounded uppercase tracking-wide shadow-sm">
                    {product.tag}
                  </span>

                  {/* Add to Cart */}
                  <button
                    onClick={() => setCartCount((c) => c + 1)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-emerald-700 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 hover:bg-emerald-600"
                  >
                    <Plus size={16} /> Add to Cart
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs text-emerald-700 font-semibold uppercase tracking-wide">
                      {product.category}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                      <Star size={12} fill="currentColor" />
                      {product.rating}
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-stone-900 text-lg mb-2 leading-tight group-hover:text-emerald-700 transition-colors">
                    {product.name}
                  </h3>

                  <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xl font-bold text-emerald-800">
                      {price.price}
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      {price.old}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Load More */}
        <div className="mt-16 text-center">
          <button className="px-8 py-3 border border-stone-300 text-stone-700 rounded-full font-medium hover:bg-stone-200 transition-colors shadow-sm">
            Load More
          </button>
        </div>
      </div>
    </section>
  );
}
