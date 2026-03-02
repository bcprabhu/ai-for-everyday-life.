"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const tools = [
  {
    name: "ChatGPT",
    company: "by OpenAI",
    emoji: "💬",
    color: "from-emerald-50 to-teal-100",
    border: "border-emerald-200",
    badge: "Most Popular",
    badgeColor: "bg-emerald-100 text-emerald-700",
    accentColor: "text-emerald-700",
    btnColor: "bg-emerald-600 hover:bg-emerald-700",
    url: "https://chat.openai.com",
    bestFor: "Conversations, writing, answering questions",
    difficulty: "Very Easy",
    description:
      "Type any question and get a clear, friendly answer. Like texting a very knowledgeable friend. You can ask it to write letters, explain confusing topics, give advice, or just have a chat.",
    examples: [
      "Write a birthday message for my grandson",
      "What are symptoms of high blood pressure?",
      "Explain this letter from Medicare in simple words",
    ],
  },
  {
    name: "Google Gemini",
    company: "by Google",
    emoji: "🌟",
    color: "from-blue-50 to-indigo-100",
    border: "border-blue-200",
    badge: "Works with Google",
    badgeColor: "bg-blue-100 text-blue-700",
    accentColor: "text-blue-700",
    btnColor: "bg-blue-600 hover:bg-blue-700",
    url: "https://gemini.google.com",
    bestFor: "Web search, Gmail integration, everyday tasks",
    difficulty: "Very Easy",
    description:
      "Made by Google — the company behind the search engine you may already use. Gemini can search the web for you, help with your Gmail, and answer questions with up-to-date information.",
    examples: [
      "Find nearby pharmacies open on Sunday",
      "Help me reply to this email",
      "What's the weather like this week?",
    ],
  },
  {
    name: "Microsoft Copilot",
    company: "by Microsoft",
    emoji: "🪟",
    color: "from-sky-50 to-blue-100",
    border: "border-sky-200",
    badge: "Built into Windows",
    badgeColor: "bg-sky-100 text-sky-700",
    accentColor: "text-sky-700",
    btnColor: "bg-sky-600 hover:bg-sky-700",
    url: "https://copilot.microsoft.com",
    bestFor: "Windows PC users, Office documents",
    difficulty: "Easy",
    description:
      "If you use a Windows computer or Microsoft Word/Excel, Copilot is already there waiting to help. It can help you write documents, understand spreadsheets, and search the internet.",
    examples: [
      "Help me write a letter in Word",
      "Search the internet for senior discounts",
      "Summarize this long document",
    ],
  },
  {
    name: "Claude",
    company: "by Anthropic",
    emoji: "🤝",
    color: "from-orange-50 to-amber-100",
    border: "border-orange-200",
    badge: "Very Kind & Patient",
    badgeColor: "bg-orange-100 text-orange-700",
    accentColor: "text-orange-700",
    btnColor: "bg-orange-500 hover:bg-orange-600",
    url: "https://claude.ai",
    bestFor: "Long explanations, careful & thorough answers",
    difficulty: "Very Easy",
    description:
      "Claude is known for being especially patient, clear, and careful. It's great if you want detailed explanations and want the AI to take its time to make sure you understand.",
    examples: [
      "Explain Social Security benefits step by step",
      "What should I ask my doctor about arthritis?",
      "Help me understand this contract",
    ],
  },
  {
    name: "Perplexity",
    company: "AI Search Engine",
    emoji: "🔍",
    color: "from-violet-50 to-purple-100",
    border: "border-violet-200",
    badge: "Best for Research",
    badgeColor: "bg-violet-100 text-violet-700",
    accentColor: "text-violet-700",
    btnColor: "bg-violet-600 hover:bg-violet-700",
    url: "https://perplexity.ai",
    bestFor: "Finding facts with sources, research",
    difficulty: "Easy",
    description:
      "Think of it as a smarter Google. When you search for something, it reads multiple websites and gives you one clear summary with links to sources so you can verify the information.",
    examples: [
      "What are the best vitamins for seniors over 70?",
      "Latest news about Medicare changes",
      "Is [medication] safe to take with blood thinners?",
    ],
  },
  {
    name: "DALL-E / Adobe Firefly",
    company: "Image Creation AI",
    emoji: "🎨",
    color: "from-pink-50 to-rose-100",
    border: "border-pink-200",
    badge: "Create Images",
    badgeColor: "bg-pink-100 text-pink-700",
    accentColor: "text-pink-700",
    btnColor: "bg-pink-600 hover:bg-pink-700",
    url: "https://firefly.adobe.com",
    bestFor: "Creating greeting cards, art, photo editing",
    difficulty: "Easy",
    description:
      "Describe any image in words and AI will draw it for you! Create personalized greeting cards, family portraits in artistic styles, or fun illustrations — no artistic skill needed.",
    examples: [
      "A watercolor painting of a garden with roses",
      "A birthday card with a cute golden retriever",
      "My family name in beautiful calligraphy",
    ],
  },
];

export default function AIToolsSection() {
  return (
    <section id="tools" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🛠️ Popular AI Tools
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-5">
            The Best AI Tools for Everyday People
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            All of these tools are <strong>free to start</strong> and work on your phone, tablet, or computer. Here&apos;s what each one is best for:
          </p>
        </motion.div>

        {/* Tools grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-3xl bg-gradient-to-br ${tool.color} border ${tool.border} p-7 flex flex-col card-hover`}
            >
              {/* Top */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-4xl mb-2">{tool.emoji}</div>
                  <h3 className={`text-2xl font-extrabold ${tool.accentColor}`}>{tool.name}</h3>
                  <p className="text-gray-500 text-sm">{tool.company}</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${tool.badgeColor} whitespace-nowrap`}>
                  {tool.badge}
                </span>
              </div>

              {/* Difficulty */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-gray-500 font-medium">Ease of use:</span>
                <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">{tool.difficulty}</span>
              </div>

              {/* Best for */}
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Best for</p>
              <p className="text-gray-700 font-medium mb-3">{tool.bestFor}</p>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{tool.description}</p>

              {/* Examples */}
              <div className="bg-white/60 rounded-2xl p-4 mb-5 flex-1">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Try asking:</p>
                <ul className="space-y-1.5">
                  {tool.examples.map((ex, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-purple-400 mt-0.5 flex-shrink-0">▸</span>
                      <em>&quot;{ex}&quot;</em>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 ${tool.btnColor} text-white font-semibold py-3 px-5 rounded-xl text-sm transition-all hover:shadow-md`}
              >
                Try {tool.name} <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center bg-purple-50 border border-purple-200 rounded-3xl p-8"
        >
          <p className="text-lg text-purple-800 font-medium">
            💡 <strong>Tip:</strong> Not sure which to start with? <strong>ChatGPT and Google Gemini</strong> are the easiest for beginners. Try either one first — you can always explore others later!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
