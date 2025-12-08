import React from "react";
import { Layers, Puzzle, ArrowRight } from "lucide-react";
import Image from "next/image";
import CurriculumTimeline from "../components/TimeLine";
import ClassWiseProgression from "../components/ClassWiseProgresssion";
import Link from "next/link";

const CourseStructureHero = () => {
  return (
    <>
      <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20 font-sans">
        {/* Background glows */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-indigo-600/10 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700 text-indigo-400 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-black/40">
                <Layers size={16} />
                <span>Course Design</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">
                Structured Learning <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-300 via-purple-400 to-indigo-300">
                  Built for Clear Progress
                </span>
              </h1>

              <p className="text-lg text-slate-300/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A carefully designed course framework that breaks learning into
                clear modules, outcomes, and skill-based milestones. Students
                move step by step through concepts, practice, and real-world
                applications.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href={"/curriculum/layout"} className="px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-black/50 flex items-center gap-3 hover:-translate-y-1 border border-indigo-500/50">
                  View Layout <ArrowRight size={20} />
                </Link>

                <button className="px-8 py-4 bg-transparent border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                  Download Structure
                </button>
              </div>

              {/* Stats */}
              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-slate-300/60">
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">5+</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Learning Levels
                  </p>
                </div>
                <div className="w-px h-8 bg-slate-700"></div>
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">30+</h4>
                  <p className="text-xs uppercase tracking-wide">Modules</p>
                </div>
                <div className="w-px h-8 bg-slate-700"></div>
                <div className="text-center lg:text-left">
                  <h4 className="text-2xl font-bold text-white">100%</h4>
                  <p className="text-xs uppercase tracking-wide">
                    Outcome Focused
                  </p>
                </div>
              </div>
            </div>

            {/* Right Floating Card */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative w-full max-w-md group">
                <div className="absolute top-4 right-4 w-full h-full bg-indigo-900/40 rounded-3xl border border-indigo-700 transform rotate-6 transition-transform group-hover:rotate-3"></div>
                <div className="absolute top-2 right-2 w-full h-full bg-indigo-900/60 rounded-3xl border border-indigo-700 transform rotate-3 transition-transform group-hover:rotate-1"></div>

                <div className="relative z-20 bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-indigo-600/50">
                  <Image
                    height={600}
                    width={600}
                    src="https://franchiseindia.s3.ap-south-1.amazonaws.com/uploads/content/fi/art/686b98fc051ba.webp"
                    alt="Course Structure"
                    className="w-full h-[450px] object-cover opacity-90 hover:opacity-100 transition-all duration-500"
                  />

                  <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-slate-950 via-slate-950/80 to-transparent p-8">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                        <Puzzle size={20} />
                      </div>
                      <span className="text-slate-300 text-sm font-bold tracking-widest uppercase">
                        Featured Section
                      </span>
                    </div>

                    <h3 className="text-white font-serif text-3xl leading-tight">
                      Modular Learning Architecture
                    </h3>

                    <p className="text-slate-400 text-sm mt-2">
                      Clear flow • Skill mapping • Progressive outcomes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CurriculumTimeline />
      <ClassWiseProgression />
      
    </>
  );
};

export default CourseStructureHero;
