"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function GlassmorphismNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkBackground, setIsDarkBackground] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Get the element behind the navbar
      const navElement = document.querySelector("nav");
      if (navElement) {
        const rect = navElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Get the element at the navbar's position
        navElement.style.pointerEvents = "none";
        const elementBehind = document.elementFromPoint(centerX, centerY);
        navElement.style.pointerEvents = "auto";

        if (elementBehind) {
          const bgColor =
            window.getComputedStyle(elementBehind).backgroundColor;
          const brightness = getBrightness(bgColor);

          // If brightness is high (light background), use dark text
          setIsDarkBackground(brightness < 128);
        }
      }
    };

    // Function to calculate brightness from RGB
    const getBrightness = (color: string) => {
      const rgb = color.match(/\d+/g);
      if (rgb && rgb.length >= 3) {
        const r = parseInt(rgb[0]);
        const g = parseInt(rgb[1]);
        const b = parseInt(rgb[2]);
        // Calculate perceived brightness
        return (r * 299 + g * 587 + b * 114) / 1000;
      }
      return 0;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Self Employed", href: "#" },
    { name: "Employed", href: "#" },
    { name: "Business", href: "#" },
    { name: "Financial Advisers", href: "#" },
    { name: "Self Service", href: "#" },
  ];

  const textColor = isDarkBackground ? "text-white" : "text-gray-900";
  const textHoverColor = isDarkBackground
    ? "hover:text-white/80"
    : "hover:text-gray-700";
  const borderColor = isDarkBackground
    ? "border-white/20"
    : "border-gray-900/20";
  const buttonBorderColor = isDarkBackground
    ? "border-white/30 hover:border-white/50"
    : "border-gray-900/30 hover:border-gray-900/50";
  const buttonTextColor = isDarkBackground
    ? "text-white/90 hover:text-white"
    : "text-gray-900/90 hover:text-gray-900";

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div
        className={`bg-white/10 backdrop-blur-xl border rounded-2xl shadow-2xl transition-all duration-300 ${borderColor} ${
          isScrolled ? "bg-white/15 shadow-xl" : ""
        }`}
      >
        <div className="px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-orange-600 font-bold text-xl">
                    GTCO
                  </span>
                </div>
                <div className="hidden sm:block">
                  <div
                    className={`font-semibold text-lg transition-colors ${textColor}`}
                  >
                    GTPension
                  </div>
                  <div
                    className={`text-xs transition-colors ${isDarkBackground ? "text-white/70" : "text-gray-600"}`}
                  >
                    Securing Your Future
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transition-colors duration-200 text-sm font-medium ${textColor} ${textHoverColor}`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Right Side Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                className={`px-5 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium border ${buttonTextColor} ${buttonBorderColor}`}
              >
                Contact Us
              </button>
              <button className="px-5 py-2.5 bg-linear-to-r from-orange-600 to-orange-500 text-white rounded-xl transition-all duration-200 text-sm font-semibold hover:shadow-xl hover:scale-105">
                Self Service
              </button>
              <button className="px-5 py-2.5 bg-white text-orange-600 rounded-xl transition-all duration-200 text-sm font-semibold hover:shadow-xl hover:scale-105">
                AES
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${textColor} ${textHoverColor}`}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden border-t ${borderColor}`}>
            <div className="px-6 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`block transition-colors duration-200 text-sm font-medium py-2 ${textColor} ${textHoverColor}`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 space-y-3">
                <button
                  className={`w-full px-5 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium border ${buttonTextColor} ${buttonBorderColor}`}
                >
                  Contact Us
                </button>
                <button className="w-full px-5 py-2.5 bg-linear-to-r from-orange-600 to-orange-500 text-white rounded-xl transition-all duration-200 text-sm font-semibold">
                  Self Service
                </button>
                <button className="w-full px-5 py-2.5 bg-white text-orange-600 rounded-xl transition-all duration-200 text-sm font-semibold">
                  AES
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
