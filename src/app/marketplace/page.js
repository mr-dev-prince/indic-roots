"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Tag,
  Star,
  Search,
  Filter,
  ShoppingCart,
  LogIn,
  Gift,
  Truck,
  ShieldCheck,
  Heart,
  Plus,
} from "lucide-react";
import { products } from "@/constants/Marketplace";

const MarketplaceLanding = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(2);

  // Mock Product Data

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="font-sans bg-emerald-50 min-h-screen">
      {!isLoggedIn ? (
        <section className="relative min-h-screen bg-emerald-950 flex items-center overflow-hidden pt-20">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-800/20 blur-[120px] rounded-l-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-amber-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>
          {/* Subtle Pattern */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              {/* --- Left Content: Text & CTA --- */}
              <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-900/80 border border-amber-600 text-amber-400 text-sm font-semibold uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                  <Tag size={16} className="text-amber-400" />
                  <span>The Royal Bazaar</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
                  Own a Piece of <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-yellow-200 to-amber-300">
                    Living History
                  </span>
                </h1>

                <p className="text-lg text-emerald-100/70 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  From Kashmir`s pashmina to Kerala`s spices. Access an
                  exclusive collection of authentic, GI-tagged Indian artifacts
                  delivered to your doorstep.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button
                    onClick={() => setIsLoggedIn(true)}
                    className="px-8 py-4 bg-linear-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-amber-900/50 flex items-center gap-3 hover:-translate-y-1 border border-amber-400/50"
                  >
                    <LogIn size={20} /> Login to Shop
                  </button>
                  <button className="px-8 py-4 bg-transparent border border-emerald-700 hover:border-amber-500 text-emerald-300 hover:text-amber-400 text-lg font-medium rounded-full transition-all duration-300">
                    Explore Collections
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="pt-8 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-emerald-300/60 text-sm">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={18} /> Authenticity Guaranteed
                  </div>
                  <div className="w-1 h-1 bg-emerald-700 rounded-full"></div>
                  <div className="flex items-center gap-2">
                    <Truck size={18} /> Global Shipping
                  </div>
                  <div className="w-1 h-1 bg-emerald-700 rounded-full"></div>
                  <div className="flex items-center gap-2">
                    <Gift size={18} /> Artisanal
                  </div>
                </div>
              </div>

              {/* --- Right Content: Product Showcase Mockup --- */}
              <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
                <div className="relative w-full max-w-md group">
                  {/* Glow */}
                  <div className="absolute -inset-1 bg-linear-to-r from-amber-500 to-emerald-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>

                  {/* Main Product Card */}
                  <div className="relative bg-emerald-950 border border-emerald-800 rounded-3xl overflow-hidden shadow-2xl">
                    {/* Image Area */}
                    <div className="relative h-80 overflow-hidden bg-white/5">
                      <img
                        src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=600&auto=format&fit=crop"
                        alt="Featured Product"
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        Bestseller
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-2xl font-serif font-bold text-white">
                            Jaipur Blue Pottery
                          </h3>
                          <p className="text-emerald-400 text-sm">
                            Handcrafted Ceramic Vase
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-amber-400 font-bold text-xl">
                            ₹2,850
                          </p>
                          <div className="flex items-center gap-1 text-xs text-emerald-300 justify-end">
                            <Star
                              size={10}
                              fill="currentColor"
                              className="text-amber-500"
                            />{" "}
                            4.9
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex gap-3">
                        <div className="flex-1 h-2 bg-emerald-900 rounded-full overflow-hidden">
                          <div className="w-3/4 h-full bg-amber-500"></div>
                        </div>
                        <span className="text-xs text-emerald-500">
                          Only 4 left
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Tag */}
                  <div className="absolute -bottom-6 -right-4 bg-white text-emerald-900 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                      <ShoppingBag size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">
                        Just Sold
                      </p>
                      <p className="font-bold text-sm">2 mins ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="min-h-screen bg-emerald-50/50 pt-24 pb-20">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div>
                <h2 className="text-3xl font-serif font-bold text-emerald-950">
                  Marketplace
                </h2>
                <p className="text-emerald-700 mt-2">
                  Discover exclusive heritage items sourced directly from
                  artisans.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                  <input
                    type="text"
                    placeholder="Search artifacts..."
                    className="pl-10 pr-4 py-2.5 rounded-full bg-white border border-emerald-200 focus:outline-none focus:border-emerald-500 text-sm w-64 shadow-sm"
                  />
                  <Search
                    size={16}
                    className="absolute left-3.5 top-3 text-emerald-400"
                  />
                </div>
                <button className="relative p-2.5 bg-white rounded-full text-emerald-800 hover:text-emerald-600 shadow-sm border border-emerald-100 transition-colors">
                  <ShoppingCart size={20} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                      {cartCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="px-4 py-2 text-sm font-semibold text-emerald-700 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 mb-8 pb-4 border-b border-emerald-200/60">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors">
                <Filter size={16} /> Filters
              </button>
              <div className="h-6 w-px bg-emerald-300 mx-2"></div>
              {["All", "Textiles", "Decor", "Artifacts", "Spices", "Art"].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === cat
                        ? "bg-emerald-800 text-white shadow-md"
                        : "bg-white text-emerald-600 border border-emerald-100 hover:bg-emerald-100"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-emerald-100 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 transition-all duration-300 flex flex-col relative"
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Overlay Actions */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-10 group-hover:translate-x-0 transition-transform duration-300">
                      <button className="p-2 bg-white rounded-full text-gray-400 hover:text-red-500 shadow-md">
                        <Heart size={18} />
                      </button>
                    </div>

                    <div className="absolute top-3 left-3">
                      <span className="bg-amber-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                        {product.tag}
                      </span>
                    </div>

                    {/* Quick Add Button */}
                    <button
                      onClick={() => setCartCount((c) => c + 1)}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-emerald-900 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 hover:bg-emerald-800"
                    >
                      <Plus size={16} /> Add to Cart
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-xs text-emerald-500 font-semibold uppercase">
                        {product.category}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                        <Star size={10} fill="currentColor" /> {product.rating}
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-gray-900 text-lg mb-2 leading-tight group-hover:text-emerald-700 transition-colors">
                      {product.name}
                    </h3>

                    <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-xl font-bold text-emerald-900">
                        {product.price}
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        ₹{parseInt(product.price.replace(/[^\d]/g, "")) * 1.2}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Trigger */}
            <div className="mt-16 text-center">
              <button className="px-8 py-3 border border-emerald-200 text-emerald-700 rounded-full font-medium hover:bg-emerald-50 transition-colors">
                Load More Artifacts
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default MarketplaceLanding;
