"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Lightbulb, CheckCircle } from "lucide-react";

const Class8Page = () => {
  const objectives = [
    "Understand global tourism concepts",
    "Identify world tourist regions and landmarks",
    "Understand world physical geography",
    "Recognize different cultures and societies",
    "Learn international transport systems",
    "Understand sustainable tourism practices",
    "Plan international trips with budgeting",
    "Use travel technology and tools safely",
    "Develop global citizenship and ethical travel habits", 
  ];

  const learningFocus =
    "World geography, global cultures, sustainability, digital tourism, travel planning";

  return (
    <section className="font-sans">
      {/* Hero */}
      <section className="relative min-h-screen bg-slate-950 flex items-center pt-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-indigo-600/10 blur-[120px] rounded-l-full" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-600/10 blur-[100px] rounded-tr-full" />

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center lg:text-left">
          <div className="lg:w-2/3 mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">
              Class 8: World Tourism and Global Geography
            </h1>

            {/* Objectives */}
            <div className="bg-indigo-900/70 p-6 rounded-2xl mb-6">
              <h2 className="text-2xl font-semibold text-indigo-200 mb-4">
                Learning Objectives
              </h2>
              <ul className="space-y-2 text-indigo-100">
                {objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="text-indigo-300 mt-1" size={18} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learning Focus */}
            <div className="inline-flex items-center gap-3 bg-indigo-900/70 px-4 py-2 rounded-full text-indigo-200 text-sm font-semibold">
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
            Class 8 Units
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {class8Units.map((unit, i) => (
              <UnitCard key={i} {...unit} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Class8Page;

const UnitCard = ({ unit, summary, activity, url }) => {
  const [showActivity, setShowActivity] = useState(false);

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">
      <h3 className="text-xl font-bold text-slate-900 mb-3">{unit}</h3>
      <p className="text-gray-700 mb-4">{summary}</p>

      <div className="flex flex-wrap gap-3">
        <Link
          href={url}
          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full"
        >
          Start Learning
        </Link>
        <button
          onClick={() => setShowActivity(!showActivity)}
          className="px-5 py-2 border border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50"
        >
          {showActivity ? "Hide Activity" : "Show Activity"}
        </button>
      </div>

      {showActivity && (
        <div className="mt-4 p-4 bg-indigo-50 border-l-4 border-indigo-600 text-sm rounded-md text-slate-800">
          {activity}
        </div>
      )}
    </div>
  );
};

const class8Units = [
  {
    unit: "Unit 1: Introduction to Global Tourism",
    summary:
      "Understanding international tourism, types of global travel, and tourism as a global industry.",
    activity:
      "Mark top tourist countries on the world map and discuss tourism benefits.",
    url: "/curriculum/class8/unit1",
  },
  {
    unit: "Unit 2: World Physical Geography",
    summary:
      "Learn about continents, climate zones, oceans, mountains, and rivers of the world.",
    activity:
      "Label continents and major physical features on a world map.",
    url: "/curriculum/class8/unit2",
  },
  {
    unit: "Unit 3: Cultures of the World",
    summary:
      "Explore languages, food, festivals, clothing, and traditions across continents.",
    activity:
      "Create a cultural comparison chart between two countries.",
    url: "/curriculum/class8/unit3",
  },
  {
    unit: "Unit 4: World Heritage & Conservation",
    summary:
      "Understand UNESCO world heritage sites and conservation challenges globally.",
    activity:
      "Design a poster on protecting world heritage monuments.",
    url: "/curriculum/class8/unit4",
  },
  {
    unit: "Unit 5: Global Transport & Communication",
    summary:
      "Learn about international air travel, shipping routes, rail systems, and digital travel tools.",
    activity:
      "Match international airport codes and simulate booking tickets.",
    url: "/curriculum/class8/unit5",
  },
  {
    unit: "Unit 6: Tourism & Global Economy",
    summary:
      "Understand how tourism creates jobs and supports global trade and local businesses.",
    activity:
      "Plan a simple international travel budget.",
    url: "/curriculum/class8/unit6",
  },
  {
    unit: "Unit 7: Sustainable Tourism Worldwide",
    summary:
      "Learn responsible tourism, eco-friendly practices, and wildlife conservation worldwide.",
    activity:
      "Debate over-tourism and create a responsible travel pledge.",
    url: "/curriculum/class8/unit7",
  },
  {
    unit: "Unit 8: Technology in Global Tourism",
    summary:
      "Explore virtual tours, travel apps, AI travel tools, and cyber safety.",
    activity:
      "Compare two global travel platforms and create a virtual tour.",
    url: "/curriculum/class8/unit8",
  },
  {
    unit: "Unit 9: Famous Tourist Destinations of the World",
    summary:
      "Discover natural wonders, historical monuments, modern cities, and adventure locations.",
    activity:
      "Design a travel brochure for a world destination.",
    url: "/curriculum/class8/unit9",
  },
  {
    unit: "Teacher Support & Assessment",
    summary:
      "Rubrics, assessment patterns, and global project guidelines.",
    activity:
      "Create a 5-day international travel itinerary project.",
    url: "/curriculum/class8/assessment",
  },
];
