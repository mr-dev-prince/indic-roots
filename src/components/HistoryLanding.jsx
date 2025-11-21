import React from "react";
import Image from "next/image";
import { Scroll, Flag, Anchor } from "lucide-react";
import { timelineEvents } from "@/constants/TimeLine";

const HistoryLanding = () => {
  return (
    <section
      id="history"
      className="bg-amber-50 min-h-screen font-sans text-gray-800 pb-20"
    >
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <Image
          src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1920&auto=format&fit=crop"
          alt="Ancient India"
          height={600}
          width={800}
          className="absolute inset-0 w-full h-full object-cover sepia-[.3]"
        />

        <div className="relative z-20 text-center text-white px-4">
          <div className="flex justify-center mb-4">
            <Scroll size={48} className="text-orange-500" />
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 tracking-wide">
            Walk Through Time
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto text-gray-200">
            5,000 years of resilience, wisdom, and glory.
          </p>
          <div className="mt-8 animate-bounce">
            <Anchor size={32} className="mx-auto text-orange-500 opacity-80" />
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 py-16 text-center max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
          The Chronicles of Bharat
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Indian history is not just a record of kings and wars; it is a
          tapestry woven with threads of philosophy, art, science, and
          spirituality. From the sophisticated drainage systems of Harappa to
          the non-violent freedom struggle, every era has left an indelible mark
          on humanity.
        </p>
      </div>
      <div className="container mx-auto px-4 relative">
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200"></div>

        <div className="space-y-12 md:space-y-24">
          {timelineEvents.map((event, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="hidden md:block md:w-1/2"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-orange-600 border-4 border-amber-50 shadow-lg text-white">
                {event.icon}
              </div>
              <div className="w-full md:w-1/2 px-4 md:px-12">
                <div
                  className={`bg-white p-6 rounded-xl shadow-md border-t-4 border-orange-600 hover:shadow-xl transition-all duration-300 relative group ${
                    index % 2 === 0 ? "md:text-left" : "md:text-right"
                  }`}
                >
                  <div className="md:hidden absolute -top-6 left-6 w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center text-white shadow-lg">
                    {event.icon}
                  </div>
                  <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-sm font-bold rounded-full mb-3 mt-4 md:mt-0">
                    {event.year}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {event.era}
                  </h3>
                  <h4 className="text-lg text-orange-600 font-medium mb-4 italic">
                    {event.title}
                  </h4>
                  <div
                    className={`relative overflow-hidden rounded-lg mb-4 h-48 w-full shadow-inner ${
                      index % 2 !== 0 ? "md:ml-auto" : ""
                    }`}
                  >
                    <Image
                      src={event.image}
                      alt={event.era}
                      height={600}
                      width={600}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-16 relative z-10">
          <div className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 hover:bg-orange-700 transition cursor-pointer">
            <Flag size={20} />
            Journey Continues...
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryLanding;
