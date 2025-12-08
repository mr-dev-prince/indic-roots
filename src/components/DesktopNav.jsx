"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function DesktopNav({ navLinks = [], isScrolled = false }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  // Close on outside click or Escape
  useEffect(() => {
    function handleOutside(e) {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") setOpenDropdown(null);
    }

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const toggle = (name) =>
    setOpenDropdown((prev) => (prev === name ? null : name));

  return (
    <nav
      ref={navRef}
      className="hidden md:flex items-center space-x-4 relative"
    >
      {navLinks.map((link) =>
        link.type === "dropdown" ? (
          <div key={link.name} className="relative">
            <button
              aria-expanded={openDropdown === link.name}
              aria-haspopup="menu"
              onClick={() => toggle(link.name)}
              className={`flex font-semibold items-center gap-1 text-sm uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 px-2 py-1 rounded ${
                isScrolled ? "text-gray-700" : "text-gray-200"
              }`}
            >
              {link.name}
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  openDropdown === link.name ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              role="menu"
              aria-hidden={openDropdown !== link.name}
              className={`absolute left-0 top-full mt-3 min-w-[200px] bg-white shadow-xl overflow-hidden rounded-xl transition-all duration-150 border border-gray-100 z-50 ${
                openDropdown === link.name
                  ? "opacity-100 scale-100 pointer-events-auto"
                  : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              {link.children.map((child) => (
                <Link
                  key={child.name}
                  href={child.href}
                  role="menuitem"
                  onClick={() => setOpenDropdown(null)}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition-colors font-semibold"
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
            className={`text-sm font-semibold uppercase tracking-wider transition-colors px-2 py-1 rounded ${
              isScrolled ? "text-gray-700" : "text-gray-200"
            } hover:text-orange-500 focus:outline-none focus:ring-2 focus:ring-emerald-400`}
          >
            {link.name}
          </Link>
        )
      )}
    </nav>
  );
}
