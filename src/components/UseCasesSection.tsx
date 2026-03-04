"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";

const categories = [
  {
    id: "health",
    label: "Health & Fitness",
    emoji: "💊",
    color: "bg-red-100 border-red-200 text-red-700",
    activeColor: "bg-red-600 text-white",
  },
  {
    id: "cooking",
    label: "Cooking & Recipes",
    emoji: "🍲",
    color: "bg-orange-100 border-orange-200 text-orange-700",
    activeColor: "bg-orange-500 text-white",
  },
  {
    id: "family",
    label: "Family & Letters",
    emoji: "💌",
    color: "bg-pink-100 border-pink-200 text-pink-700",
    activeColor: "bg-pink-600 text-white",
  },
  {
    id: "travel",
    label: "Travel & Directions",
    emoji: "✈️",
    color: "bg-blue-100 border-blue-200 text-blue-700",
    activeColor: "bg-blue-600 text-white",
  },
  {
    id: "finance",
    label: "Money & Bills",
    emoji: "💰",
    color: "bg-green-100 border-green-200 text-green-700",
    activeColor: "bg-green-600 text-white",
  },
  {
    id: "entertainment",
    label: "Fun & Entertainment",
    emoji: "🎭",
    color: "bg-purple-100 border-purple-200 text-purple-700",
    activeColor: "bg-purple-600 text-white",
  },
];

const useCases: Record<string, {
  title: string;
  intro: string;
  tasks: { emoji: string; task: string; prompt: string; result: string }[];
}> = {
  health: {
    title: "AI for Your Health",
    intro: "AI can help you understand medical information, prepare for doctor appointments, and keep track of health tips — all in plain, easy language.",
    tasks: [
      {
        emoji: "💊",
        task: "Understand your medications",
        prompt: "What is Metformin used for and what are common side effects?",
        result: "AI explains it clearly in plain English — no medical dictionary needed.",
      },
      {
        emoji: "📋",
        task: "Prepare for a doctor visit",
        prompt: "I have a doctor's appointment tomorrow. My main concern is knee pain. What questions should I ask?",
        result: "You get a ready-made list of smart questions to bring to your appointment.",
      },
      {
        emoji: "🥗",
        task: "Get diet advice for your condition",
        prompt: "I have Type 2 diabetes. What foods should I eat and avoid?",
        result: "A simple, practical food guide tailored to your condition.",
      },
      {
        emoji: "😴",
        task: "Get sleep improvement tips",
        prompt: "I'm a 70-year-old who has trouble sleeping. What are natural ways to sleep better?",
        result: "Gentle, practical tips with no medications required.",
      },
    ],
  },
  cooking: {
    title: "AI in the Kitchen",
    intro: "AI is like having a personal chef on call. Tell it what's in your fridge, your dietary needs, or a dish you remember from childhood — and it creates recipes just for you.",
    tasks: [
      {
        emoji: "🥕",
        task: "Use what's in your fridge",
        prompt: "I have carrots, potatoes, onions, and chicken broth. What can I cook for dinner?",
        result: "Several simple, delicious recipes with step-by-step instructions.",
      },
      {
        emoji: "👴",
        task: "Recreate a childhood dish",
        prompt: "My mother used to make a soup with tomatoes, rice, and herbs. How can I recreate it?",
        result: "A recipe that closely matches your memory, with substitution options.",
      },
      {
        emoji: "💉",
        task: "Cook for health conditions",
        prompt: "Give me a low-sodium dinner recipe for someone with high blood pressure.",
        result: "Heart-healthy, tasty options that fit your dietary needs.",
      },
      {
        emoji: "🔢",
        task: "Scale a recipe",
        prompt: "This recipe serves 8 people. How do I adjust it for just 2 people?",
        result: "All ingredient amounts are recalculated for 2 servings.",
      },
    ],
  },
  family: {
    title: "Staying Connected with Family",
    intro: "AI can help you write heartfelt messages, understand confusing letters, and stay in touch with loved ones — even if writing doesn't come easily to you.",
    tasks: [
      {
        emoji: "🎂",
        task: "Write a birthday message",
        prompt: "Write a warm birthday message for my granddaughter who is turning 16. She loves horses.",
        result: "A personal, touching message tailored exactly to her.",
      },
      {
        emoji: "📩",
        task: "Reply to a confusing email",
        prompt: "I received this email from my insurance company [paste email]. Can you help me understand it and write a reply asking for clarification?",
        result: "A clear explanation of what they're saying plus a polite reply.",
      },
      {
        emoji: "📜",
        task: "Write a family history",
        prompt: "Help me write a short family history story. My grandfather came from Italy in 1920 and settled in New York...",
        result: "A beautifully written story to share with your family.",
      },
      {
        emoji: "🎁",
        task: "Find gift ideas",
        prompt: "What are good gift ideas for a 12-year-old boy who loves video games and science? Budget is around $50.",
        result: "A thoughtful list of gifts with prices and where to buy them.",
      },
    ],
  },
  travel: {
    title: "Travel Made Easy",
    intro: "Planning a trip can be overwhelming. Let AI be your personal travel agent — researching destinations, building itineraries, and solving travel problems.",
    tasks: [
      {
        emoji: "🗓️",
        task: "Plan a trip itinerary",
        prompt: "I want to visit Washington D.C. for 3 days. I'm 68 and prefer easy walking. What should I see?",
        result: "A day-by-day plan with senior-friendly activities and rest spots.",
      },
      {
        emoji: "💺",
        task: "Get travel tips for seniors",
        prompt: "What are the best tips for flying comfortably if you have back pain and are over 65?",
        result: "Practical, compassionate advice from seating to packing.",
      },
      {
        emoji: "🌍",
        task: "Translate signs and menus",
        prompt: "Translate this French restaurant menu into English: [paste text]",
        result: "Instant, accurate translation with helpful explanations.",
      },
      {
        emoji: "🏨",
        task: "Find senior discounts",
        prompt: "What discounts and benefits are available for seniors over 65 traveling in Europe?",
        result: "A list of rail passes, museum discounts, and budget tips.",
      },
    ],
  },
  finance: {
    title: "Understanding Money & Bills",
    intro: "Financial letters and bills can be confusing and stressful. AI can translate complicated language into plain English and help you make informed decisions.",
    tasks: [
      {
        emoji: "📄",
        task: "Understand a Medicare letter",
        prompt: "I received a letter from Medicare. It says [paste the confusing text]. What does this mean in simple words?",
        result: "A clear explanation of exactly what the letter says and what to do.",
      },
      {
        emoji: "🏦",
        task: "Understand bank statements",
        prompt: "My bank statement shows a charge I don't recognize: 'CHECKCARD POS AMAZON MKTP'. What is this?",
        result: "A clear explanation of common bank charges.",
      },
      {
        emoji: "📊",
        task: "Budget help",
        prompt: "My monthly income is $2,400 from Social Security. I pay $900 rent and $200 for utilities. Help me plan a simple monthly budget.",
        result: "A simple, clear budget plan with spending categories.",
      },
      {
        emoji: "⚠️",
        task: "Spot a scam",
        prompt: "I received a call saying I owe back taxes and must pay with gift cards. Is this a scam?",
        result: "Clear warning signs explained and steps to stay safe.",
      },
    ],
  },
  entertainment: {
    title: "Fun & Entertainment with AI",
    intro: "AI isn't just for serious tasks! It can be a wonderful companion for fun, creativity, and learning new things that bring you joy.",
    tasks: [
      {
        emoji: "📚",
        task: "Get book recommendations",
        prompt: "I loved 'The Notebook' by Nicholas Sparks. What other books might I enjoy?",
        result: "Personalized recommendations with summaries of each book.",
      },
      {
        emoji: "🎶",
        task: "Learn about music or artists",
        prompt: "Tell me about Frank Sinatra's life and his most famous songs.",
        result: "An engaging story about his life, career, and best music.",
      },
      {
        emoji: "🎮",
        task: "Play word games or trivia",
        prompt: "Let's play a trivia game about 1960s movies. Ask me 5 questions.",
        result: "A fun, interactive game you can play at any time.",
      },
      {
        emoji: "✍️",
        task: "Write a poem or song",
        prompt: "Write a short poem about the joy of gardening for my friend who loves her garden.",
        result: "A lovely, personal poem you can give as a heartfelt gift.",
      },
    ],
  },
};

