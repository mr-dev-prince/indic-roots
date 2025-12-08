import React from "react";
import { BookOpen, Map, Landmark, Briefcase, Rocket } from "lucide-react";

const curriculum = [
  {
    class: "1–2",
    focus: "Awareness & Curiosity",
    topics: ["Monuments", "Festivals", "Cultural symbols"],
    skills: ["Observation", "Storytelling"],
    careerExposure: ["Travel guides", "Cultural ambassadors"],
  },
  {
    class: "3–5",
    focus: "Recognition & Exploration",
    topics: ["Indian states", "Local history", "Cuisine"],
    skills: ["Mapping", "Basic research", "Teamwork"],
    careerExposure: ["Tour guides", "Chefs", "Museum assistants"],
  },
  {
    class: "6–8",
    focus: "Cultural Understanding & Projects",
    topics: ["Historical sites", "Handicrafts", "Arts"],
    skills: ["Research", "Critical thinking", "Presentation"],
    careerExposure: [
      "Eco-tourism",
      "Travel consultancy",
      "Cultural management",
    ],
  },
  {
    class: "9–10",
    focus: "Analytical & Responsible Tourism",
    topics: ["Tourism laws", "Ethics", "Tourism economy"],
    skills: ["Planning", "Problem-solving", "Writing"],
    careerExposure: ["Travel agencies", "Hotel management", "Tour operations"],
  },
  {
    class: "11–12",
    focus: "Advanced Tourism & Entrepreneurship",
    topics: ["Adventure tourism", "Travel technology", "Cultural promotion"],
    skills: ["Strategic thinking", "Leadership", "Portfolio building"],
    careerExposure: [
      "Tourism startups",
      "Consultancy",
      "Cultural management",
      "Tourism policy",
    ],
  },
];

const icons = [BookOpen, Map, Landmark, Briefcase, Rocket];

const CurriculumTimeline = () => {
  return (
    <section className="bg-slate-50 py-24 font-sans">
      <div className="container mx-auto px-6 max-w-5xl relative">
        {/* Center line */}
        <div className="hidden md:block absolute left-1/2 top-16 w-1 h-full bg-blue-200 transform -translate-x-1/2"></div>

        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-blue-900 mb-20">
          Learning Journey (Classes 1 – 12)
        </h2>

        <div className="space-y-20">
          {curriculum.map((item, index) => {
            const Icon = icons[index];
            const isReverse = index % 2 === 0;

            return (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center ${
                  isReverse ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Empty Side */}
                <div className="hidden md:block md:w-1/2"></div>

                {/* Middle Icon */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 z-10 w-14 h-14 bg-blue-600 text-white rounded-full items-center justify-center shadow-lg border-4 border-slate-50">
                  <Icon size={24} />
                </div>

                {/* Card */}
                <div className="w-full md:w-1/2 px-4">
                  <div
                    className={`bg-white border-t-4 border-blue-600 rounded-2xl shadow-md p-8 hover:shadow-xl transition ${
                      isReverse ? "md:text-left" : "md:text-right"
                    }`}
                  >
                    {/* Mobile Icon */}
                    <div className="md:hidden flex justify-center mb-4">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg">
                        <Icon size={20} />
                      </div>
                    </div>

                    <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 text-sm font-bold rounded-full mb-3">
                      Classes {item.class}
                    </span>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {item.focus}
                    </h3>

                    {/* Topics */}
                    <div className="mt-4">
                      <h4 className="text-sm font-bold text-blue-700 uppercase mb-2">
                        Key Topics
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.topics.map((topic, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-blue-50 text-blue-800 text-sm rounded-full"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Skills */}
                    <div className="mt-4">
                      <h4 className="text-sm font-bold text-blue-700 uppercase mb-2">
                        Skills Built
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Careers */}
                    <div className="mt-4">
                      <h4 className="text-sm font-bold text-blue-700 uppercase mb-2">
                        Career Exposure
                      </h4>
                      <ul className="text-gray-700 list-disc list-inside text-sm space-y-1">
                        {item.careerExposure.map((career, i) => (
                          <li key={i}>{career}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CurriculumTimeline;
