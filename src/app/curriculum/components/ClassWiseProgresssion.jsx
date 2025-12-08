import React from "react";
import { GraduationCap, Target, Briefcase, Trophy } from "lucide-react";

const progressionData = [
  {
    class: "3",
    objectives:
      "Learn about India’s states, capitals, and popular tourist spots.",
    skills: "Mapping, basic research, memory skills.",
    careers: "Introduction to careers in tourism management.",
    
  },
  {
    class: "4",
    objectives:
      "Understand cultural heritage and local history through stories and visuals.",
    skills: "Presentation, drawing, writing short reports.",
    careers: "Exposure to museum curators, heritage site staff.",
  },
  {
    class: "5",
    objectives:
      "Explore festivals, rituals, and traditional attire of different regions.",
    skills: "Cultural appreciation, observation, teamwork.",
    careers: "Awareness of event planning, cultural tourism roles.",
  },
  {
    class: "6",
    objectives:
      "Study India’s geography, biodiversity, and historical monuments in depth.",
    skills: "Project work, analytical thinking, group activities.",
    careers: "Introduction to eco-tourism, travel consultancy.",
  },
  {
    class: "7",
    objectives:
      "Understand historical and cultural significance of sites, architecture, and festivals.",
    skills: "Research, critical thinking, digital literacy.",
    careers: "Insight into roles like travel bloggers, tour operators.",
  },
  {
    class: "8",
    objectives: "Explore regional cuisines, handicrafts, and performing arts.",
    skills: "Reporting, interviewing, multimedia skills.",
    careers: "Exposure to careers in hospitality and cultural management.",
  },
  {
    class: "9",
    objectives:
      "Learn sustainable tourism practices and India’s tourism economy.",
    skills: "Problem-solving, planning, communication.",
    careers: "Awareness of hotel management, tour operations, and marketing.",
  },
  {
    class: "10",
    objectives: "Study tourism laws, ethics, and global tourism trends.",
    skills: "Analytical skills, writing, project management.",
    careers: "Introduction to career paths in travel agencies, eco-tourism.",
  },
  {
    class: "11",
    objectives:
      "Explore entrepreneurship in tourism, travel technology, and adventure tourism.",
    skills: "Research, critical thinking, leadership skills.",
    careers:
      "Awareness of startup opportunities, travel consultancy, digital tourism.",
  },
  {
    class: "12",
    objectives:
      "Advanced understanding of tourism management, cultural promotion, and career planning.",
    skills: "Strategic thinking, presentation, portfolio building.",
    careers:
      "Preparation for careers in travel & tourism, hospitality, cultural management, and tourism policy roles.",
  },
];

const ClassWiseProgression = () => {
  return (
    <section className="bg-slate-50 py-24 font-sans">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-blue-900">
            Class-wise Learning Progression
          </h2>
          <p className="text-gray-600 mt-3 max-w-3xl mx-auto">
            A clear, structured learning journey that grows with every class,
            building knowledge, skills, and career awareness step by step.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {progressionData.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-blue-100 rounded-2xl p-7 shadow-sm hover:shadow-lg transition"
            >
              {/* Class Badge */}
              <div className="flex items-center justify-between mb-5">
                <span className="px-4 py-1 bg-blue-100 text-blue-700 text-sm font-bold rounded-full">
                  Class {item.class}
                </span>
                <GraduationCap className="text-blue-600" size={22} />
              </div>

              {/* Objectives */}
              <div className="mb-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-blue-700 uppercase mb-2">
                  <Target size={16} />
                  Learning Objectives
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.objectives}
                </p>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-blue-700 uppercase mb-2">
                  <Trophy size={16} />
                  Skills Developed
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.skills}
                </p>
              </div>

              {/* Career */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-blue-700 uppercase mb-2">
                  <Briefcase size={16} />
                  Career Exposure
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.careers}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassWiseProgression;
