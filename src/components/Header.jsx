"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Search, Globe } from "lucide-react";
import Link from "next/link";
import icon from "@/assets/india-icon.svg";
import Image from "next/image";
import { navLinks } from "@/constants/Navbar";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "History", href: "/history" },
    { name: "Culture", href: "/culture" },
    { name: "Monuments", href: "/monuments" },
    { name: "VR", href: "/vr" },
    { name: "Games", href: "/games" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-md py-3 text-gray-800"
          : "bg-transparent py-5 text-white"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link
          href={"/"}
          className="flex items-center gap-2 font-serif cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold">
            <Image height={100} width={100} src={icon} alt="indic_roots" />
          </div>
          <span
            className={`text-2xl font-bold tracking-wide ${
              isScrolled ? "text-gray-900" : "text-white"
            }`}
          >
            Indic Roots
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-8 relative">
          {navLinks.map((link) =>
            link.type === "dropdown" ? (
              <div
                key={link.name}
                className="relative"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <button
                  className={`text-sm font-medium uppercase tracking-wider hover:text-orange-500 transition-colors flex items-center gap-1 ${
                    isScrolled ? "text-gray-600" : "text-gray-200"
                  }`}
                >
                  {link.name}
                </button>

                <div
                  className={`absolute left-0 mt-3 bg-white shadow-lg rounded-lg py-3 px-4 transition-all duration-200 ${
                    isDropdownOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  {link.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      className="block text-gray-700 py-1 text-sm hover:text-orange-600 whitespace-nowrap"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-wider hover:text-orange-500 transition-colors ${
                  isScrolled ? "text-gray-600" : "text-gray-200"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <button
            className={`p-2 rounded-full hover:bg-orange-100 hover:text-orange-600 transition ${
              isScrolled ? "text-gray-600" : "text-white hover:text-orange-600"
            }`}
          >
            <Search size={20} />
          </button>
          <button
            className={`flex items-center gap-1 px-4 py-2 rounded-full font-semibold text-sm transition-transform hover:scale-105 ${
              isScrolled
                ? "bg-orange-600 text-white"
                : "bg-white text-orange-600"
            }`}
          >
            <Globe size={16} />
            <span>EN</span>
          </button>
        </div>
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 focus:outline-none ${
              isScrolled ? "text-gray-800" : "text-white"
            }`}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg flex flex-col items-center py-6 space-y-6 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
        <div className="w-full px-8">
          <details className="w-full">
            <summary className="cursor-pointer text-gray-800 font-semibold text-lg hover:text-orange-600 tracking-wide">
              Explore
            </summary>
            <div className="flex flex-col mt-3 pl-4">
              <a
                href="/history"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700 py-1 hover:text-orange-600"
              >
                History
              </a>
              <a
                href="/culture"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700 py-1 hover:text-orange-600"
              >
                Culture
              </a>
              <a
                href="/monuments"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700 py-1 hover:text-orange-600"
              >
                Monuments
              </a>
            </div>
          </details>
        </div>
        {navLinks
          .filter((l) => l.type !== "dropdown")
          .map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-800 font-semibold text-lg hover:text-orange-600 tracking-wide"
            >
              {link.name}
            </a>
          ))}
        <div className="w-16 h-1 bg-orange-200 rounded-full"></div>
        <button className="text-orange-600 font-medium flex items-center gap-2">
          <Globe size={18} /> Switch Language
        </button>
      </div>
    </header>
  );
};

export default Header;
