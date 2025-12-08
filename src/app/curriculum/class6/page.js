"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Lightbulb, CheckCircle } from "lucide-react";

const Class6Page = () => {
  const objectives = [
    "Explain why people travel and how tourism supports the economy",
    "Identify major physical features of India using maps",
    "Describe key cultural traditions and heritage sites",
    "Understand basics of transport systems in India",
    "Identify professions in the tourism industry",
    "Recognize threats to heritage and suggest conservation methods",
    "Compare Indian states by culture, food, and tourist places",
    "Build basic itinerary planning and presentation skills",
    "Use simple online tools for travel research",
    "Show responsible citizenship while travelling",
  ];

  const learningFocus =
    "Map skills, cultural awareness, critical thinking, environmental responsibility, communication";

  return (
    <section className="font-sans">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-600/10 blur-[120px] rounded-l-full"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-teal-600/10 blur-[100px] rounded-tr-full"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center lg:text-left">
          <div className="lg:w-2/3 mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-8">
              Class 6: Travel, Geography and Cultural Awareness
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
            Class 6 Units
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {class6Units.map((unit, i) => (
              <UnitCard key={i} {...unit} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Class6Page;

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

const class6Units = [
  {
    unit: "Unit 1: Why People Travel – Beyond Fun",
    summary:
      "Understanding deeper reasons for travel such as education, business, adventure, medical, pilgrimage, and eco-tourism.",
    activity:
      "Create a travel card for any Indian city and discuss what happens if travel stops.",
    url: "/curriculum/class6/unit1",
  },
  {
    unit: "Unit 2: India’s Physical Geography & Map Skills",
    summary:
      "Study India’s landforms, rivers, islands, and climate zones with strong focus on map-reading skills.",
    activity:
      "Mark landforms on the map and create a rivers and cities support chart.",
    url: "/curriculum/class6/unit2",
  },
  {
    unit: "Unit 3: Heritage of India – Natural & Cultural",
    summary:
      "Explore UNESCO heritage sites, types of heritage, and threats to historical and natural monuments.",
    activity:
      "Design a heritage protection poster and play a monument–state matching game.",
    url: "/curriculum/class6/unit3",
  },
  {
    unit: "Unit 4: Transport Systems in India",
    summary:
      "Learn about roadways, railways, waterways, airways, and basic ticket and route planning skills.",
    activity:
      "Plan the fastest travel route from your city to another destination.",
    url: "/curriculum/class6/unit4",
  },
  {
    unit: "Unit 5: States, Culture & Food Trails",
    summary:
      "Explore languages, art forms, traditional dresses, and cuisines of different Indian states.",
    activity:
      "Create a one-page food trail guide and match dress and dance forms with states.",
    url: "/curriculum/class6/unit5",
  },
  {
    unit: "Teacher Support & Assessment",
    summary:
      "Guidelines for competency mapping, digital research skills, and overall student assessment structure.",
    activity:
      "Project-based evaluation through map work, presentations, and travel itinerary creation.",
    url: "/curriculum/class6/assessment",
  },
];
