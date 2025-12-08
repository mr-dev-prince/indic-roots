import React from "react";
import {
  Briefcase,
  Globe,
  Plane,
  Landmark,
  Hotel,
  Camera,
  Calendar,
  Mountain,
  Code,
  Utensils,
  Lightbulb,
  GraduationCap,
  ArrowRight,
  BookOpen,
  Award,
  CheckCircle,
} from "lucide-react";
import Image from "next/image";

const CareersSection = () => {
  return (
    <>
      <CareersHero />
      <section className="bg-white text-slate-900 py-24 font-sans">
        <div className="max-w-7xl mx-auto px-6">
          {/* ================= Hero ================= */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 leading-tight">
              Career Opportunities in Travel and Tourism
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Travel and tourism is one of India’s fastest-growing industries,
              creating opportunities across government, private, and
              entrepreneurial sectors. Careers extend far beyond travel guidance
              – spanning hospitality, aviation, heritage, technology,
              sustainability, and global experiences.
            </p>
          </div>

          {/* ================= Why Choose ================= */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {[
              "Work with diverse people and places",
              "Strong global growth and job availability",
              "Develop communication, management, and leadership skills",
              "Preserve and promote Indian culture and heritage",
              "Freelance and entrepreneurship opportunities",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-emerald-50 p-6 rounded-2xl"
              >
                <CheckCircle className="text-emerald-600 mt-1" size={22} />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>

          {/* ================= Major Career Paths ================= */}
          <div className="mb-24">
            <h2 className="text-3xl font-serif font-bold text-emerald-900 text-center mb-16">
              Major Career Paths
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  icon: Briefcase,
                  title: "Tourism Management and Operations",
                  roles: "Travel Consultant, Tour Manager, Destination Manager",
                  skills:
                    "Itinerary planning, customer service, operations, ticketing",
                  industries:
                    "Tour agencies, government tourism boards, travel tech startups",
                },
                {
                  icon: Hotel,
                  title: "Hospitality and Accommodation",
                  roles:
                    "Hotel Manager, Front Office Executive, Guest Relations Officer",
                  skills:
                    "Administration, hospitality etiquette, service management",
                  industries: "Hotels, resorts, homestays, cruise lines",
                },
                {
                  icon: Plane,
                  title: "Aviation and Transport Services",
                  roles:
                    "Cabin Crew, Ground Staff, Air Ticketing Executive, Transport Planner",
                  skills:
                    "Coordination, safety awareness, customer care, logistics",
                },
                {
                  icon: Landmark,
                  title: "Cultural and Heritage Preservation",
                  roles: "Archaeologist, Museum Curator, Heritage Site Manager",
                  skills:
                    "Historical knowledge, research, conservation techniques",
                  industries:
                    "Archaeological Survey of India, museums, conservation NGOs",
                },
                {
                  icon: Camera,
                  title: "Travel Journalism and Media",
                  roles:
                    "Travel Writer, Photographer, Travel Vlogger, Content Creator",
                  skills:
                    "Writing, photography, video storytelling, social media",
                  industries:
                    "Media houses, tourism magazines, digital platforms",
                },
                {
                  icon: Calendar,
                  title: "Event and Festival Management",
                  roles:
                    "Event Coordinator, Cultural Festival Planner, MICE Manager",
                  skills: "Planning, creativity, audience coordination",
                  industries: "Corporate events, cultural fairs, exhibitions",
                },
                {
                  icon: Mountain,
                  title: "Adventure and Eco-Tourism",
                  roles:
                    "Adventure Instructor, Wildlife Guide, Eco-Tourism Officer",
                  skills: "Outdoor survival, safety, environmental knowledge",
                  industries:
                    "National parks, adventure tourism companies, NGOs",
                },
                {
                  icon: Code,
                  title: "Travel Technology and Innovation",
                  roles:
                    "Travel App Developer, Data Analyst, Digital Travel Marketer",
                  skills:
                    "Software development, UX design, analytics, marketing",
                  industries: "Online travel agencies, mobility startups",
                },
                {
                  icon: Utensils,
                  title: "Food and Culinary Tourism",
                  roles: "Chef, Culinary Tourism Guide, Food Blogger",
                  skills: "Cooking, cultural food research, storytelling",
                  industries: "Hotels, food tourism companies, media channels",
                },
                {
                  icon: Lightbulb,
                  title: "Entrepreneurship in Tourism",
                  roles:
                    "Travel agency, homestay business, local tour companies, handicrafts marketplaces",
                  skills: "Business management, creativity, networking",
                },
              ].map((career, index) => {
                const Icon = career.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-lg transition"
                  >
                    <div className="mb-4">
                      <Icon className="text-emerald-600 w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-900 mb-3">
                      {career.title}
                    </h3>
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Roles:</strong> {career.roles}
                    </p>
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Skills:</strong> {career.skills}
                    </p>
                    {career.industries && (
                      <p className="text-sm text-gray-700">
                        <strong>Industries:</strong> {career.industries}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ================= Education Pathway ================= */}
          <div className="mb-24">
            <h2 className="text-3xl font-serif font-bold text-emerald-900 text-center mb-16">
              Educational Pathways
            </h2>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  icon: BookOpen,
                  title: "After Class 10",
                  items: [
                    "ITI certificates in hospitality or air ticketing",
                    "Vocational courses in travel assistance and tourism services",
                  ],
                },
                {
                  icon: GraduationCap,
                  title: "After Class 12",
                  items: [
                    "Bachelor’s in Hotel Management, Travel & Tourism, Aviation",
                    "Diplomas in ticketing, travel operations, event management",
                    "Language specialization courses",
                  ],
                },
                {
                  icon: Award,
                  title: "Advanced Studies",
                  items: [
                    "MBA in Tourism and Hospitality",
                    "Post-graduate diplomas in heritage and museum studies",
                    "International certifications in aviation and cruises",
                  ],
                },
              ].map((edu, index) => {
                const Icon = edu.icon;
                return (
                  <div key={index} className="bg-emerald-50 rounded-2xl p-7">
                    <Icon className="text-emerald-700 w-7 h-7 mb-4" />
                    <h3 className="text-lg font-bold text-emerald-900 mb-4">
                      {edu.title}
                    </h3>
                    <ul className="space-y-3 text-sm text-gray-700">
                      {edu.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Globe className="w-4 h-4 mt-1 text-emerald-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ================= Skills ================= */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-emerald-900 text-center mb-12">
              Important Skills for Students
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Communication and languages (including regional languages)",
                "Geography and cultural awareness",
                "Problem-solving and crisis management",
                "Computer literacy and digital booking systems",
                "Teamwork and leadership",
              ].map((skill, i) => (
                <div
                  key={i}
                  className="bg-white border border-emerald-100 rounded-xl p-5 text-center shadow-sm"
                >
                  <p className="text-sm text-gray-700 font-medium">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CareersSection;

const CareersHero = () => {
  return (
    <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden pt-20 font-sans">
      {/* Glowing background blobs */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-600/10 blur-[120px] rounded-l-full pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-teal-600/10 blur-[100px] rounded-tr-full pointer-events-none"></div>

      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left animate-in slide-in-from-left duration-700">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-900/70 border border-emerald-700 text-emerald-300 text-sm font-semibold uppercase tracking-wider shadow-lg shadow-emerald-900/40">
              <Briefcase size={16} />
              <span>Career Pathways</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">
              Build Your Future in <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-200 via-teal-300 to-emerald-200">
                Travel & Tourism
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-emerald-200/70 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Discover career opportunities across hospitality, aviation,
              heritage conservation, adventure tourism, digital travel, and
              entrepreneurship.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="px-8 py-4 bg-linear-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg shadow-emerald-900/50 flex items-center gap-3 hover:-translate-y-1 border border-emerald-500/50">
                Explore Careers
                <ArrowRight size={20} />
              </button>

              <button className="px-8 py-4 bg-transparent border border-emerald-700 hover:border-emerald-500 text-emerald-300 hover:text-white text-lg font-medium rounded-full transition-all duration-300 flex items-center gap-2">
                Download Guide
              </button>
            </div>

            {/* Stats */}
            <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-emerald-300/60">
              <div className="text-center lg:text-left">
                <h4 className="text-2xl font-bold text-white">120+</h4>
                <p className="text-xs uppercase tracking-wide">
                  Career Options
                </p>
              </div>
              <div className="w-px h-8 bg-emerald-800"></div>
              <div className="text-center lg:text-left">
                <h4 className="text-2xl font-bold text-white">Fast</h4>
                <p className="text-xs uppercase tracking-wide">
                  Growing Industry
                </p>
              </div>
              <div className="w-px h-8 bg-emerald-800"></div>
              <div className="text-center lg:text-left">
                <h4 className="text-2xl font-bold text-white">Global</h4>
                <p className="text-xs uppercase tracking-wide">
                  Opportunities
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end perspective-1000 animate-in slide-in-from-right duration-700 delay-200">
            <div className="relative w-full max-w-md group">
              <div className="absolute top-4 right-4 w-full h-full bg-emerald-800/40 rounded-3xl border border-emerald-700 transform rotate-6 z-0 transition-transform group-hover:rotate-3"></div>
              <div className="absolute top-2 right-2 w-full h-full bg-emerald-800/60 rounded-3xl border border-emerald-700 transform rotate-3 z-10 transition-transform group-hover:rotate-1"></div>

              <div className="relative z-20 bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-emerald-600/50">
                <Image
                  height={600}
                  width={600}
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&auto=format&fit=crop"
                  alt="Travel Careers"
                  className="w-full h-[450px] object-cover opacity-90 hover:opacity-100 transition-all duration-500"
                />

                <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-slate-950 via-slate-950/80 to-transparent p-8">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
                      <Globe size={20} />
                    </div>
                    <span className="text-emerald-200 text-sm font-bold tracking-widest uppercase">
                      Career Spotlight
                    </span>
                  </div>

                  <h3 className="text-white font-serif text-3xl leading-tight">
                    Explore Global Opportunities
                  </h3>
                  <p className="text-emerald-200/60 text-sm mt-2">
                    Travel • Heritage • Hospitality
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>    
    </section>
  );
};
