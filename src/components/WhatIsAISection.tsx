"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const analogies = [
  {
    emoji: "🧠",
    title: "Think of it Like a Very Smart Friend",
    description:
      "Imagine having a friend who has read every book, article, and website in the world. You can ask them anything — a recipe, how to write a letter, what a medicine does — and they'll answer in plain, simple language.",
    color: "from-purple-50 to-violet-100",
    border: "border-purple-200",
    accent: "text-purple-600",
  },
  {
    emoji: "📞",
    title: "It's Like a Telephone Operator — But Smarter",
    description:
      "Remember calling an operator for help? AI is like that, but you can type or speak to it anytime, day or night. It never gets tired, never gets grumpy, and always tries its best to help you.",
    color: "from-blue-50 to-sky-100",
    border: "border-blue-200",
    accent: "text-blue-600",
  },
  {
    emoji: "📖",
    title: "Like Having an Encyclopedia That Talks Back",
    description:
      "Remember those thick encyclopedias? AI has all that knowledge AND can have a conversation with you. Ask it something, it answers. Ask a follow-up question, it remembers what you said.",
    color: "from-emerald-50 to-green-100",
    border: "border-emerald-200",
    accent: "text-emerald-600",
  },
];

const capabilities = [
  { emoji: "✍️", text: "Write letters, emails, or cards for you" },
  { emoji: "🍲", text: "Suggest recipes based on what's in your fridge" },
  { emoji: "💊", text: "Explain your medications in simple words" },
  { emoji: "🗺️", text: "Help plan a trip, step by step" },
  { emoji: "📰", text: "Summarize long news articles" },
  { emoji: "🧾", text: "Help understand bills or government letters" },
  { emoji: "🌐", text: "Translate text to any language" },
  { emoji: "📸", text: "Describe photos or generate new images" },
];

function FadeInCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function WhatIsAISection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="what-is-ai" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🤖 What Is AI, Really?
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-5">
            No Fancy Words. Just Simple Truth.
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            AI stands for <strong>Artificial Intelligence</strong> — but don&apos;t let the name scare you. It&apos;s just a computer program that learned to understand and respond to human language. That&apos;s it.
          </p>
        </motion.div>

        {/* Big visual analogy */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {analogies.map((item, i) => (
            <FadeInCard key={i} delay={i * 0.15}>
              <div className={`rounded-3xl bg-gradient-to-br ${item.color} border ${item.border} p-7 h-full card-hover`}>
                <div className="text-5xl mb-4">{item.emoji}</div>
                <h3 className={`text-xl font-bold mb-3 ${item.accent}`}>{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </FadeInCard>
          ))}
        </div>

        {/* "Generative" explained */}
        <FadeInCard>
          <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white mb-16 text-center">
            <div className="text-5xl mb-4">✨</div>
            <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
              What Does <em>&quot;Generative&quot;</em> Mean?
            </h3>
            <p className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto leading-relaxed">
              &quot;Generative&quot; simply means it can <strong className="text-white">create new things</strong> — like a new story, a new image, a new email, or a new recipe — based on what you ask. It doesn&apos;t just look up information; it actually writes fresh answers just for you.
            </p>
          </div>
        </FadeInCard>

        {/* What it can do */}
        <FadeInCard>
          <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl font-extrabold text-gray-800 text-center mb-8">
              🌟 Here&apos;s What AI Can Do For <em>You</em>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {capabilities.map((cap, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="bg-white rounded-2xl p-5 flex items-start gap-3 shadow-sm border border-gray-100 hover:shadow-md hover:border-purple-200 transition-all"
                >
                  <span className="text-2xl flex-shrink-0">{cap.emoji}</span>
                  <span className="text-gray-700 font-medium leading-snug">{cap.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeInCard>

        {/* Reassurance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center bg-amber-50 border border-amber-200 rounded-3xl p-8"
        >
          <div className="text-4xl mb-3">🛡️</div>
          <h3 className="text-2xl font-bold text-amber-800 mb-3">Is AI Safe to Use?</h3>
          <p className="text-amber-700 text-lg max-w-2xl mx-auto leading-relaxed">
            Yes! Just remember — never share personal details like your full address, bank account numbers, or passwords with any AI tool. Think of it like talking to a helpful stranger: friendly and useful, but you keep your private information private.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
