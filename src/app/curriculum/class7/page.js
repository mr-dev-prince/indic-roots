"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Lightbulb, CheckCircle } from "lucide-react";

const Class7Page = () => {
  const objectives = [
    "Explain the importance of tourism in India",
    "Identify major tourist states and attractions",
    "Understand India’s physical geography",
    "Describe heritage, culture, crafts, and traditions",
    "Understand Indian transport systems",
    "Recognize environmental challenges in Indian tourism",
    "Plan simple domestic itineraries and budgets",
    "Use travel-related digital tools safely",
    "Develop cultural sensitivity and responsible travel habits",
  ];

  const learningFocus =
    "Indian geography, cultural literacy, digital tools, sustainability, budgeting, responsible travel";

  return (
    <section className="font-sans">
      {/* Hero */}
      <section className="relative min-h-screen bg-slate-950 flex items-center pt-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-600/10 blur-[120px] rounded-l-full"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-teal-600/10 blur-[100px] rounded-tr-full"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center lg:text-left">
          <div className="lg:w-2/3 mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">
              Class 7: Tourism and Geography of India
            </h1>

            {/* Objectives */}
            <div className="bg-emerald-900/70 p-6 rounded-2xl mb-6">
              <h2 className="text-2xl font-semibold text-emerald-200 mb-4">
                Learning Objectives
              </h2>
              <ul className="space-y-2 text-emerald-100">
                {objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="text-emerald-300 mt-1" size={18} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learning Focus */}
            <div className="inline-flex items-center gap-3 bg-emerald-900/70 px-4 py-2 rounded-full text-emerald-200 text-sm font-semibold">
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
            Class 7 Units
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {class7Units.map((unit, i) => (
              <UnitCard key={i} {...unit} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Class7Page;

const UnitCard = ({ unit, summary, activity, url }) => {
  const [showActivity, setShowActivity] = useState(false);

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">
      <h3 className="text-xl font-bold text-slate-900 mb-3">{unit}</h3>
      <p className="text-gray-700 mb-4">{summary}</p>

      <div className="flex flex-wrap gap-3">
        <Link
          href={url}
          className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full"
        >
          Start Learning
        </Link>
        <button
          onClick={() => setShowActivity(!showActivity)}
          className="px-5 py-2 border border-emerald-600 text-emerald-600 rounded-full hover:bg-emerald-50"
        >
          {showActivity ? "Hide Activity" : "Show Activity"}
        </button>
      </div>

      {showActivity && (
        <div className="mt-4 p-4 bg-emerald-50 border-l-4 border-emerald-600 text-sm rounded-md text-slate-800">
          {activity}
        </div>
      )}
    </div>
  );
};

const class7Units = [
  {
    unit: "Unit 1: What is Tourism in India?",
    summary:
      "Understanding Indian tourism, types of tourism, and its role in unity, economy, and culture.",
    activity:
      "Mark tourist states on the map and discuss how tourism unites India.",
    url: "/curriculum/class7/unit1",
  },
  {
    unit: "Unit 2: India’s Geography Basics",
    summary:
      "Learn India’s physical divisions, climate zones, major rivers, and famous natural features.",
    activity:
      "Mark physical divisions and locate tourist destinations on maps.",
    url: "/curriculum/class7/unit2",
  },
  {
    unit: "Unit 3: Culture of India – Regional Comparison",
    summary:
      "Compare regions by food, dress, festivals, and languages with cultural tourism case studies.",
    activity:
      "Create a Venn diagram comparing two Indian states.",
    url: "/curriculum/class7/unit3",
  },
  {
    unit: "Unit 4: Heritage Conservation in India",
    summary:
      "Explore UNESCO heritage sites, threats to monuments, and conservation methods.",
    activity:
      "Design a poster to save Indian heritage and compare major sites.",
    url: "/curriculum/class7/unit4",
  },
  {
    unit: "Unit 5: Transport & Communication in Indian Tourism",
    summary:
      "Understand railways, highways, airports, online booking, and digital travel tools.",
    activity:
      "Role-play a railway reservation scenario and match airport codes.",
    url: "/curriculum/class7/unit5",
  },
  {
    unit: "Unit 6: Economics of Indian Tourism",
    summary:
      "Learn how tourism creates jobs and supports local industries.",
    activity:
      "Plan a 3-day budget trip within India.",
    url: "/curriculum/class7/unit6",
  },
  {
    unit: "Unit 7: Environment & Sustainable Tourism in India",
    summary:
      "Explore eco-tourism, wildlife protection, pollution, and waste management.",
    activity:
      "Debate tourist restrictions and create a green travel pledge.",
    url: "/curriculum/class7/unit7",
  },
  {
    unit: "Unit 8: Digital Tourism & Technology in India",
    summary:
      "Understand travel apps, virtual tours, drones, online booking, and cyber safety.",
    activity:
      "Compare travel apps and create a virtual tour video.",
    url: "/curriculum/class7/unit8",
  },
  {
    unit: "Unit 9: Famous Tourist Destinations of India",
    summary:
      "Explore natural, historical, modern, and adventure destinations of India.",
    activity:
      "Create a travel brochure for one Indian destination.",
    url: "/curriculum/class7/unit9",
  },
  {
    unit: "Teacher Support & Assessment",
    summary:
      "Assessment structure, competency mapping, and project guidelines.",
    activity:
      "Create a 5-day itinerary project focused on India.",
    url: "/curriculum/class7/assessment",
  },
];
