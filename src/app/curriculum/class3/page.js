"use client";
import React, { useState, useEffect } from "react";
import { Lightbulb, CheckCircle } from "lucide-react";
import Link from "next/link";

const Class3Page = () => {
  const objectives = [
    "Recognize the purpose of travel and tourism",
    "Identify and respect national symbols",
    "Describe famous monuments and heritage sites of India",
    "Develop basic geographical understanding of India",
    "Recognize cultural diversity across states",
    "Understand main festivals and their importance",
    "Understand how tourism supports people’s livelihoods",
    "Build communication and presentation skills",
    "Develop environmental and social responsibility",
    "Create a simple travel project",
  ];
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    // Calculate overall progress from localStorage
    const total = class3Units.length;
    let sum = 0;
    class3Units.forEach((_, i) => {
      const saved = localStorage.getItem(`class3-progress-${i}`);
      sum += saved ? Number(saved) : 0;
    });
    setOverallProgress(Math.round(sum / total));
  }, []);

  const handleProgressChange = () => {
    const total = class3Units.length;
    let sum = 0;
    class3Units.forEach((_, i) => {
      const saved = localStorage.getItem(`class3-progress-${i}`);
      sum += saved ? Number(saved) : 0;
    });
    setOverallProgress(Math.round(sum / total));
  };

  const learningFocus =
    "Observation, curiosity, reading skills, map skills, early reasoning, values";

  return (
    <section className="font-sans">
      {/* Hero Section */}

      <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20 font-sans">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-600/10 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-teal-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center lg:text-left">
          <div className="lg:w-2/3 mx-auto">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-8">
              Class 3: My India – Land of Beauty, History and Culture
            </h1>

            {/* Objectives */}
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

            {/* Learning Focus */}
            <div className="inline-flex items-center gap-3 bg-emerald-900/70 px-4 py-2 rounded-full text-emerald-200 font-semibold uppercase text-sm">
              <Lightbulb size={16} />
              <span>Learning Focus: {learningFocus}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Units Section */}
      <section className="bg-slate-100 py-16 font-sans">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 text-center ">
            Class 3 Units
          </h2>
          <div className="max-w-6xl mx-auto px-6 pb-10">
            <p className="text-sm text-slate-600 mb-3">
              {overallProgress}% completed
            </p>
            <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {class3Units.map((unit, i) => (
              <UnitCard
                key={i}
                unit={unit.unit}
                summary={unit.summary}
                activity={unit.activity}
                url={unit.url}
                unitKey={i}
              />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Class3Page;
const UnitCard = ({ unit, summary, activity, url, unitKey }) => {
  const [showActivity, setShowActivity] = useState(false);
  const [progress, setProgress] = useState(0);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`class3-progress-${unitKey}`);
    if (saved) {
      setProgress(Number(saved));
    }
  }, [unitKey]);

  // Save progress to localStorage
  const updateProgress = (value) => {
    setProgress(value);
    localStorage.setItem(`class3-progress-${unitKey}`, value);
  };

  return (
    <div className="bg-slate-50 flex flex-col justify-between border border-slate-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">{unit}</h3>

        {/* Progress Text */}
        <p className="text-sm text-emerald-700 font-semibold mb-3">
          Progress: {progress}%
        </p>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-emerald-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="text-gray-700 mb-4">{summary}</p>
      </div>

      <div>
        <div className="flex flex-wrap gap-3 mb-3">
          <div className="flex gap-2">
            <Link
              href={url}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full transition"
            >
              Start Learning
            </Link>

            <button
              className="px-5 py-2 bg-emerald-100 text-emerald-700 rounded-full hover:bg-emerald-200 transition"
              onClick={() => updateProgress(100)}
              disabled={progress === 100}
            >
              {progress === 100 ? "Done" : "Mark as Done"}
            </button>
          </div>
        </div>
        <button
          className="px-5 py-2 border border-emerald-600 text-emerald-600 rounded-full hover:bg-emerald-50 transition"
          onClick={() => setShowActivity(!showActivity)}
        >
          {showActivity ? "Hide Activity" : "Show Activity"}
        </button>
        {showActivity && (
          <div className="mt-2 p-4 text-sm bg-emerald-50 border-l-4 border-emerald-600 rounded-md text-slate-800">
            <p>{activity}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const class3Units = [
  {
    unit: "Unit 1: Why Do We Travel",
    summary: `Meaning of travel, types of travel, visitors, and travel helpers. Key points: Travel teaches new things, meeting people, tasting food, making memories.`,
    activity: `Draw a picture of a place you would like to visit and write one line why.`,
    url: "/curriculum/class3/unit1",
  },
  {
    unit: "Unit 2: National Symbols of India",
    summary: `Introduction to national symbols like Flag, Emblem, Anthem, Animal, Bird, Flower, Currency, and what they stand for.`,
    activity: `Color the national flag and write its three colors correctly. Discuss the importance of each symbol in class.`,
    url: "/curriculum/class3/unit2",
  },
  {
    unit: "Unit 3: Famous Monuments of India",
    summary: `Introduction to monuments: Taj Mahal, Red Fort, Qutub Minar, Gateway of India, Hawa Mahal. Skills: Identify visually, locate on map.`,
    activity: `Circle the monument you want to visit and say why. Share with classmates.`,
    url: "/curriculum/class3/unit3",
  },
  {
    unit: "Unit 4: India’s Geography Basics",
    summary: `Himalayas, Indian Ocean, Thar Desert, major rivers. Map learning: directions, coloring rivers & mountains. Values: Protect natural resources.`,
    activity: `Mark mountains, rivers, deserts on a blank India map. Discuss importance of each feature.`,
    url: "/curriculum/class3/unit4",
  },
  {
    unit: "Unit 5: States, Capitals, and Culture",
    summary: `Learn about states, capitals, food, dress, music, dance, houses. Example: Punjab, Maharashtra, Tamil Nadu, West Bengal, Gujarat.`,
    activity: `Paste a picture of a dress from any state. Present one cultural fact to the class.`,
    url: "/curriculum/class3/unit5",
  },
  {
    unit: "Unit 6: Festivals and Celebrations",
    summary: `National and regional festivals. Emphasis on unity in diversity.`,
    activity: `Class festival chart: each student chooses a festival and shares one fact.`,
    url: "/curriculum/class3/unit6",
  },
  {
    unit: "Unit 7: How Travel Helps Others",
    summary: `Introduction to tourism economy. Jobs created through tourism: guides, drivers, hotel staff, artists, shopkeepers.`,
    activity: `Discuss how tourism creates livelihoods. Make a small poster showing local jobs impacted by tourism.`,
    url: "/curriculum/class3/unit7",
  },
  {
    unit: "Unit 8: My Dream Travel Book",
    summary: `Final project: scrapbook with monument, festival, food, traditional dress, famous place from your state.`,
    activity: `Prepare and present your travel scrapbook in class. Encourage storytelling skills.`,
    url: "/curriculum/class3/unit8",
  },
  {
    unit: "Questionaire",
    summary: `A set of simple questions to assess understanding of key concepts from all units.`,
    activity: `Answer the questions provided at the end of the curriculum to test your knowledge.`,
    url: "/curriculum/class3/questionaire",
  },
];
