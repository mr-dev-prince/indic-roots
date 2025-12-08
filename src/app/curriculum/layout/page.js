"use client";

import {
  Layers,
  ArrowRight,
  Puzzle,
  BookOpen,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CourseHero() {
  return (
    <>
      <section className="relative min-h-screen bg-neutral-950 flex items-center overflow-hidden pt-20 font-sans">
        {/* Background glows */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-amber-500/10 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-rose-500/10 blur-[100px] rounded-tr-full pointer-events-none"></div>
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/80 border border-neutral-700 text-amber-400 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-black/40">
                <Layers size={16} />
                <span>Tourism Course</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">
                Explore India Through
                <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-rose-400 to-amber-300">
                  Structured Learning
                </span>
              </h1>

              <p className="text-lg text-neutral-300/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A class-wise learning journey designed to build knowledge about
                culture, geography, heritage, and tourism careers from Class 3
                to Class 12.
              </p>

              {/* Cards section below stays same except color classes */}
            </div>

            {/* Right Floating Image Card */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md group">
                <div className="absolute top-4 right-4 w-full h-full bg-amber-900/40 rounded-3xl border border-amber-700 transform rotate-6 transition-transform group-hover:rotate-3"></div>
                <div className="absolute top-2 right-2 w-full h-full bg-rose-900/60 rounded-3xl border border-rose-700 transform rotate-3 transition-transform group-hover:rotate-1"></div>

                <div className="relative z-20 bg-neutral-950 rounded-3xl overflow-hidden shadow-2xl border border-amber-600/50">
                  <Image
                    height={600}
                    width={600}
                    src="https://franchiseindia.s3.ap-south-1.amazonaws.com/uploads/content/fi/art/686b98fc051ba.webp"
                    alt="Course Structure"
                    className="w-full h-[450px] object-cover opacity-90 hover:opacity-100 transition-all duration-500"
                  />

                  <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-neutral-950 via-neutral-950/80 to-transparent p-8">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
                        <Puzzle size={20} />
                      </div>
                      <span className="text-neutral-300 text-sm font-bold tracking-widest uppercase">
                        Featured Module
                      </span>
                    </div>

                    <h3 className="text-white font-serif text-3xl leading-tight">
                      Class-wise Learning Flow
                    </h3>

                    <p className="text-neutral-400 text-sm mt-2">
                      Structured • Progressive • Outcome Focused
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LearningObjectivesPage />
    </>
  );
}

const classes = [
  {
    class: "Class 3",
    objective:
      "Learn about India’s states, capitals, and popular tourist spots.",
      url: "/curriculum/class3",
  },
  {
    class: "Class 4",
    objective:
      "Understand cultural heritage and local history through stories and visuals.",
       url: "/curriculum/class4",
  },
  {
    class: "Class 5",
    objective:
      "Explore festivals, rituals, and traditional attire of different regions.",
      url: "/curriculum/class5",
  },
  {
    class: "Class 6",
    objective:
      "Study India’s geography, biodiversity, and historical monuments in depth.",
      url: "/curriculum/class6",
  },
  {
    class: "Class 7",
    objective:
      "Understand historical and cultural significance of sites, architecture, and festivals.",
      url: "/curriculum/class7",
  },
  {
    class: "Class 8",
    objective: "Explore regional cuisines, handicrafts, and performing arts.",
    url: "/curriculum/class8",
  },
  {
    class: "Class 9",
    objective:
      "Learn sustainable tourism practices and India’s tourism economy.",
    url: "/curriculum/class9",
  },
  {
    class: "Class 10",
    objective: "Study tourism laws, ethics, and global tourism trends.",
    url: "/curriculum/class10",
  },
  {
    class: "Class 11",
    objective:
      "Explore entrepreneurship in tourism, travel technology, and adventure tourism.",
    url: "/curriculum/class11",
  },
  {
    class: "Class 12",
    objective:
      "Develop an advanced understanding of tourism management, cultural promotion, and career planning.",
    url: "/curriculum/class12",
  },
];

function LearningObjectivesPage() {
  return (
    <section className="min-h-screen bg-neutral-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-white">
            Class-wise Learning Objectives
          </h1>
          <p className="text-neutral-400 mt-4 text-lg">
            Explore what students will learn at each stage
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {classes.map((item, index) => (
            <div
              key={index}
              className="relative group w-full max-w-md mx-auto perspective-1000"
            >
              <div className="relative z-20 bg-neutral-900/80 rounded-3xl overflow-hidden shadow-2xl border border-amber-600/50 p-8 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4 text-amber-400">
                  <BookOpen size={22} />
                  <h2 className="text-xl font-bold text-white">{item.class}</h2>
                </div>

                <p className="text-neutral-300 leading-relaxed flex-1">
                  {item.objective}
                </p>

                <Link href={item.url} className="mt-6 w-full py-3 bg-linear-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                  Start Learning <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
