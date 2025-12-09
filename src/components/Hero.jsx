"use client";

import { ChevronDown } from "lucide-react";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const rotatingWords = ["History", "Culture", "Monuments"];

const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = rotatingWords[wordIndex];
    const speed = isDeleting ? 50 : 80;

    const timeout = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting ? prev.slice(0, -1) : currentWord.slice(0, prev.length + 1)
      );

      if (!isDeleting && displayText === currentWord) {
        setTimeout(() => setIsDeleting(true), 900);
      }

      if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % rotatingWords.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex]);

  const paragraph =
    "India is not held together by borders, but by stories - spoken in many languages, carved in stone, sung in festivals, and carried forward by memory.";

  return (
    <div className="h-screen flex flex-col justify-center items-center gap-6 bg-linear-180 from-blue-400 relative via-sky-200 to-amber-100 px-4 sm:px-6 w-full">
      <div className="h-full w-full absolute blur-sm">
        <Image
          height={600}
          width={600}
          src={"https://images.unsplash.com/photo-1728917330539-c092c4953f39"}
          alt="bg-image"
          className=" h-full w-full inset-0"
        />
      </div>
      <div className="px-5 py-2 rounded-full bg-gray-500/50 border border-gray-600/50 text-center z-999">
        <p className="font-semibold text-white text-sm sm:text-base">
          Representing India through its{" "}
          <span className="text-orange-700">{displayText}</span>
        </p>
      </div>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="z-999"
      >
        <p
          className="font-black text-center leading-tight
          text-4xl sm:text-6xl lg:text-8xl z-999 text-white"
        >
          Unity written <br /> in diversity.
        </p>
      </motion.div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.02, delayChildren: 1 },
          },
        }}
        className="max-w-full sm:max-w-[80%] lg:max-w-[50%] z-999"
      >
        <p className="text-center text-base sm:text-lg lg:text-xl text-white font-semibold">
          {paragraph.split("").map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 },
              }}
            >
              {char}
            </motion.span>
          ))}
        </p>
      </motion.div>
      <motion.div
        className="mt-4 sm:mt-6"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.4 }}
      >
        <ChevronDown size={28} className="sm:size-8" color="white" />
      </motion.div>
    </div>
  );
};

export default Hero;
