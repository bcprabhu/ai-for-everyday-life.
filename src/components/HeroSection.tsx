"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Brain, Heart } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 px-4">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-200/40 to-blue-200/40 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-pink-200/40 to-orange-200/40 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-indigo-200/30 to-purple-200/30 blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Floating icons */}
      <motion.div
        className="absolute top-24 left-[8%] hidden md:block"
        animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-2xl">
          🤖
        </div>
      </motion.div>
      <motion.div
        className="absolute top-32 right-[10%] hidden md:block"
        animate={{ y: [0, -16, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-2xl">
          💬
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-[12%] hidden md:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-2xl">
          🎨
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-40 right-[8%] hidden md:block"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-2xl">
          ✍️
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-purple-200 rounded-full px-5 py-2 text-sm font-medium text-purple-700 mb-6 shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          No tech experience needed
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
        >
          <span className="gradient-text">AI Is Your</span>
          <br />
          <span className="text-gray-800">New Best Helper</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          Artificial Intelligence can help you write letters, find recipes, get health tips, plan trips, and so much more — just by <strong>asking in plain English</strong>.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg text-gray-500 mb-10"
        >
          No computers degree needed. No confusing jargon. Just simple, everyday help.
        </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://chat.openai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold px-8 py-4 rounded-2xl text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Sparkles className="w-5 h-5" />
              Try AI Free Now
            </a>
            <a
              href="#what-is-ai"
              className="inline-flex items-center gap-2 bg-white text-gray-700 font-semibold px-8 py-4 rounded-2xl text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-200"
            >
              <Brain className="w-5 h-5 text-purple-500" />
              How it Works
            </a>
            <a
              href="#tools"
              className="hidden md:inline-flex items-center gap-2 bg-white text-gray-700 font-semibold px-8 py-4 rounded-2xl text-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-200"
            >
              <Heart className="w-5 h-5 text-pink-500" />
              See AI Tools
            </a>
          </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500"
        >
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span> 100% Free to Try
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span> No Sign-up Required
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span> Works on Phone or Tablet
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span> Plain English Explanations
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <a href="#what-is-ai" className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors">
          <span className="text-xs font-medium">Scroll Down</span>
          <ArrowDown className="w-5 h-5" />
        </a>
      </motion.div>
    </section>
  );
}
