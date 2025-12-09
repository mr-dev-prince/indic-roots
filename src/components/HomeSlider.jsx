"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";
import { slides } from "../constants/StatesData";
import Link from "next/link";

const HomeSlider = () => {
  console.log(slides.map((s) => s.state));

  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const autoPlayTime = 6000;

  useEffect(() => {
    let timer;
    if (isAutoPlaying) {
      timer = setInterval(() => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }, autoPlayTime);
    }
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
    setIsAutoPlaying(false);
  };

  return (
    <div className="relative w-full h-[70vh] md:h-screen overflow-hidden group">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out transform ${
            index === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <div className="absolute inset-0 bg-black/40 z-10" />{" "}
          <Image
            src={slide.image}
            alt={slide.state}
            width={600}
            height={800}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center justify-center md:justify-start container mx-auto px-6 md:px-8">
            <div
              className={`text-center md:text-left text-white transition-all duration-1000 delay-300 transform ${
                index === current
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4 text-orange-400 font-bold tracking-widest uppercase text-sm md:text-base">
                <MapPin size={18} />
                <span>Discover {slide.state}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                {slide.tagline}
              </h1>

              <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
                {slide.description}
              </p>

              <Link href={slide.state}>
                <button
                  href={"/rajasthan"}
                  className="inline-flex w-full max-w-max items-center justify-center gap-2 cursor-pointer px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full transition-all duration-300 mx-auto md:mx-0 hover:scale-105 shadow-lg hover:shadow-orange-600/30"
                >
                  Explore {slide.state} <ArrowRight size={20} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-orange-600 transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-10 group-hover:translate-x-0"
      >
        <ChevronLeft size={32} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-orange-600 transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-10 group-hover:translate-x-0"
      >
        <ChevronRight size={32} />
      </button>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrent(index);
              setIsAutoPlaying(false);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current
                ? "bg-orange-600 w-8"
                : "bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
      <div
        className="absolute bottom-0 left-0 h-1 bg-orange-600 transition-all duration-6000 ease-linear z-40"
        style={{
          width: isAutoPlaying ? "100%" : "0%",
          opacity: isAutoPlaying ? 1 : 0,
        }}
        key={current}
      />
    </div>
  );
};

export default HomeSlider;
