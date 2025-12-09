"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import Link from "next/link";
import icon from "../assets/india-icon.svg";
import Image from "next/image";
import { SignedIn, SignedOut, SignUpButton, UserButton } from "@clerk/nextjs";
import { navLinks } from "@/constants/Navbar";
import DesktopNav from "./DesktopNav";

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

  return (
    <header
      className={`fixed w-full z-9999 transition-all duration-300 ${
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
        <DesktopNav isScrolled={isScrolled} navLinks={navLinks} />
        <div className="hidden md:flex items-center space-x-4">
          <SignedIn>
            <div className="flex justify-center items-center border-2 border-orange-600 rounded-full p-1">
              <UserButton />
            </div>
          </SignedIn>
          <SignedOut className="fixed">
            <SignUpButton />
          </SignedOut>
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
        <div className="w-full px-4">
          <details className="w-full">
            <summary className="cursor-pointer text-gray-800 font-semibold text-lg hover:text-orange-600 tracking-wide">
              Explore
            </summary>
            <div className="flex flex-col mt-3 pl-4">
              <Link
                href="/history"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700 py-1 hover:text-orange-600"
              >
                History
              </Link>
              <Link
                href="/culture"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700 py-1 hover:text-orange-600"
              >
                Culture
              </Link>
              <Link
                href="/monuments"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700 py-1 hover:text-orange-600"
              >
                Monuments
              </Link>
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
