import React from "react";
import { facts } from "../constants/HeritageFacts";

const HeritageFacts = () => {
  return (
    <section id="culture" className="py-20 bg-stone-50 text-gray-800">
      <div className="px-6 md:px-16 ">
        <div className="text-center  mb-16">
          <h2 className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-3">
            Did You Know?
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
            Echoes of Ancient Wisdom
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            India`s contribution to the world goes beyond spices and silk. From
            mathematics to medicine, discover the facts that shaped history.
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facts.map((fact) => (
            <div
              key={fact.id}
              className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-b-4 border-transparent hover:border-orange-600 flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <div className="mb-6 p-4 rounded-full bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 z-10">
                {fact.icon}
              </div>
              <h4 className="text-xl font-serif font-bold mb-3 text-gray-900 group-hover:text-orange-600 transition-colors">
                {fact.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeritageFacts;