export default function UseCasesSection() {
  const [active, setActive] = useState("health");
  const contentRef = useRef<HTMLDivElement>(null);
  const current = useCases[active];

  const handleCategoryClick = (id: string) => {
    setActive(id);
    // Smooth scroll to the content area so users see it change
    if (contentRef.current) {
      setTimeout(() => {
        contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  return (
    <section id="use-cases" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🌟 Real-Life Uses
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-5">
            How AI Helps in Everyday Life
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Click any topic below to see exactly how AI can help you with it — including real example questions you can copy and use today.
          </p>
        </motion.div>

        {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm border transition-all ${
                  active === cat.id ? cat.activeColor + " shadow-md scale-105 border-transparent" : cat.color + " hover:scale-105"
                }`}
              >
                <span>{cat.emoji}</span> {cat.label}
              </button>
            ))}
          </div>

          {/* Content area */}
          <div ref={contentRef} className="scroll-mt-24">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-50 rounded-3xl p-6 md:p-10"
            >
          <h3 className="text-3xl font-extrabold text-gray-800 mb-2">{current.title}</h3>
          <p className="text-gray-500 text-lg mb-8">{current.intro}</p>

          <div className="grid sm:grid-cols-2 gap-5">
            {current.tasks.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{item.emoji}</span>
                  <h4 className="text-lg font-bold text-gray-800">{item.task}</h4>
                </div>

                {/* Example prompt */}
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-3">
                  <p className="text-xs font-bold text-purple-500 uppercase tracking-wide mb-1">You type:</p>
                  <p className="text-gray-700 text-sm italic">&quot;{item.prompt}&quot;</p>
                </div>

                {/* Result */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-xs font-bold text-green-600 uppercase tracking-wide mb-1">AI responds with:</p>
                  <p className="text-gray-700 text-sm">{item.result}</p>
                </div>
              </motion.div>
            ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom motivational note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <p className="text-gray-500 text-lg">
            🎯 <strong>Remember:</strong> There are no wrong questions. Just type what you need in your own words and AI will do its best to help.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
