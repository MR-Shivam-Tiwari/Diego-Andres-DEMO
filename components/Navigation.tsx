"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/menu", label: "Menu" },
    { href: "/banquet", label: "Banquet" },
    { href: "/gallery", label: "Gallery" },
    { href: "/catering", label: "Catering" },
    { href: "/contact", label: "Contact" },
    { href: "/hours", label: "Hours" },
  ];

  return (
    <nav
      className={`fixed left-0 right-0 w-[90vw] lg:w-[85vw] mt-2 mx-auto border border-gray-200/70 rounded-3xl top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-gradient-to-b from-white/35 via-white/20 to-white/5 backdrop-blur-2xl border-b border-white/30 shadow-[0_10px_30px_0_rgba(0,0,0,0.04)]"
          : "bg-white/[0.02] backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div
              className={`text-xl font-bold transition-colors duration-300 ${
                isScrolled ? "text-gray-900" : "text-gray-800"
              }`}
            >
              Diego Andres
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-gray-800 hover:text-gray-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA and Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/booking"
              className="hidden sm:inline-block px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white font-medium text-sm rounded-lg transition-colors duration-200"
            >
              Reserve
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 transition-colors duration-200 ${
                isScrolled
                  ? "text-gray-700 hover:text-gray-900"
                  : "text-gray-800 hover:text-gray-900"
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-white/20 bg-white/40 backdrop-blur-2xl rounded-b-xl shadow-lg mt-1">
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded text-sm font-medium transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/booking"
                className="block mt-4 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded text-center text-sm transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                Reserve Table
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
