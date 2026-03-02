"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do I need to know anything about computers to use AI?",
    a: "Absolutely not! If you can type a text message or search on Google, you can use AI. You simply type your question in plain English and read the answer — that's it. There's nothing complicated to learn.",
    emoji: "💻",
  },
  {
    q: "Is it free to use AI tools?",
    a: "Yes! ChatGPT, Google Gemini, Microsoft Copilot, and Perplexity all have free versions that are very generous for everyday use. You can ask dozens of questions every day without paying a cent. Some have optional paid plans for extra features, but you don't need them.",
    emoji: "💰",
  },
  {
    q: "Can AI give wrong answers?",
    a: "Yes, sometimes AI makes mistakes — especially about very recent events or very specific facts. Always double-check important information (like medical or legal advice) with a real professional. Think of AI as a helpful starting point, not the final word.",
    emoji: "⚠️",
  },
  {
    q: "Is it safe? Will it steal my information?",
    a: "The major AI tools (ChatGPT, Gemini, Copilot) are from large, reputable companies. They are safe for general use. The key rule: NEVER share your Social Security number, bank account details, passwords, or full address with AI. Treat it like talking to a helpful stranger — friendly, but keep private info private.",
    emoji: "🛡️",
  },
  {
    q: "What if I don't like the answer? Can I ask again?",
    a: "Of course! This is one of the best things about AI — you can ask as many follow-up questions as you like. Try: 'Can you explain that more simply?' or 'Give me a shorter version' or 'Try again, but give me a different option.' AI doesn't get impatient.",
    emoji: "🔄",
  },
  {
    q: "Can I use AI on my phone or tablet?",
    a: "Yes! ChatGPT, Gemini, and Copilot all have apps for iPhone (iOS) and Android phones and tablets. You can also use them in your phone's web browser. Some even let you speak your questions out loud instead of typing.",
    emoji: "📱",
  },
  {
    q: "Will AI replace my doctor or financial advisor?",
    a: "No — and it shouldn't! AI is a helper, not a replacement for real professionals. It can help you understand information, prepare questions for appointments, or learn about a topic. But for serious medical, legal, or financial decisions, always talk to a real qualified professional.",
    emoji: "👨‍⚕️",
  },
  {
    q: "I'm worried I'll break something or do it wrong. What if I make a mistake?",
    a: "You really can't break anything! AI is just a website or app you visit. If you get a bad answer, just ignore it and ask again. If you close the app, nothing bad happens. There's no test, no grades, no consequences. It's a completely safe place to learn and explore.",
    emoji: "😌",
  },
  {
    q: "Can AI understand me if I have a different accent or spelling mistakes?",
    a: "Yes! AI is very forgiving of typos, spelling errors, and informal language. You can write exactly how you talk. It will understand 'how do i make my knees stop hurting in the morning' just as well as perfectly spelled, formal sentences.",
    emoji: "🗣️",
  },
  {
    q: "What should I do if the AI says something confusing or wrong?",
    a: "Just ask it to clarify! You can say things like: 'I don't understand what you mean by that' or 'Please explain it in simpler words' or 'Give me an example.' If it's factually wrong, you can say 'Are you sure about that?' and it will often reconsider and correct itself.",
    emoji: "🤔",
  },
];

const tips = [
  { emoji: "🗣️", title: "Be specific", body: "Instead of 'help me with food', try 'Give me a soft, easy-to-chew dinner recipe for someone with no teeth.'" },
  { emoji: "📝", title: "Give context", body: "Tell AI your situation. 'I am 75 years old and have arthritis' gives you much better advice than a general question." },
  { emoji: "🔁", title: "Ask for simpler language", body: "Always feel free to say 'Explain this like I'm not a doctor' or 'Use simple everyday words, please.'" },
  { emoji: "📋", title: "Ask for lists", body: "Saying 'Give me a numbered list' makes answers much easier to read and follow step by step." },
  { emoji: "💬", title: "Copy and paste text", body: "You can paste confusing letters, emails, or documents directly into the chat box and ask AI to explain them." },
  { emoji: "🎯", title: "Use it as a starting point", body: "AI answers are great for getting ideas, drafts, and general information — then confirm important details with an expert." },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl flex-shrink-0">{faq.emoji}</span>
          <span className="text-base md:text-lg font-semibold text-gray-800 leading-snug">{faq.q}</span>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-gray-500" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 pt-1 border-t border-gray-100">
              <p className="text-gray-600 text-base leading-relaxed pl-9">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        {/* FAQ Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ❓ Common Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-5">
            Questions You Might Be Thinking
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Honest answers to the most common questions people have before trying AI for the first time.
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <div className="space-y-3 mb-24">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Tips section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            💡 Pro Tips
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
            Tips to Get the Best Answers
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Small changes in how you ask questions make a big difference in the quality of answers you get.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all card-hover"
            >
              <div className="text-3xl mb-3">{tip.emoji}</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">{tip.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{tip.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Encouragement banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <div className="text-5xl mb-4">🌟</div>
          <h3 className="text-3xl font-extrabold mb-4">You&apos;ve Got This!</h3>
          <p className="text-lg text-purple-100 max-w-2xl mx-auto leading-relaxed">
            Millions of people just like you — many with no technology background — are already using AI to make their days easier, more interesting, and more connected.
            The only thing standing between you and a helpful AI assistant is one question. Go ahead and ask it!
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://chat.openai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 font-bold px-7 py-3.5 rounded-2xl text-base hover:shadow-xl hover:scale-105 transition-all"
            >
              💬 Try ChatGPT Now — It&apos;s Free
            </a>
            <a
              href="https://gemini.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/20 border border-white/40 text-white font-bold px-7 py-3.5 rounded-2xl text-base hover:bg-white/30 hover:scale-105 transition-all"
            >
              🌟 Or Try Google Gemini
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
