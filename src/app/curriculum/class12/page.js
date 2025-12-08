"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Lightbulb, CheckCircle } from "lucide-react";

const Class12Page = () => {
  const objectives = [
    "Analyze India’s tourism economy, policies, and market trends",
    "Understand advanced tourism management and sustainable strategies",
    "Explore career pathways in hospitality, aviation, and cultural management",
    "Apply business planning, financial budgeting, and marketing concepts",
    "Develop tourism products, itineraries, and digital campaigns",
    "Understand heritage laws, cultural diplomacy, and tourism governance",
    "Study the impact of AI, VR, and digital media in tourism",
    "Build entrepreneurial ideas for tourism businesses",
    "Create professional reports, portfolios, and presentations",
    "Develop ethical travel practices and environmental responsibility",
  ];

  const learningFocus =
    "Tourism strategy, sustainable development, entrepreneurship, digital media, research skills";

  return (
    <section className="font-sans">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-indigo-600/10 blur-[120px] rounded-l-full"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-600/10 blur-[100px] rounded-tr-full"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center lg:text-left">
          <div className="lg:w-2/3 mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-8">
              Class 12: Advanced Tourism & Hospitality Management
            </h1>

            {/* Objectives */}
            <div className="bg-indigo-900/70 p-6 rounded-2xl mb-6">
              <h2 className="text-2xl font-semibold text-indigo-200 mb-4">
                Learning Objectives
              </h2>
              <ul className="list-inside space-y-2 text-indigo-100">
                {objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="text-indigo-300 mt-1" size={18} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learning Focus */}
            <div className="inline-flex items-center gap-3 bg-indigo-900/70 px-4 py-2 rounded-full text-indigo-200 font-semibold text-sm">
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
            Class 12 Units
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {class12Units.map((unit, i) => (
              <UnitCard key={i} {...unit} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Class12Page;

const UnitCard = ({ unit, summary, activity, url }) => {
  const [showActivity, setShowActivity] = useState(false);

  return (
    <div className="bg-slate-50 flex flex-col justify-between border border-slate-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-bold text-slate-900 mb-3">{unit}</h3>
      <p className="text-gray-700 mb-4">{summary}</p>

      <div className="flex flex-wrap gap-3">
        <Link
          href={url}
          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition"
        >
          Start Learning
        </Link>
        <button
          onClick={() => setShowActivity(!showActivity)}
          className="px-5 py-2 border border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50 transition"
        >
          {showActivity ? "Hide Activity" : "Show Activity"}
        </button>
      </div>

      {showActivity && (
        <div className="mt-4 p-4 text-sm bg-indigo-50 border-l-4 border-indigo-600 rounded-md text-slate-800">
          {activity}
        </div>
      )}
    </div>
  );
};

const class12Units = [
  {
    unit: "Unit 1: Advanced Tourism Management in India",
    summary:
      "Study India’s tourism structure, governance, trends, and emerging niche tourism segments.",
    activity:
      "Write an analytical essay on India’s global tourism competitiveness.",
    url: "/curriculum/class12/unit1",
  },
  {
    unit: "Unit 2: India’s Tourism Economy & Governance",
    summary:
      "Understand tourism GDP contribution, policies, and the role of government institutions.",
    activity:
      "Analyze tourism trends and evaluate government schemes.",
    url: "/curriculum/class12/unit2",
  },
  {
    unit: "Unit 3: Sustainable & Responsible Tourism in India",
    summary:
      "Explore sustainable models, environmental issues, and responsible tourism frameworks.",
    activity:
      "Create a sustainable tourism checklist and debate restrictions.",
    url: "/curriculum/class12/unit3",
  },
  {
    unit: "Unit 4: Cultural, Heritage & Archaeological Tourism",
    summary:
      "Study UNESCO sites, heritage laws, and cultural tourism circuits.",
    activity:
      "Prepare a detailed heritage report on a UNESCO site.",
    url: "/curriculum/class12/unit4",
  },
  {
    unit: "Unit 5: Advanced Hospitality & Hotel Management",
    summary:
      "Learn hotel operations, guest experience design, and hospitality ethics.",
    activity:
      "Role-play managing a hotel during peak tourist season.",
    url: "/curriculum/class12/unit5",
  },
  {
    unit: "Unit 6: Tour Operations, Logistics & Travel Planning",
    summary:
      "Understand tour operator roles, itinerary building, and travel documentation.",
    activity:
      "Build luxury, budget, and eco-friendly travel itineraries.",
    url: "/curriculum/class12/unit6",
  },
  {
    unit: "Unit 7: Entrepreneurship in India’s Tourism Sector",
    summary:
      "Explore startup ideas, branding, digital marketing, and innovation in tourism.",
    activity:
      "Create a full business plan for a tourism startup.",
    url: "/curriculum/class12/unit7",
  },
  {
    unit: "Unit 8: Technology, Digital Media & Smart Tourism",
    summary:
      "Study AI, VR, drones, mapping, and social media in tourism.",
    activity:
      "Create a digital travel poster or short travel reel.",
    url: "/curriculum/class12/unit8",
  },
  {
    unit: "Unit 9: Environmental Threats in India’s Tourism Zones",
    summary:
      "Analyze pollution, overdevelopment, habitat loss, and sustainable solutions.",
    activity:
      "Propose solutions for sustainable tourism in your city.",
    url: "/curriculum/class12/unit9",
  },
  {
    unit: "Teacher Support & Assessment",
    summary:
      "Competency mapping, evaluation framework, and project guidelines.",
    activity:
      "Prepare a final tourism strategy report.",
    url: "/curriculum/class12/assessment",
  },
];
