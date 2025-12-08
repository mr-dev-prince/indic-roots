"use client";

import React, { useRef, useState } from "react";
import {
  Glasses,
  Play,
  ChevronLeft,
  ChevronRight,
  Move3d,
  Map,
  Landmark,
  Music,
  Cast,
  Maximize2,
} from "lucide-react";
import Image from "next/image";

const VRLanding = () => {
  const [active3D, setActive3D] = useState(null);
  const [activeVR, setActiveVR] = useState(null);
  // --- Mock Data for Categories ---
  const categories = [
    {
      title: "Step Inside Monuments",
      icon: <Landmark size={20} />,
      items: [
        {
          id: 1,
          title: "Taj Mahal 360°",
          duration: "5:30",
          views: "1.2M",
          img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFqJTIwbWFoYWx8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
          sketchfab:
            "https://sketchfab.com/models/7b43e635cbfb47719d5a124302b78579/embed",
          url: "https://www.youtube.com/embed/8HV1JVgqPM0?si=4drhsqYkeuI8Lqs3",
        },
        {
          id: 2,
          title: "Ajanta Caves Walk",
          duration: "8:45",
          views: "850k",
          img: "https://images.unsplash.com/photo-1620558601903-9f2441730121?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWphbnRhJTIwY2F2ZXN8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
          sketchfab:
            "https://sketchfab.com/models/0e0aa7dd247d4d818c9ecb1e7be3bcc6/embed",
          url: "https://www.youtube.com/embed/wQXJyuYEJ2k?si=FEfY6Ug3mkx5rVw7",
        },
        {
          id: 3,
          title: "Hampi Ruins",
          duration: "6:15",
          views: "600k",
          img: "https://indiaholidaymall.com/images/blog/Exploring-the-Enchanting-Ruins-of-Hampi.jpg",
          sketchfab:
            "https://sketchfab.com/models/dfaf413f0ce845a3b798b0bb4079962a/embed",
          url: "https://www.youtube.com/embed/ODVOtV0TnL4?si=EtLX6qV8NDP_P59C",
        },
        {
          id: 4,
          title: "Sun Temple Konark",
          duration: "4:20",
          views: "450k",
          img: "https://cdn1.tripoto.com/media/filter/nl/img/2380291/Image/1698312984_konark_sun_temple_13e71cbb6e.jpg.webp",
          sketchfab:
            "https://sketchfab.com/models/0cb5cd137b414bd3a721123d1d9a622d/embed",
          url: "https://www.youtube.com/embed/OZTYRGotrsk?si=8bqsyHtPzdYQRc3q",
        },
        {
          id: 5,
          title: "Mysore Palace",
          duration: "7:10",
          views: "900k",
          img: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Mysore_Palace_Morning.jpg",
          sketchfab:
            "https://sketchfab.com/models/0439ee6964c94a10bf9767088469bb94/embed",
          url: "https://www.youtube.com/embed/4BPHj3k76C4?si=R583_Ys7G9sMCel4",
        },
      ],
    },
    {
      title: "Cultural Immersion",
      icon: <Music size={20} />,
      items: [
        {
          id: 6,
          title: "Theyyam Ritual Performance",
          duration: "11:20",
          views: "1.8M",
          img: "https://www.keralatourism.org/images/festivals/description/20190221052802_350_1.jpg",
          sketchfab:
            "https://sketchfab.com/models/bde3ad1aef2a420298f60ce880e46b37/embed",
          url: "https://www.youtube.com/embed/lCYKRwz0WA8?si=3Lx6Vb5zQ8d4U0uA",
        },
        {
          id: 7,
          title: "Kathakali Backstage",
          duration: "9:30",
          views: "300k",
          img: "https://mediaim.expedia.com/localexpert/213788/532e75b6-04d7-4b01-9a0c-0a41fcd3094c.jpg",
          sketchfab:
            "https://sketchfab.com/models/97c98ccf81bf46c9b1424f1dea88bfd5/embed",
          url: "https://www.youtube.com/embed/gjvJIffzzrs?si=oumTbVfVnHhs08tr",
        },

        {
          id: 8,
          title: "Durga Puja Pandal",
          duration: "6:50",
          views: "1.1M",
          img: "https://mapacademy.io/wp-content/uploads/2025/04/Hero-Image-1m.jpg",
          sketchfab:
            "https://sketchfab.com/models/a901a68921f04420bc811a80f0c73b4d/embed",
          url: "https://www.youtube.com/embed/y_tvmIwzJwk?si=LdstdVa6Unz-BkZZ",
        },
      ],
    },
    {
      title: "Nature & Spirituality",
      icon: <Map size={20} />,
      items: [
        {
          id: 9,
          title: "Valley of Flowers",
          duration: "10:15",
          views: "750k",
          img: "https://upload.wikimedia.org/wikipedia/commons/2/21/%28A%29_Valley_of_flowers%2C_Garhwal_Uttarakhand_India.jpg",
          sketchfab:
            "https://sketchfab.com/models/f681c065c46d46598718d963524c5d83/embed",
          url: "https://www.youtube.com/embed/_Ilg8akuTws?si=jc1dWhlvvNPAgOPW",
        },
        {
          id: 10,
          title: "Rishikesh Yoga",
          duration: "15:00",
          views: "1.5M",
          img: "https://campinginrishikesh.in/wp-content/uploads/2017/02/200-hours-hatha-yoga-teacher-trainin-india.jpg",
          sketchfab:
            "https://sketchfab.com/models/c764eec29f54472e8b4dacafd0d52bf2/embed",
          url: "https://www.youtube.com/embed/WtsVV5c46Ow?si=WAPBXowNOAeilX45",
        },
        {
          id: 11,
          title: "Kerala Backwaters",
          duration: "8:20",
          views: "2.1M",
          img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2VyYWxhJTIwYmFja3dhdGVyc3xlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
          sketchfab:
            "https://sketchfab.com/models/1a0602b03cf6464eb4ffcb864f4f9dbf/embed",
          url: "https://www.youtube.com/embed/z-NyfX_1epQ?si=wzKhzYKBTFoibVmx",
        },
      ],
    },
  ];

  // Scroll handler for sliders
  const scrollRefs = useRef([]);
  const scroll = (index, direction) => {
    if (scrollRefs.current[index]) {
      const { current } = scrollRefs.current[index];
      const scrollAmount = 300; // Adjust based on card width
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="font-sans bg-slate-950 min-h-screen text-white">
      {/* ==================================================================
          1. HERO SECTION (Full Screen Height, Cyan/Teal Theme)
         ================================================================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background Blobs */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-cyan-600/10 blur-[120px] rounded-l-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-emerald-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* --- Left Content: Text & CTA --- */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-cyan-800 text-cyan-400 text-sm font-semibold uppercase tracking-wider shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                <Glasses size={18} className="animate-pulse" />
                <span>Immersive Reality</span>
              </div>

              <h1 className="text-3xl md:text-6xl font-serif font-bold text-white leading-tight">
                Travel India <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-emerald-400 to-cyan-400">
                  From Your Room
                </span>
              </h1>

              <p className="text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Put on your headset and step into the sanctum of ancient
                temples, fly over the Himalayas, or walk the bustling streets of
                Varanasi. No ticket required.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="px-8 py-4 bg-linear-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-cyan-900/50 flex items-center gap-3 hover:-translate-y-1">
                  <Move3d size={20} /> Enter VR Mode
                </button>
                <button className="px-8 py-4 bg-transparent border border-slate-600 hover:border-cyan-500 text-slate-400 hover:text-cyan-400 text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                  Watch Demo
                </button>
              </div>

              {/* Compatibility Icons */}
              <div className="pt-8 flex items-center justify-center lg:justify-start gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="text-xs flex flex-col items-center gap-1">
                  <Cast size={24} />
                  <span>Cast</span>
                </div>
                <div className="w-px h-8 bg-slate-700"></div>
                <div className="text-xs flex flex-col items-center gap-1">
                  <Glasses size={24} />
                  <span>Cardboard</span>
                </div>
                <div className="w-px h-8 bg-slate-700"></div>
                <div className="text-xs flex flex-col items-center gap-1">
                  <Maximize2 size={24} />
                  <span>360° Web</span>
                </div>
              </div>
            </div>

            {/* --- Right Content: VR Mockup Card --- */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md group">
                {/* Glow Effect behind card */}
                <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-emerald-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

                <div className="relative bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl transform transition-transform hover:scale-[1.01] duration-500">
                  {/* Mock VR Viewport */}
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      height={600}
                      width={600}
                      src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop"
                      alt="VR View"
                      className="w-full h-full object-cover opacity-80"
                    />
                    {/* Overlay Grid lines for "VR" effect */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-position-[40px_40px] pointer-events-none"></div>
                    <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>

                    {/* Center Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform">
                        <Move3d size={32} />
                      </div>
                    </div>

                    {/* VR UI Elements */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 rounded-md text-xs font-mono text-cyan-400 border border-cyan-500/30">
                      LIVE 360°
                    </div>
                    <div className="absolute top-4 right-4 flex gap-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-white font-mono">REC</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 bg-slate-900">
                    <div className="flex justify-between items-end mb-2">
                      <div>
                        <h3 className="text-white font-bold text-xl">
                          The Golden Temple
                        </h3>
                        <p className="text-cyan-400 text-sm">
                          Amritsar, Punjab
                        </p>
                      </div>
                      <div className="text-slate-400 text-xs">
                        4K • Spatial Audio
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-slate-800 rounded-full mt-4 overflow-hidden">
                      <div className="w-1/3 h-full bg-linear-to-r from-cyan-500 to-emerald-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          2. CONTENT SECTION (Vertical List of Carousels)
         ================================================================== */}
      <section className="py-20 bg-slate-950 relative z-10">
        <div className="container mx-auto px-6 md:px-12 space-y-16">
          {categories.map((category, catIndex) => (
            <div
              key={catIndex}
              className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000"
              style={{ animationDelay: `${catIndex * 200}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-900/30 rounded-lg text-cyan-400">
                    {category.icon}
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-white">
                    {category.title}
                  </h2>
                </div>

                {/* Navigation Controls */}
                <div className="flex gap-2">
                  <button
                    onClick={() => scroll(catIndex, "left")}
                    className="p-2 rounded-full bg-slate-800 text-slate-300 hover:bg-cyan-600 hover:text-white transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => scroll(catIndex, "right")}
                    className="p-2 rounded-full bg-slate-800 text-slate-300 hover:bg-cyan-600 hover:text-white transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* Horizontal Slider */}
              <div
                ref={(el) => (scrollRefs.current[catIndex] = el)}
                className="flex gap-6 overflow-x-auto pb-8 no-scrollbar scroll-smooth"
              >
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="shrink-0 w-72 md:w-80 snap-start bg-slate-900 rounded-2xl overflow-hidden border border-slate-800"
                  >
                    {/* Thumbnail */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        height={600}
                        width={600}
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <div className="flex items-center justify-between text-sm text-slate-400">
                        <span>{item.views} views</span>
                        <div className="flex items-center gap-2">
                          <button
                            className="flex items-center gap-1 text-emerald-400 text-xs border border-emerald-500/30 px-2 py-1 rounded-full"
                            onClick={() =>
                              setActive3D(active3D === item.id ? null : item.id)
                            }
                          >
                            3D view
                          </button>
                          <button
                            onClick={() =>
                              setActiveVR(activeVR === item.id ? null : item.id)
                            }
                            className="flex items-center gap-1 text-emerald-400 text-xs border border-emerald-500/30 px-2 py-1 rounded-full"
                          >
                            VR
                          </button>
                        </div>
                      </div>

                      {/* Conditional Sketchfab Embed */}
                      {/* {active3D === item.id && item.sketchfab && (
                        <div className="mt-4 w-full aspect-video">
                          <iframe
                            title={item.title}
                            frameBorder="0"
                            allowFullScreen
                            allow="autoplay; fullscreen; xr-spatial-tracking"
                            src={item.sketchfab}
                            className="w-full h-full rounded-lg"
                          ></iframe>
                        </div>
                      )} */}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      {active3D && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="relative w-11/12 md:w-3/4 lg:w-3/4 bg-slate-900 rounded-xl overflow-hidden">
            <button
              onClick={() => setActive3D(null)}
              className="absolute top-3 right-3 text-white text-xl font-bold z-10"
            >
              ×
            </button>
            <iframe
              title="3D Model"
              src={
                categories
                  .flatMap((cat) => cat.items)
                  .find((i) => i.id === active3D)?.sketchfab
              }
              frameBorder="0"
              allowFullScreen
              allow="autoplay; fullscreen; xr-spatial-tracking"
              className="w-full h-[80vh]"
            ></iframe>
          </div>
        </div>
      )}
      {activeVR && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="relative w-11/12 md:w-3/4 lg:w-3/4 bg-slate-900 rounded-xl overflow-hidden">
            <button
              onClick={() => setActiveVR(null)}
              className="absolute top-3 right-3 text-white text-xl font-bold z-10"
            >
              ×
            </button>
            <iframe
              title="VR Video"
              src={
                categories
                  .flatMap((cat) => cat.items)
                  .find((i) => i.id === activeVR)?.url
              }
              frameBorder="0"
              allowFullScreen
              className="w-full h-[80vh]"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default VRLanding;
