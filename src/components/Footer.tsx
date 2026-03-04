"use client";

import { motion } from "framer-motion";

const navLinks = [
  { label: "What is AI?", href: "#what-is-ai" },
  { label: "AI Tools", href: "#tools" },
  { label: "Daily Uses", href: "#use-cases" },
  { label: "Get Started", href: "#get-started" },
  { label: "FAQ", href: "#faq" },
];

const resourceLinks = [
  { label: "ChatGPT (Free)", href: "https://chat.openai.com", external: true },
  { label: "Google Gemini (Free)", href: "https://gemini.google.com", external: true },
  { label: "Microsoft Copilot (Free)", href: "https://copilot.microsoft.com", external: true },
  { label: "Claude AI (Free)", href: "https://claude.ai", external: true },
  { label: "Perplexity (Free)", href: "https://perplexity.ai", external: true },
];

const safetyTips = [
  "Never share passwords or PINs",
  "Never share bank account numbers",
  "Never share your full address",
  "Never share Social Security numbers",
  "Always verify health info with a doctor",
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xl shadow-lg">
                  🤖
                </div>
                <div>
                  <p className="text-white font-extrabold text-lg leading-tight">AI Made Simple</p>
                  <p className="text-gray-500 text-xs">For Everyone</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                Helping everyday people — especially seniors and non-techies — discover the joy and convenience of AI tools in plain, friendly language.
              </p>
              <div className="flex items-center gap-2 bg-green-900/40 border border-green-700/50 rounded-xl px-4 py-2.5">
                <span className="text-green-400 text-sm">✓</span>
                <span className="text-green-300 text-sm font-medium">No signup needed to read</span>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider text-sm">
                On This Page
              </h4>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                    >
                      <span className="text-purple-500 group-hover:text-purple-400 transition-colors">→</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Free AI Tools */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider text-sm">
                Free AI Tools
              </h4>
              <ul className="space-y-2.5">
                {resourceLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                    >
                      <span className="text-emerald-500 group-hover:text-emerald-400 transition-colors">↗</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Safety reminders */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider text-sm">
                Stay Safe — Never Share:
              </h4>
              <ul className="space-y-2 mb-6">
                {safetyTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 text-sm flex-shrink-0">✕</span>
                    <span className="text-gray-400 text-sm">{tip}</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider text-sm">
                Creator Info
              </h4>
              <div className="space-y-1.5 text-sm text-gray-400">
                <p className="font-semibold text-gray-200">B.C.PRABHAKAR</p>
                <p className="flex items-center gap-2">
                  <span>📞</span> +91 94498 34721
                </p>
                <p className="flex items-center gap-2">
                  <span>📧</span> prabhubc@gmail.com
                </p>
                <p className="flex items-center gap-2">
                  <span>🔗</span> 
                  <a 
                    href="https://www.linkedin.com/in/bettadapur-prabhakar" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-white underline decoration-gray-600"
                  >
                    LinkedIn Profile
                  </a>
                </p>
              </div>

              <div className="mt-6 bg-amber-900/30 border border-amber-700/40 rounded-xl p-3">
                <p className="text-amber-300 text-xs leading-relaxed">
                  AI is a helpful tool, not a replacement for doctors, lawyers, or financial advisors. Always verify important decisions with qualified professionals.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-gray-500">
              <span>© 2026 AI Made Simple — For Everyone</span>
              <span className="hidden md:inline text-gray-700">|</span>
              <span>Educational resource — not affiliated with any AI company</span>
            </div>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
            >
              ↑ Back to top
            </motion.a>
          </div>
          <div className="mt-4 text-center md:text-left">
            <p className="text-xs text-gray-600">
              Made with care for seniors, non-techies, and anyone curious about how AI can make everyday life a little easier.
              AI responses can be imperfect — always consult professionals for medical, legal, and financial decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
