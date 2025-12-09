"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Lightbulb, CheckCircle } from "lucide-react";

const Class5Page = () => {
  const objectives = [
    "Understand the importance of travel and tourism in India and the world",
    "Learn about cultural heritage, monuments, festivals, and traditions",
    "Develop geographical knowledge through maps, directions, and landscapes",
    "Gain awareness about eco-friendly travel and safety practices",
    "Build curiosity, creativity, and storytelling through travel experiences",
    "Appreciate diversity in languages, food, and people",
  ];

  const learningFocus =
    "Observation, map-reading, cultural awareness, creativity, responsible travel";

  return (
    <section className="font-sans">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-600/10 blur-[120px] rounded-l-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-teal-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center lg:text-left">
          <div className="lg:w-2/3 mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-8">
              Class 5: Travel, Culture and Responsible Exploration
            </h1>

            {/* Objectives */}
            <div className="bg-emerald-900/70 p-6 rounded-2xl mb-6">
              <h2 className="text-2xl font-semibold text-emerald-200 mb-4">
                Learning Objectives
              </h2>
              <ul className="list-inside space-y-2 text-emerald-100">
                {objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="text-emerald-300 mt-1" size={18} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learning Focus */}
            <div className="inline-flex items-center gap-3 bg-emerald-900/70 px-4 py-2 rounded-full text-emerald-200 font-semibold text-sm">
              <Lightbulb size={16} />
              <span>Learning Focus: {learningFocus}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Units Section */}
      <section className="bg-slate-100 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 text-center mb-16">
            Class 5 Units
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {class5Units.map((unit, i) => (
              <UnitCard key={i} {...unit} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Class5Page;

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
          onClick={() => setShowActivity(!showActivity)}
          className="px-5 py-2 border border-emerald-600 text-emerald-600 rounded-full hover:bg-emerald-50 transition"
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

const class5Units = [
  {
    unit: "Unit 1: Introduction to Travel & Tourism",
    summary:
      "Meaning of travel, why people travel, and types of tourism like adventure, cultural, nature, heritage, and food tourism.",
    activity:
      "Draw your dream travel place and write 3 reasons. Sort pictures into tourism types.",
    url: "/curriculum/class5/unit1",
  },
  {
    unit: "Unit 2: Exploring India",
    summary:
      "Learn about Indian states, famous cities, monuments, landmarks, and natural wonders like rivers and mountains.",
    activity:
      "Mark 5 tourist places on an India map and create a postcard from a chosen place.",
    url: "/curriculum/class5/unit2",
  },
  {
    unit: "Unit 3: Culture, Heritage & Festivals",
    summary:
      "Understanding culture, traditional festivals, and the importance of monuments and heritage sites.",
    activity:
      "Take part in a class cultural parade and make a mini heritage booklet.",
    url: "/curriculum/class5/unit3",
  },
  {
    unit: "Unit 4: Travel Skills for Students",
    summary:
      "Map skills, compass directions, trip planning, and basic travel journaling.",
    activity:
      "Play compass direction game and plan a one-day school trip.",
    url: "/curriculum/class5/unit4",
  },
  {
    unit: "Unit 5: Environment & Eco-friendly Tourism",
    summary:
      "Learning how to protect nature, follow responsible travel habits, and manage waste.",
    activity:
      "Design a Clean & Green travel poster and make a craft using recycled items.",
    url: "/curriculum/class5/unit5",
  },
  {
    unit: "Unit 6: Safety, Behaviour & Good Practices",
    summary:
      "Travel safety rules, good behaviour with locals, and basic emergency awareness.",
    activity:
      "Role-play safe and unsafe travel behaviour and create a safety checklist.",
    url: "/curriculum/class5/unit6",
  },
];
