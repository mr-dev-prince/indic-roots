"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Lightbulb, CheckCircle } from "lucide-react";

const Class4Page = () => {
  const objectives = [
    "Understand the concept of travel and transportation in detail",
    "Identify different modes and routes of travel",
    "Describe travel places like bus stations, railway stations, airports, and ports",
    "Recognize people who help us during travel and respect their work",
    "Explain travel rules and safety",
    "Observe differences in short and long distance travel",
    "Understand how travel connects people and places",
    "Show responsibility while traveling",
    "Create simple travel charts, drawings, and projects",
  ];

  const learningFocus =
    "Observation, map skills, decision making, safety awareness, values, communication";

  return (
    <section className="font-sans">
      {/* Hero */}
      <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-600/10 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-teal-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center lg:text-left">
          <div className="lg:w-2/3 mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-8">
              Class 4: Travel and Transport – Connecting People and Places
            </h1>

            <div className="bg-emerald-900/70 p-6 rounded-2xl mb-6">
              <h2 className="text-2xl font-semibold text-emerald-200 mb-4">
                Objectives
              </h2>
              <ul className="list-disc list-inside text-emerald-100 space-y-2">
                {objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="text-emerald-300 mt-1" size={18} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="inline-flex items-center gap-3 bg-emerald-900/70 px-4 py-2 rounded-full text-emerald-200 font-semibold uppercase text-sm">
              <Lightbulb size={16} />
              <span>Learning Focus: {learningFocus}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Units */}
      <section className="bg-slate-100 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 text-center mb-16">
            Class 4 Units
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {class4Units.map((unit, i) => (
              <UnitCard key={i} {...unit} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Class4Page;

const UnitCard = ({ unit, summary, activity, url }) => {
  const [showActivity, setShowActivity] = useState(false);

  return (
    <div className="bg-slate-50 flex flex-col justify-between border border-slate-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-bold text-slate-900 mb-3">{unit}</h3>
      <p className="text-gray-700 mb-4">{summary}</p>
      <div className="flex flex-wrap gap-3">
        <Link
          href={url}
          className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full transition"
        >
          Start Learning
        </Link>
        <button
          className="px-5 py-2 border border-emerald-600 text-emerald-600 rounded-full hover:bg-emerald-50 transition"
          onClick={() => setShowActivity(!showActivity)}
        >
          {showActivity ? "Hide Activity" : "Show Activity"}
        </button>
      </div>

      {showActivity && (
        <div className="mt-4 p-4 text-sm bg-emerald-50 border-l-4 border-emerald-600 rounded-md text-slate-800">
          {activity}
        </div>
      )}
    </div>
  );
};

const class4Units = [
  {
    unit: "Unit 1: Why Do We Travel",
    summary:
      "Understanding why we travel for education, work, shopping, fun, and meeting people. Short and long distance travel.",
    activity:
      "Draw a place you visited and write two sentences about your trip.",
    url: "/curriculum/class4/unit1",
  },
  {
    unit: "Unit 2: Modes of Travel",
    summary:
      "Four modes of travel: Road, Rail, Air, and Water, and when to use each one.",
    activity:
      "Sort pictures into Road / Rail / Air / Water and paste them.",
    url: "/curriculum/class4/unit2",
  },
  {
    unit: "Unit 3: Travel Vehicles",
    summary:
      "Different vehicles for road, rail, air, and water journeys and their uses.",
    activity:
      "Circle fast vehicles in the picture and write one use of a bus and train.",
    url: "/curriculum/class4/unit3",
  },
  {
    unit: "Unit 4: People Who Help Us Travel",
    summary:
      "Learning about drivers, conductors, pilots, guards, sailors, and station staff.",
    activity:
      "Role-play a ticket checker and passenger conversation.",
    url: "/curriculum/class4/unit4",
  },
  {
    unit: "Unit 5: Travel Stations and Places",
    summary:
      "Bus stations, railway stations, airports, and ports, and how signboards help us.",
    activity:
      "Label parts of a railway station in a diagram.",
    url: "/curriculum/class4/unit5",
  },
  {
    unit: "Unit 6: Travel Rules and Safety",
    summary:
      "Basic safety rules like wearing seat belts, obeying traffic lights, and safe behavior.",
    activity:
      "Draw traffic lights and write what each color means.",
    url: "/curriculum/class4/unit6",
  },
  {
    unit: "Unit 7: Travel Cost and Time",
    summary:
      "Understanding how cost and time differ depending on the travel mode.",
    activity:
      "Compare train vs airplane travel time in a simple table.",
    url: "/curriculum/class4/unit7",
  },
  {
    unit: "Unit 8: Benefits of Travel",
    summary:
      "Learning how travel teaches us culture, food, language, and connects people.",
    activity:
      "Create a mini travel diary with pictures.",
    url: "/curriculum/class4/unit8",
  },
];
