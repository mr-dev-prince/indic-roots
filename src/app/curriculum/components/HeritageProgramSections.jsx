import React from "react";
import {
  Target,
  Map,
  Landmark,
  GraduationCap,
  Briefcase,
  Leaf,
} from "lucide-react";

const HeritageProgramSections = () => {
  const objectives = [
    "Introduce students to India’s geography, culture, and heritage.",
    "Teach recognition of famous monuments, festivals, and art forms.",
    "Build awareness of sustainable and responsible tourism.",
    "Develop basic research, observation, and presentation skills.",
    "Improve communication and storytelling through travel-related content.",
    "Familiarize students with careers in travel, tourism, and hospitality.",
    "Encourage understanding of skills needed for tourism-related jobs.",
    "Promote respect and appreciation for cultural diversity.",
    "Inspire entrepreneurial thinking in tourism and travel services.",
    "Foster environmental and social responsibility while traveling.",
  ];

  return (
    <section className="bg-white py-24 font-sans">
      <div className="container mx-auto px-6 max-w-6xl space-y-24">
        {/* PROGRAM OBJECTIVES */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-purple-900">
              Program Objectives
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Clear learning outcomes designed to build cultural understanding,
              skills, and career awareness in students.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {objectives.map((item, index) => (
              <div
                key={index}
                className="bg-purple-50 border border-purple-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PROGRAM APPROACH */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-purple-900">
              Program Approach
            </h2>
            <p className="text-gray-600 mt-3 max-w-3xl mx-auto leading-relaxed">
              We have carefully considered the developmental stages and
              understanding levels of students from Class 1 to Class 12 and
              designed this curriculum to match their cognitive, social, and
              emotional growth. Each class builds progressively, ensuring
              concepts of Indian travel, tourism, culture, and career awareness
              are age-appropriate, engaging, and actionable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Primary */}
            <div className="bg-white border border-purple-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white mb-4">
                <Landmark />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3">
                Classes 1 – 5
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Focus on awareness, recognition, and curiosity through visuals,
                stories, and interactive activities.
              </p>
            </div>

            {/* Middle */}
            <div className="bg-white border border-purple-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white mb-4">
                <Map />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3">
                Classes 6 – 8
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Introduce deeper cultural knowledge, project-based learning, and
                basic career concepts in tourism and heritage.
              </p>
            </div>

            {/* Higher */}
            <div className="bg-white border border-purple-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white mb-4">
                <Briefcase />
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3">
                Classes 9 – 12
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Emphasize analytical thinking, career pathways,
                entrepreneurship, and responsible tourism practices.
              </p>
            </div>
          </div>

          {/* Closing Note */}
          <div className="mt-12 text-center max-w-3xl mx-auto">
            <p className="text-gray-600 leading-relaxed">
              This stepwise approach ensures that every learner gains meaningful
              exposure to India’s rich heritage while gradually developing
              skills relevant to travel, tourism, and cultural professions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeritageProgramSections;
