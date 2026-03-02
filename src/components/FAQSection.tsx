"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Is AI free to use?",
    answer:
      "Yes! Most popular AI tools like ChatGPT, Google Gemini, and Microsoft Copilot offer free versions that are more than enough for everyday use. You can ask questions, write letters, and get help without paying anything. Some tools offer paid plans with extra features, but you do NOT need to pay to get started.",
  },
  {
    question: "Do I need to be good with computers to use AI?",
    answer:
      "Not at all! If you can type a text message or search Google, you can use AI. There are no complicated menus or settings to worry about. You simply open a website, type your question in plain English, and read the answer. It really is that simple.",
  },
  {
    question: "Is AI always right?",
    answer:
      "AI is very helpful, but it's not perfect. Sometimes it can make mistakes, especially with very recent news, specific medical advice, or precise financial details. Think of AI like a very well-read friend — great for general guidance, but always double-check important decisions with a doctor, lawyer, or trusted professional.",
  },
  {
    question: "Will AI remember my conversations later?",
    answer:
      "Within one conversation, yes — AI remembers everything you said. But when you close the browser and come back the next day, most free AI tools start fresh without any memory of past chats. If you want to continue a topic, just briefly remind it: 'Last time we discussed my trip to Florida...'",
  },
  {
    question: "Is it safe? Can AI steal my information?",
    answer:
      "AI tools from major companies (Google, Microsoft, OpenAI) are generally safe and secure. The key rule: never share sensitive personal information like your Social Security number, full bank account details, passwords, or credit card numbers with any AI. Treat it like talking to a helpful stranger — warm, useful, but no private details.",
  },
  {
    question: "What if I don't understand the AI's answer?",
    answer:
      "Just ask it to explain differently! You can type things like: 'Please explain that more simply', 'Use everyday words', 'Give me a step-by-step explanation', or 'Explain it like I'm 70 and never used computers.' AI is infinitely patient and happy to rephrase as many times as you need.",
  },
  {
    question: "Can AI hear me talk instead of me typing?",
    answer:
      "Yes! On smartphones, you can use the microphone button to speak your questions instead of typing. On iPhones, Siri can also work with some AI apps. This makes it especially easy if typing is difficult or uncomfortable for you.",
  },
  {
    question: "Will AI ever replace my doctor or pharmacist?",
    answer:
      "No, and it shouldn't. AI is a great tool for learning general information and understanding medical terms — but it cannot examine you, doesn't know your full medical history, and isn't licensed to diagnose or prescribe. Always use AI as a helper to prepare better questions for your doctor, not as a replacement.",
  },
];

const tips = [
  {
    emoji: "🗣️",
    title: "Be Specific",
    desc: 'Instead of "give me a recipe," try "Give me a simple chicken soup recipe for 2 people with no spicy ingredients."',
  },
  {
    emoji: "📝",
    title: "Ask for Simpler Language",
    desc: 'If an answer is confusing, say: "Please explain that using simple words" or "Use shorter sentences."',
  },
  {
    emoji: "🔄",
    title: "Try Again if Needed",
    desc: "If the first answer isn't what you wanted, just rephrase your question. There's no limit to how many times you can ask.",
  },
  {
    emoji: "📋",
    title: "Ask for Lists",
    desc: 'Say "give me a numbered list" or "use bullet points" to make long answers easier to read.',
  },
  {
    emoji: "🖨️",
    title: "Copy and Save Answers",
    desc: "You can copy any AI response (highlight it, right-click, copy) and paste it into a document or email to keep it.",
  },
  {
    emoji: "👁️",
    title: "Make Text Bigger",
    desc: "On your phone or computer, press Ctrl+Plus (Windows) or pinch-to-zoom to make all text larger and easier to read.",
  },
];

function FAQItem({ faq, index }: { faq: { question: string; answer: string }; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="border border-gray-200 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-bold text-gray-800 text-lg pr-4">{faq.question}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown className="w-5 h-5 text-purple-500 flex-shrink-0" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 bg-purple-50 border-t border-purple-100">
          <p className="text-gray-600 leading-relaxed pt-4">{faq.answer}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ❓ Questions & Answers
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-5">
            Common Questions & Helpful Tips
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            These are the questions we hear most often. Click any question to see the answer.
          </p>
        </motion.div>

        {/* FAQ */}
        <div className="space-y-3 mb-20">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-extrabold text-gray-800 text-center mb-8">
            ✨ Pro Tips for Getting Better Answers
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tips.map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all"
              >
                <div className="text-3xl mb-3">{tip.emoji}</div>
                <h4 className="text-lg font-bold text-gray-800 mb-2">{tip.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{tip.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
