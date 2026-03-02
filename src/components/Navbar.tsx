"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "What is AI?", href: "#what-is-ai" },
  { label: "AI Tools", href: "#tools" },
  { label: "Daily Uses", href: "#use-cases" },
  { label: "Get Started", href: "#get-started" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-lg shadow-md">
            🤖
          </div>
          <div className="hidden sm:block">
            <p className={`font-extrabold text-sm leading-tight transition-colors ${scrolled ? "text-gray-900" : "text-gray-800"}`}>
              AI Made Simple
            </p>
            <p className="text-gray-400 text-xs">For Everyone</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all hover:bg-purple-50 hover:text-purple-700 ${
                scrolled ? "text-gray-700" : "text-gray-700"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + mobile menu button */}
        <div className="flex items-center gap-3">
          <a
            href="https://chat.openai.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold px-4 py-2 rounded-xl text-sm hover:shadow-lg hover:scale-105 transition-all"
          >
            💬 Try AI Free
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5 text-gray-700" /> : <Menu className="w-5 h-5 text-gray-700" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-purple-50 hover:text-purple-700 transition-colors text-base"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://chat.openai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-2 text-center bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold px-4 py-3 rounded-xl text-base hover:shadow-md transition-all"
                onClick={() => setMenuOpen(false)}
              >
                💬 Try AI Free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
