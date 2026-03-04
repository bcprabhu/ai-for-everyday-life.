"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "1",
    emoji: "📱",
    title: "Open a Web Browser",
    description:
      "On your phone, tablet, or computer, open your internet browser. This is usually the app that looks like a globe, a compass, or a colorful circle.",
    tip: "Look for Safari (iPhone/iPad), Chrome (Android or Windows), or Edge (Windows).",
    color: "from-violet-100 to-purple-100",
    border: "border-violet-300",
    numColor: "bg-violet-600",
  },
  {
    number: "2",
    emoji: "🔗",
    title: "Go to an AI Website",
    description:
      "In the address bar at the top, type one of these addresses and press Enter on your keyboard (or press Go on your phone):",
    addresses: ["chat.openai.com", "gemini.google.com", "copilot.microsoft.com"],
    tip: "Any of these will work. Start with ChatGPT (chat.openai.com) — it's the easiest.",
    color: "from-blue-100 to-sky-100",
    border: "border-blue-300",
    numColor: "bg-blue-600",
  },
  {
    number: "3",
    emoji: "👤",
    title: "Create a Free Account (Optional)",
    description:
      "Some tools ask you to sign in. You can usually use your existing Google or Facebook account to sign in quickly — no new password needed. Or, just try ChatGPT without signing in at all!",
    tip: "ChatGPT now lets you ask questions WITHOUT signing in. Just click 'Stay logged out'.",
    color: "from-emerald-100 to-green-100",
    border: "border-emerald-300",
    numColor: "bg-emerald-600",
  },
  {
    number: "4",
    emoji: "✍️",
    title: "Type Your Question",
    description:
      "You'll see a text box on the screen. Click on it and just type your question in plain English — just like you'd ask a friend. Then press Enter or click the Send button (usually an arrow icon).",
    tip: "Speak naturally. You don't need to use special words. 'How do I make chicken soup?' works perfectly.",
    color: "from-amber-100 to-yellow-100",
    border: "border-amber-300",
    numColor: "bg-amber-600",
  },
  {
    number: "5",
    emoji: "📖",
    title: "Read the Answer",
    description:
      "The AI will type out a response within seconds. Read it at your own pace. If something isn't clear, just ask a follow-up question — like 'Can you explain that more simply?' or 'Give me step-by-step instructions.'",
    tip: "You can also ask: 'Please use bigger text examples' or 'Explain this like I'm a beginner'.",
    color: "from-pink-100 to-rose-100",
    border: "border-pink-300",
    numColor: "bg-pink-600",
  },
  {
    number: "6",
    emoji: "🔄",
    title: "Keep the Conversation Going",
    description:
      "Unlike a search engine, AI remembers what you just asked. You can follow up with more questions in the same conversation. Ask for clarifications, more examples, or different options anytime.",
    tip: "Try: 'Give me 3 more examples' or 'Make it shorter' or 'Now what should I do next?'",
    color: "from-teal-100 to-cyan-100",
    border: "border-teal-300",
    numColor: "bg-teal-600",
  },
];

const practiceQuestions = [
  "What is a good morning routine for seniors to stay healthy?",
  "Write a thank you note to my neighbor who helped me last week.",
  "Explain what Alzheimer's disease is in simple words.",
  "What are three easy recipes I can make with chicken?",
  "How do I send a photo to my grandchild using my phone?",
  "What are common signs of scams targeting older adults?",
  "Tell me a fun fact about the year 1965.",
  "What stretches are safe for someone with arthritis?",
];

export default function GettingStartedSection() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Question copied! You can now paste it into ChatGPT.");
  };

  return (
    <section id="get-started" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🚀 Getting Started
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-5">
            Your First 6 Steps with AI
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Follow these simple steps and you&apos;ll be using AI within the next 5 minutes. No tech experience needed at all.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-6 mb-20">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-3xl bg-gradient-to-r ${step.color} border ${step.border} p-6 md:p-8 flex gap-5`}
            >
              {/* Number badge */}
              <div className={`${step.numColor} text-white w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-extrabold flex-shrink-0 shadow-md`}>
                {step.number}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{step.emoji}</span>
                  <h3 className="text-xl font-extrabold text-gray-800">{step.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed mb-3">{step.description}</p>

                {/* Addresses if any */}
                {step.addresses && (
                  <div className="flex flex-wrap gap-3 mb-3">
                    {step.addresses.map((addr) => (
                      <code key={addr} className="bg-white border border-blue-200 text-blue-800 px-3 py-1 rounded-lg text-sm font-mono font-bold">
                        {addr}
                      </code>
                    ))}
                  </div>
                )}

                {/* Tip box */}
                <div className="bg-white/70 border border-white rounded-xl px-4 py-3 flex items-start gap-2">
                  <span className="text-yellow-500 text-lg flex-shrink-0">💡</span>
                  <p className="text-gray-600 text-sm"><strong>Helpful tip:</strong> {step.tip}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Practice questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-3xl font-extrabold mb-3">Practice Questions to Try Right Now</h3>
            <p className="text-purple-200 text-lg">
              Click any question below to <strong>copy it</strong>, then paste it into your AI chat box!
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {practiceQuestions.map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                onClick={() => copyToClipboard(q)}
                className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl p-4 flex items-start gap-3 hover:bg-white/25 transition-colors cursor-pointer group"
              >
                <span className="text-purple-200 text-lg mt-0.5 group-hover:scale-125 transition-transform">📋</span>
                <p className="text-sm text-white leading-snug">&quot;{q}&quot;</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-purple-200 text-sm">
              ✨ There are no wrong questions. AI is patient and happy to help you, no matter how simple the question seems.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
