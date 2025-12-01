"use client";

import React from "react";
import { Image, Lock } from "lucide-react";
import { SignedIn, SignedOut, SignInButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

const GalleryLanding = () => {
  const { user } = useUser();

  return (
    <div className="font-sans bg-slate-50 min-h-screen">
      <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-indigo-900/20 blur-[120px] rounded-l-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-[100px] rounded-tr-full pointer-events-none"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-indigo-700 text-indigo-400 text-sm font-semibold uppercase tracking-wider shadow-lg">
                <Lock size={16} className="text-indigo-300" />
                <span>Personal Heritage Vault</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
                Preserve Your <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-blue-200 to-indigo-400">
                  Journey
                </span>
              </h1>

              <p className="text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Don`t let the memories fade. Store your travel photos, write
                journals about the culture you experience, and keep your
                heritage discoveries safe forever.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <SignedOut>
                  <SignInButton className="px-8 py-4 bg-transparent border border-slate-600 hover:border-indigo-500 text-slate-400 hover:text-indigo-400 text-lg font-medium rounded-full transition-all duration-300" />
                </SignedOut>
                <SignedIn>
                  <Link
                    className="px-8 py-4 bg-transparent border border-slate-600 hover:border-indigo-500 text-slate-400 hover:text-indigo-400 text-lg font-medium rounded-full transition-all duration-300"
                    href={`/gallery/${user.id}`}
                  >
                    Go to Gallery
                  </Link>
                </SignedIn>
                <button className="px-8 py-4 bg-transparent border border-slate-600 hover:border-indigo-500 text-slate-400 hover:text-indigo-400 text-lg font-medium rounded-full transition-all duration-300">
                  View Sample Gallery
                </button>
              </div>
              <div className="pt-8 flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-500 font-mono">
                <span>🔒 End-to-End Encrypted</span>
                <span>•</span>
                <span>☁️ Cloud Storage</span>
                <span>•</span>
                <span>📱 Cross Device</span>
              </div>
            </div>
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md group">
                <div className="absolute top-0 right-0 w-48 h-64 bg-white p-2 rounded shadow-2xl transform rotate-12 z-10 hover:rotate-6 transition-transform duration-500">
                  <Image
                    height={600}
                    width={600}
                    src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=300&auto=format&fit=crop"
                    className="w-full h-[85%] object-cover bg-gray-200 mb-2"
                    alt="Memory"
                  />
                  <div className="h-2 w-2/3 bg-gray-200 rounded"></div>
                </div>

                <div className="absolute top-8 right-24 w-48 h-64 bg-white p-2 rounded shadow-xl transform -rotate-6 z-0 hover:-rotate-3 transition-transform duration-500 delay-75">
                  <Image
                    height={600}
                    width={600}
                    src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=300&auto=format&fit=crop"
                    className="w-full h-[85%] object-cover bg-gray-200 mb-2"
                    alt="Memory"
                  />
                  <div className="h-2 w-1/2 bg-gray-200 rounded"></div>
                </div>
                <div className="relative mt-32 bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-2xl w-80 z-20 transform group-hover:scale-105 transition-transform">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                      A
                    </div>
                    <div>
                      <div className="h-2 w-24 bg-slate-600 rounded mb-1"></div>
                      <div className="h-2 w-16 bg-slate-700 rounded"></div>
                    </div>
                  </div>
                  <div className="h-24 bg-slate-700/50 rounded mb-3 border border-slate-600 border-dashed flex items-center justify-center text-slate-500 text-sm">
                    Note Content...
                  </div>
                  <div className="flex justify-between">
                    <div className="h-8 w-8 rounded bg-slate-700"></div>
                    <div className="h-8 w-20 rounded bg-indigo-600"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryLanding;
